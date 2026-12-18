import * as T from "three";
import { markMask } from "./marks.js";

// The lit graphite body and the moving shell have a shared depth buffer.
// All dimensions are in world units. The graph and the GPU share a perspective camera.
const bodyVertex = `
varying vec3 nrm;
varying vec3 eye;
void main(){
  vec4 p=modelViewMatrix*vec4(position,1.);
  nrm=normalize(normalMatrix*normal);
  eye=-p.xyz;
  gl_Position=projectionMatrix*p;
}`;
const bodyFragment = `
uniform float time,alpha,major,day,phase;
varying vec3 nrm,eye;
float spec(vec3 n,vec3 key,float p){return pow(max(0.,dot(n,normalize(key))),p);}
void main(){
  vec3 n=normalize(nrm);
  float f=1.-clamp(dot(n,normalize(eye)),0.,1.);
  vec3 key=normalize(vec3(-.49+.12*sin(time*.35),.78,.32));
  float edge=pow(f,2.);
  float glint=spec(n,key,7.);
  float secondary=spec(n,vec3(.57,-.77,.19),12.);
  float rim=spec(n,vec3(-.86,.46,.04),6.);
  float l=.020+.012*n.y+f*.058;
  l+=.44*glint+.12*secondary+.08*rim+edge*(.23+glint*.42);
  l+=.33*spec(n,vec3(-.19,.96,.23),35.)+.1*spec(n,vec3(.99,.15,.01),24.);
  float silver=.055+.42*spec(n,vec3(-.47,.74,.4),2.)+.55*spec(n,vec3(-.48,.68,.52),10.)
           +.18*spec(n,vec3(.0,.28,.96),2.)+.39*secondary+.30*f+.56*pow(f,5.);
  float strip=spec(n,vec3(-.59+.12*cos(phase),.64,.385),13.);
  float ref=.016+.14*spec(n,vec3(-.7,.73,.26),3.)+.06*n.y+.23*f;
  ref+=.77*strip+.63*spec(n,vec3(.52,-.76,.23),16.)+.8*pow(f,4.);
  ref+=.14*spec(n,vec3(.83,.37,.15),12.);
  silver=mix(ref,silver,.25+.087*sin(phase)*cos(phase));
  l=l*.83+.032*spec(n,vec3(-.4,.8,.1),10.);
  float grain=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
  float tone=mix(silver,l,major)+.025*(grain-.5);
  tone*=1.-day*.18;
  gl_FragColor=vec4(vec3(tone),alpha);
}`;

// The mark is sampled on the visible hemisphere, in the tangent basis
// facing the camera. It shares the ball's depth, reflection and opacity.
const agentVertex = `
varying vec3 normalV, eye, toward;
void main(){
  vec4 p=modelViewMatrix*vec4(position,1.);
  normalV=normalize(normalMatrix*normal);
  eye=-p.xyz;
  toward=normalize(-modelViewMatrix[3].xyz);
  gl_Position=projectionMatrix*p;
}`;
const agentFragment = `
varying vec3 normalV, eye, toward;
uniform sampler2D ink;
uniform float time,alpha,day,phase,pulse;
float gleam(vec3 n,vec3 src,float power){
  return pow(max(0.,dot(n,normalize(src))),power);
}
void main(){
  vec3 n=normalize(normalV);
  vec3 front=normalize(toward);
  vec3 right=normalize(cross(vec3(0.,1.,0.),front));
  vec3 up=cross(front,right);
  vec3 local=vec3(dot(n,right),dot(n,up),dot(n,front));
  vec2 uv=local.xy*.5+.5;
  float coverage=texture2D(ink,uv,-.48).a;
  float label=clamp(coverage*1.17-.072,0.,1.);
  float fresnel=1.-clamp(dot(n,normalize(eye)),0.,1.);
  float tilt=.075*sin(.37*time+phase);
  float key=gleam(local,vec3(-.50+tilt,.79,.32),8.);
  float top=gleam(local,vec3(-.33+tilt,.94,.125),27.);
  float base=gleam(local,vec3(.55,-.8,.225),12.);
  float light=.032+.026*local.y+.034*fresnel;
  light+=.47*key+.39*top+.19*base;
  light+=.16*pow(fresnel,1.8)+.46*pow(fresnel,5.0);
  light+=.09*gleam(local,vec3(.92,.41,.15),16.);
  float grain=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
  light=(light+.024*(grain-.5))*(1.-.29*day);
  float enamel=.964+.045*local.y-.07*dot(local.xy,local.xy);
  float value=mix(light+pulse*(.09+.31*fresnel),enamel,label);
  gl_FragColor=vec4(vec3(value),alpha);
}`;

