"use strict";

// A small standard ZIP writer for this dependency-free VSIX. No installation,
// network, extension discovery or execution of shell commands is performed.
const fs = require("node:fs");
const path = require("node:path");
const zlib = require("node:zlib");
const crypto = require("node:crypto");

const root = path.resolve(__dirname, "..");
const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
if (!/^\d+\.\d+\.\d+$/.test(pkg.version)) throw new Error("Invalid package version");
const files = ["package.json", "extension.js", "lib/core.js", "lib/transport.js", "README.md", "LICENSE"];
const xmlEscape = text => text.replace(/[&<>"']/g, char => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&apos;"}[char]));
const manifest = `<?xml version="1.0" encoding="utf-8"?>
<PackageManifest Version="2.0.0" xmlns="http://schemas.microsoft.com/developer/vsx-schema/2011">
<Metadata><Identity Language="en-US" Id="${pkg.name}" Version="${pkg.version}" Publisher="${pkg.publisher}"/><DisplayName>${xmlEscape(pkg.displayName)}</DisplayName><Description xml:space="preserve">${xmlEscape(pkg.description)}</Description><Tags>opc,trae,dispatch</Tags><Categories>Other</Categories><GalleryFlags>Public</GalleryFlags><License>extension/LICENSE</License><Properties><Property Id="Microsoft.VisualStudio.Code.Engine" Value="${xmlEscape(pkg.engines.vscode)}"/><Property Id="Microsoft.VisualStudio.Code.ExtensionKind" Value="ui"/></Properties></Metadata>
<Installation><InstallationTarget Id="Microsoft.VisualStudio.Code"/></Installation><Dependencies/><Assets><Asset Type="Microsoft.VisualStudio.Code.Manifest" Path="extension/package.json" Addressable="true"/></Assets></PackageManifest>`;
const types = `<?xml version="1.0" encoding="utf-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="json" ContentType="application/json"/><Default Extension="js" ContentType="application/javascript"/><Default Extension="md" ContentType="text/markdown"/><Default Extension="vsixmanifest" ContentType="text/xml"/><Override PartName="/extension/LICENSE" ContentType="text/plain"/></Types>`;
const entries = [{name:"extension.vsixmanifest", body:Buffer.from(manifest)}, {name:"[Content_Types].xml", body:Buffer.from(types)},
  ...files.map(file => ({name:"extension/" + file, body:fs.readFileSync(path.join(root, file))}))];
const table = Array.from({length:256}, (_, value) => {
  for (let bit=0;bit<8;bit++) value = value & 1 ? 0xedb88320 ^ (value >>> 1) : value >>> 1;
  return value >>> 0;
});
const crc32 = body => {
  let crc = 0xffffffff;
  for (const byte of body) crc = table[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
};
let offset=0;
const local=[], central=[];
for (const entry of entries) {
  const name=Buffer.from(entry.name), body=zlib.deflateRawSync(entry.body), crc=crc32(entry.body);
  const header=Buffer.alloc(30);
  header.writeUInt32LE(0x04034b50,0);header.writeUInt16LE(20,4);header.writeUInt16LE(0x800,6);header.writeUInt16LE(8,8);
  header.writeUInt16LE(0x5c21,12);header.writeUInt32LE(crc,14);header.writeUInt32LE(body.length,18);header.writeUInt32LE(entry.body.length,22);header.writeUInt16LE(name.length,26);
  local.push(header,name,body);
  const directory=Buffer.alloc(46);
  directory.writeUInt32LE(0x02014b50,0);directory.writeUInt16LE(20,4);directory.writeUInt16LE(20,6);directory.writeUInt16LE(0x800,8);directory.writeUInt16LE(8,10);
  directory.writeUInt16LE(0x5c21,14);directory.writeUInt32LE(crc,16);directory.writeUInt32LE(body.length,20);directory.writeUInt32LE(entry.body.length,24);directory.writeUInt16LE(name.length,28);directory.writeUInt32LE(offset,42);
  central.push(directory,name);offset+=header.length+name.length+body.length;
}
const directory=Buffer.concat(central), end=Buffer.alloc(22);
end.writeUInt32LE(0x06054b50,0);end.writeUInt16LE(entries.length,8);end.writeUInt16LE(entries.length,10);end.writeUInt32LE(directory.length,12);end.writeUInt32LE(offset,16);
const archive=Buffer.concat([...local,directory,end]);
const dist=path.join(root,"dist");fs.mkdirSync(dist,{recursive:true});
const target=path.join(dist,`${pkg.name}-${pkg.version}.vsix`);fs.writeFileSync(target,archive);
const evidence={package:path.basename(target),bytes:archive.length,sha256:crypto.createHash("sha256").update(archive).digest("hex"),files:entries.map(entry=>entry.name),installed:false};
fs.writeFileSync(target+".json",JSON.stringify(evidence,null,2));
console.log(JSON.stringify(evidence,null,2));
