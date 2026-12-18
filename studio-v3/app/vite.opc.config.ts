import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const app = fileURLToPath(new URL(".", import.meta.url));
const entry = process.env.OPC_BUILD_ENTRY || "index";
const portable = entry !== "index";
export default defineConfig({
  base: "./",
  root: resolve(app, "opc"),
  publicDir: false,
  cacheDir: resolve(app, "../cache"),
  define: { __OPC_WORKSPACE__: JSON.stringify(portable ? "" : "当前打开的 opc-workbench 工作区") },
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "opc-runtime-isolation-and-notices",
      generateBundle(_options, bundle) {
        const packages = new Map<string, { dir: string; name: string; version: string; license: string }>();
        for (const output of Object.values(bundle))
          if (output.type === "chunk")
            for (const id of Object.keys(output.modules)) {
              if (!id.includes("node_modules")) continue;
              let dir = dirname(id.split("?")[0] ?? id);
              while (dirname(dir) !== dir) {
                const manifest = join(dir, "package.json");
                if (existsSync(manifest)) {
                  try {
                    const data = JSON.parse(readFileSync(manifest, "utf8"));
                    if (data.name) {
                      packages.set(`${data.name}@${data.version}`, {
                        dir,
                        name: data.name,
                        version: data.version,
                        license: data.license ?? "See package license",
                      });
                      break;
                    }
                  } catch {}
                }
                dir = dirname(dir);
              }
            }
        this.emitFile({
          type: "asset",
          fileName: "licenses/PromptArea-MIT.txt",
          source: readFileSync(resolve(app, "opc/licenses/PromptArea-MIT.txt"), "utf8"),
        });
        this.emitFile({
          type: "asset",
          fileName: "licenses/agent-marks-LICENSE.txt",
          source: readFileSync(resolve(app, "src/opc-studio/marks/LICENSE"), "utf8"),
        });
        const notices = [
          "Agent marks: see licenses/agent-marks-LICENSE.txt.",
          "OPC Studio reuses the OpenBot MIT application template. See LICENSE.txt.",
          "Figtree font uses SIL OFL 1.1; see licenses/Figtree-OFL.txt.",
          "PromptArea MIT notice: licenses/PromptArea-MIT.txt (upstream https://github.com/just-marketing/prompt-area/blob/main/LICENSE, checked 2026-12-05).",
        ];
        for (const [key, pkg] of [...packages].sort()) {
          const files = readdirSync(pkg.dir).filter((name) => /^licen[sc]e(?:\.|$|-)|^copying/i.test(name));
          notices.push(`${key}: ${pkg.license}`);
          for (const file of files) {
            const filename = `licenses/${key.replace(/[^a-zA-Z0-9@._-]/g, "_")}-${file}`;
            try {
              this.emitFile({
                type: "asset",
                fileName: filename,
                source: readFileSync(join(pkg.dir, file), "utf8"),
              });
              notices.push(`  ${filename}`);
            } catch {}
          }
        }
        this.emitFile({
          type: "asset",
          fileName: "THIRD-PARTY-NOTICES.txt",
          source: `${notices.join("\n")}\n`,
        });
        for (const output of Object.values(bundle))
          if (output.type === "chunk") {
            const forbidden = Object.keys(output.modules).filter((id) =>
              /[\\/]@copilotkit[\\/]|[\\/]src[\\/]lib[\\/](copilot|api|auth|plan)[\\/]|[\\/]src[\\/]query-client\.ts/.test(
                id,
              ),
            );
            if (forbidden.length)
              this.error(`Standalone OPC imported OpenBot runtime modules: ${forbidden.join(", ")}`);
          }
        this.emitFile({
          type: "asset",
          fileName: "LICENSE.txt",
          source: readFileSync(resolve(app, "../LICENSE"), "utf8"),
        });
        this.emitFile({
          type: "asset",
          fileName: "licenses/Figtree-OFL.txt",
          source: readFileSync(resolve(app, "node_modules/@fontsource-variable/figtree/LICENSE"), "utf8"),
        });
      },
    },
  ],
  resolve: {
    dedupe: ["react", "react-dom"],
    alias: [
      {
        find: /^three$/,
        replacement: resolve(app, "../../film13/node_modules/three/build/three.module.js"),
      },
      // Deliberate standalone adapters: no OpenBot billing/auth/attachment/runtime hooks.
      {
        find: /^@\/components\/channels\/composer\/composer$/,
        replacement: resolve(app, "src/opc-studio/Composer.tsx"),
      },
      {
        find: /^@\/components\/channels\/composer\/saved-draft$/,
        replacement: resolve(app, "src/opc-studio/drafts.ts"),
      },
      { find: /^@\//, replacement: `${resolve(app, "src")}/` },
    ],
  },
  build: {
    rollupOptions: { input: resolve(app, "opc/" + entry + ".html") },
    outDir: resolve(app, portable ? "../" + entry : "../../../studio-v3/dist"),
    assetsInlineLimit: portable ? 3000000 : 4096,
    modulePreload: false,
    emptyOutDir: true,
  },
});