const sparkVertex = `
attribute vec3 seed;
varying float lum;
uniform float time,alpha,day,energy,ratio,zoom;
uniform float birth;
uniform vec4 capsule;
void main(){
  float t=time*.24;
  float a=position.x+t*(.47+.066*position.z);
  float b=position.y;
  float layer=position.z;
  float w=sin(3.*a+1.7*b+t*1.7)*.35+cos(5.*b-2.*a+t)*.34+sin(4.*a+3.*b-1.8*t)*.31;
  b+=.09*sin(a*3.0+t*1.7+layer)+.055*cos(a*4.-t)*cos(b);
  float ripple=.065*sin(4.*a+3.*b+t*2.)+.063*sin(3.*a-5.*b-t*1.9);
  float twist=.077*sin(2.*a+1.5*b+t)*cos(4.*a-2.*b-1.7*t);
  float r=1.086+.101*layer+ripple+twist+seed.x*.035+energy*.105;
  r+=.042*sin((b+1.2*a)*8.+t)*layer;
  if(layer>1.4&&layer<2.6){
    b=.31*sin(2.*a+t)+seed.x*.15+.18*sin(4.*a+2.*t)+b*.15;
    r=1.19+.083*sin(3.*a+b+t*2.)+.18*b+.02*seed.x;
  }
  if(layer>2.5) r+=.76*seed.z*seed.z;
  vec3 p=vec3(cos(b)*sin(a),sin(b),cos(b)*cos(a))*r;
  // Bias the particle rings around an oblique axis, never screen-space ellipses.
  float k=-.38+.2*cos(t);
  p.xy=mat2(cos(k),sin(k),-sin(k),cos(k))*p.xy;
  k=.36*sin(t*.83)+.22;
  p.yz=mat2(cos(k),sin(k),-sin(k),cos(k))*p.yz;
  float bright=clamp(.56+.29*sin(a*2.+b*4.+t)+.2*w+.12*seed.y,.1,1.);
  float edge=smoothstep(.62,1.08,length(p.xy));
  float around=clamp(1.-abs(p.z)*.7,.0,1.);
  lum=alpha*bright*(.23+.77*seed.z)*(.11+edge*.90)*(.85+.32*around);
  if(layer>2.5) lum*=.54;
  lum+=energy*.1;
  vec4 world=modelMatrix*vec4(p,1.);
  if(birth<1.){
    // Start on the actual input boundary. Each latitude peels free at a
    // slightly different time, and curls into its own orbit in world space.
    float rail=max(capsule.z-capsule.w,0.);
    float h=capsule.w;
    float theta=position.x;
    float arc=(theta/3.14159265)*(2.*rail+3.14159265*h);
    float side=arc>2.*rail+3.14159265*h ? -1. : 1.;
    arc=mod(arc,2.*rail+3.14159265*h);
    float at=max(0.,arc-2.*rail)/h;
    vec2 start=vec2(min(rail,arc-rail)+h*sin(at),h*cos(at))*side;
    float strand=sin(position.y*2.7+layer*.42);
    float lag=.115*(1.-start.x/capsule.z)+.065*strand+.042*seed.y;
    float travel=smoothstep(max(.0,lag),.73+.22*seed.y+.04*strand,birth);
    float rise=sin(3.14159265*travel);
    float helix=theta*1.32+4.4*travel+.22*layer;
    float radius=min(capsule.z*.4,132.)*rise;
    vec3 curl=vec3(.34*strand,cos(helix),sin(helix))*radius*(.71+.26*strand);
    curl.y+=radius*(.42+.045*seed.x);
    curl.x+=radius*.24*cos(helix+2.*travel);
    vec3 origin=vec3(capsule.xy+start,0.);
    world.xyz=mix(origin,world.xyz,travel)+curl;
    float glint=(.12+.65*pow(seed.z,3.))*(.52+.48*pow(abs(cos(helix)),2.));
    lum=mix(glint,lum,smoothstep(.45,.97,travel))*smoothstep(.0,.061,birth);
  }
  gl_Position=projectionMatrix*viewMatrix*world;
  gl_PointSize=ratio*clamp(zoom*(.82+seed.z*seed.z*.92+seed.y*.27),.84,3.);
  gl_PointSize*=1.+.85*smoothstep(.015,.27,birth)*(1.-smoothstep(.42,.9,birth));
}`;
const sparkFragment = `
varying float lum;
uniform float day;
void main(){
  float q=length(gl_PointCoord-.5);
  gl_FragColor=vec4(vec3(1.-day*.84),lum*(1.-smoothstep(.12,.51,q)));
}`;

export function createOrbs(canvas, nodes, random) {
  let renderer,
    ratio = 1,
    shell,
    scene,
    camera,
    noGPU = false;
  const marks = new Map();
  for (const n of nodes) {
    const mask = markMask(n.id);
    if (mask) marks.set(n.id, mask);
  }
  const orbs = nodes;
  const samples = [];
  // Fine lines of particles with low-amplitude jitter, plus a sparse outer population.
  for (let j = 0; j < 4; j++) {
    const n = j === 0 ? 181 : j === 1 ? 112 : j === 2 ? 42 : 47;
    for (let i = 0; i < n; i++) {
      const b = Math.asin((2 * (i + 0.5)) / n - 1);
      const count = Math.round((j === 0 ? 212 : j === 1 ? 132 : j === 2 ? 145 : 87) * Math.cos(b));
      const offset = random();
      for (let m = 0; m < count; m++) {
        const a = ((m + offset + 0.32 * random()) / count) * Math.PI * 2;
        samples.push(a, b + (random() - 0.5) * 0.008, j, (random() - 0.5) * 0.65, random(), random());
      }
    }
  }
  const common = {
    birth: { value: 1 },
    capsule: { value: new T.Vector4() },
    time: { value: 0 },
    day: { value: 0 },
    energy: { value: 0 },
    ratio: { value: 1 },
    zoom: { value: 1 },
  };
  const ctx = canvas.getContext("webgl2", {
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
    premultipliedAlpha: true,
  });
  if (ctx) {
    try {
      renderer = new T.WebGLRenderer({ canvas, context: ctx, alpha: true, antialias: true });
      renderer.setClearColor(0x000000, 0);
      scene = new T.Scene();
      camera = new T.PerspectiveCamera(45, 1, 1, 20000);
      const geom = new T.SphereGeometry(1, 96, 64);
      for (const n of orbs) {
        const mask = marks.get(n.id);
        const material = new T.ShaderMaterial({
          vertexShader: mask ? agentVertex : bodyVertex,
          fragmentShader: mask ? agentFragment : bodyFragment,
          uniforms: {
            ...common,
            ...(mask ? { ink: { value: new T.CanvasTexture(mask) } } : {}),
            alpha: { value: 1 },
            major: { value: n.id === "t" || n.id === "j" ? 1 : 0 },
            pulse: { value: 0 },
            phase: { value: n.off * 3 },
          },
          transparent: true,
        });
        n.mesh = new T.Mesh(geom, material);
        scene.add(n.mesh);
      }
      const points = new T.BufferGeometry();
      const buf = new T.InterleavedBuffer(new Float32Array(samples), 6);
      points.setAttribute("position", new T.InterleavedBufferAttribute(buf, 3, 0));
      points.setAttribute("seed", new T.InterleavedBufferAttribute(buf, 3, 3));
      shell = new T.Points(
        points,
        new T.ShaderMaterial({
          vertexShader: sparkVertex,
          fragmentShader: sparkFragment,
          uniforms: { ...common, alpha: { value: 1 } },
          transparent: true,
          depthWrite: false,
        }),
      );
      shell.frustumCulled = false;
      shell.renderOrder = 2;
      scene.add(shell);
    } catch {
      noGPU = true;
    }
  } else noGPU = true;
  canvas.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    noGPU = true;
    canvas.hidden = true;
  });
  canvas.addEventListener("webglcontextrestored", () => {
    if (renderer) {
      noGPU = false;
      canvas.hidden = false;
    }
  });
  function resize(w, h, dpr) {
    ratio = dpr;
    if (!renderer) return;
    renderer.setPixelRatio(ratio);
    renderer.setSize(w, h, false);
  }
  // Software renderer for machines on which WebGL is disabled. It uses the same 3D positions.
  function software(c, time, day, energy, replay, opening) {
    for (const n of [...orbs].sort((a, b) => a.world.z - b.world.z)) {
      if (n.a < 0.01) continue;
      const { x, y, r } = n,
        big = n.id === "t";
      c.save();
      c.translate(x, y);
      c.globalAlpha = n.a * (big && opening ? opening.body : 1);
      const g = c.createRadialGradient(-r * 0.49, -r * 0.78, 0.015 * r, 0, 0, r * 1.06);
      const mask = marks.get(n.id);
      const arr = mask
        ? ["#eee", "#686868", "#222", "#0a0a0a", "#151515", "#aaa"]
        : big
          ? ["#efefef", "#686868", "#181818", "#060606", "#0a0a0a", "#aaa"]
          : ["#fff", "#eaeaea", "#777", "#222", "#292929", "#b3b3b3"];
      [0, 0.13, 0.42, 0.72, 0.93, 1].forEach((p, i) => g.addColorStop(p, arr[i]));
      c.fillStyle = g;
      c.beginPath();
      c.arc(0, 0, r, 0, Math.PI * 2);
      c.fill();
      if (mask) {
        const ring = c.createRadialGradient(0, 0, r * 0.64, 0, 0, r);
        ring.addColorStop(0, "rgba(0,0,0,0)");
        ring.addColorStop(0.84, "rgba(255,255,255,.06)");
        ring.addColorStop(1, "rgba(255,255,255,.5)");
        c.fillStyle = ring;
        c.fill();
        c.drawImage(mask, -r, -r, 2 * r, 2 * r);
      }
      if (big) {
        c.fillStyle = day ? "black" : "white";
        const stride = replay > 0.8 ? 24 : 9;
        for (let i = 0; i < samples.length; i += stride) {
          let a = samples[i] + time * 0.12,
            b = samples[i + 1],
            z = samples[i + 2];
          b += Math.sin(3 * a + time * 0.3) * 0.09;
          const rad =
            1.09 +
            0.082 * z +
            0.08 * Math.sin(4 * a + 3 * b + time * 0.5) +
            0.075 * Math.sin(3 * a - 5 * b - time * 0.46) +
            energy * 0.09 +
            (z > 2 ? 0.54 * samples[i + 5] ** 2 : 0);
          const xx = Math.sin(a) * Math.cos(b) * rad,
            yy = Math.sin(b) * rad,
            ll = Math.hypot(xx, yy);
          if (ll < 1 && Math.cos(a) < 0) continue;
          c.globalAlpha =
            n.a *
            Math.min(1, Math.max(0.015, (ll - 0.8) * 3.5)) *
            (0.16 + 0.7 * samples[i + 5]) *
            (0.6 + 0.38 * Math.sin(2 * a + 4 * b));
          const size = Math.max(0.57, Math.min(2.2, (r / 105) * (0.48 + samples[i + 5])));
          if (opening && opening.seed < 1) {
            const [sx, sy, w, h] = opening.aperture;
            const u = Math.min(1, Math.max(0, (opening.seed - 0.07 * samples[i + 4]) / 0.87));
            const k = u * u * (3 - 2 * u),
              lift = Math.sin(k * Math.PI) * Math.min(120, w * 0.4);
            const x0 = sx - opening.x + Math.cos(a) * w;
            const y0 = opening.y - sy + Math.sign(Math.sin(a)) * h;
            c.globalAlpha *= Math.min(1, opening.seed * 17);
            c.fillRect(
              x0 * (1 - k) + xx * r * k + lift * 0.31 * Math.sin(b),
              y0 * (1 - k) - yy * r * k + lift * (0.81 * Math.cos(a + 4 * k) - 0.38),
              size,
              size,
            );
          } else c.fillRect(xx * r, -yy * r, size, size);
        }
      }
      c.restore();
    }
  }
  function draw(
    c,
    { w, h, cx, cy, dist, time, day, energy, mix, rotation, progress, arrivalFrame, binding },
  ) {
    if (noGPU) {
      software(c, time, day, energy, mix, arrivalFrame);
      return;
    }
    camera.fov = (2 * Math.atan(h / (2 * dist)) * 180) / Math.PI;
    camera.position.z = dist;
    camera.setViewOffset(w, h, w / 2 - cx, h / 2 - cy, w, h);
    common.time.value = time;
    common.day.value = Number(day);
    common.energy.value = energy;
    common.ratio.value = ratio;
    common.birth.value = arrivalFrame?.seed ?? 1;
    if (arrivalFrame) common.capsule.value.fromArray(arrivalFrame.aperture);
    for (const n of orbs) {
      const m = n.mesh;
      m.position.copy(n.world);
      m.scale.setScalar(n.rr);
      m.material.uniforms.alpha.value = n.a;
      m.material.uniforms.pulse.value = n.beat || 0;
      m.visible = n.a > 0.01;
      if (n.id === "t") {
        if (arrivalFrame) m.material.uniforms.alpha.value *= arrivalFrame.body;
        shell.position.copy(n.world);
        shell.scale.setScalar(n.rr);
        shell.material.uniforms.alpha.value = n.a * (1 - 0.68 * mix);
        shell.quaternion.copy(rotation);
        common.zoom.value = Math.min(2, Math.max(0.4, n.r / 95));
      }
    }
    renderer.render(scene, camera);
  }
  function dispose() {
    if (!renderer) return;
    for (const mesh of [...orbs.map(n=>n.mesh),shell]) {
      mesh?.geometry.dispose();
      mesh?.material.uniforms.ink?.value.dispose();
      mesh?.material.dispose();
    }
    renderer.dispose();
    renderer.forceContextLoss();
  }
  return { resize, draw, dispose };
}
