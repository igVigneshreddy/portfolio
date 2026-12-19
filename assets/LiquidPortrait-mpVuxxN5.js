import{a as e,n as t,t as n}from"./index-CseTnJY0.js";import{a as r,b as i,c as a,g as o,h as s,i as c,m as l,n as u,r as d,t as f,v as p,y as m}from"./webgl-C9Afm_5C.js";var h=e(t(),1),g=n(),_=14,v=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`,y=`
  precision highp float;

  uniform sampler2D uTexture;
  uniform sampler2D uRevealTexture;
  uniform vec2 uImageRes;
  uniform vec2 uPlaneRes;
  uniform float uTime;
  uniform vec3 uTrail[${_}];

  varying vec2 vUv;

  // Aspect-correct "object-cover" UV aligned slightly toward top for portraits
  vec2 getCoverUv(vec2 uv, vec2 planeRes, vec2 imgRes) {
    float planeAspect = planeRes.x / max(planeRes.y, 1.0);
    float imgAspect = imgRes.x / max(imgRes.y, 1.0);
    vec2 scale = vec2(1.0);
    if (planeAspect > imgAspect) {
      scale.y = imgAspect / planeAspect;
    } else {
      scale.x = planeAspect / imgAspect;
    }
    vec2 centered = (uv - 0.5) * scale + 0.5;
    centered.y = clamp(centered.y + (1.0 - scale.y) * 0.25, 0.0, 1.0);
    return centered;
  }

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    vec2 uv = getCoverUv(vUv, uPlaneRes, uImageRes);
    float aspect = uPlaneRes.x / max(uPlaneRes.y, 1.0);

    // Accumulate organic liquid metaball mask + ripple displacement from cursor trail
    float mask = 0.0;
    vec2 rippleOffset = vec2(0.0);

    for (int i = 0; i < ${_}; i++) {
      vec3 pt = uTrail[i];
      if (pt.z > 0.005) {
        vec2 diff = vUv - pt.xy;
        diff.x *= aspect;
        float dist = length(diff);

        float angle = atan(diff.y, diff.x);
        float wobble =
          0.03 * sin(angle * 4.0 + uTime * 3.1 + float(i)) +
          0.02 * cos(angle * 7.0 - uTime * 2.3) +
          0.024 * (noise(vUv * 6.0 + uTime * 0.75) - 0.5);

        float radius = (0.27 + wobble) * pt.z;
        float blob = smoothstep(radius + 0.075, radius - 0.055, dist);
        mask = max(mask, blob * pt.z);

        // Concentric water ripple refraction ring
        float ring = exp(-pow((dist - radius) * 16.0, 2.0)) * pt.z;
        float wave = sin(dist * 44.0 - uTime * 7.5) * ring;
        vec2 dir = dist > 0.0001 ? normalize(diff) : vec2(0.0);
        rippleOffset += dir * wave * 0.015;
      }
    }

    vec2 refractedUv = clamp(uv + rippleOffset, 0.001, 0.999);
    vec4 baseColor = texture2D(uTexture, refractedUv);

    // Sample hidden cryptographic Morse code + Python/SQL terminal texture behind the portrait
    vec2 revealUv = clamp(vUv + rippleOffset * 0.65, 0.001, 0.999);
    vec3 revealLayer = texture2D(uRevealTexture, revealUv).rgb;

    // Subtle holographic portrait edge silhouette floating over the decrypted code world
    vec2 texel = 1.6 / max(uImageRes, vec2(1.0));
    float lR = dot(texture2D(uTexture, clamp(refractedUv + vec2(texel.x, 0.0), 0.0, 1.0)).rgb, vec3(0.299, 0.587, 0.114));
    float lL = dot(texture2D(uTexture, clamp(refractedUv - vec2(texel.x, 0.0), 0.0, 1.0)).rgb, vec3(0.299, 0.587, 0.114));
    float lU = dot(texture2D(uTexture, clamp(refractedUv + vec2(0.0, texel.y), 0.0, 1.0)).rgb, vec3(0.299, 0.587, 0.114));
    float lD = dot(texture2D(uTexture, clamp(refractedUv - vec2(0.0, texel.y), 0.0, 1.0)).rgb, vec3(0.299, 0.587, 0.114));
    float edge = clamp(length(vec2(lR - lL, lU - lD)) * 3.8, 0.0, 1.0);

    float scanline = 0.035 * sin(vUv.y * 190.0 - uTime * 3.8);
    vec3 electricCyan = vec3(0.0, 0.9, 1.0);
    vec3 neonViolet = vec3(0.58, 0.36, 0.98);

    // Combine decrypted Morse + Python/SQL backdrop with ghosted holographic silhouette
    vec3 altColor = revealLayer + mix(electricCyan, neonViolet, 0.35) * edge * 0.42 + scanline;

    // Liquid refractive sheen along the water boundary
    float rim = smoothstep(0.12, 0.45, mask) * (1.0 - smoothstep(0.45, 0.88, mask));
    vec3 finalRgb = mix(baseColor.rgb, altColor, smoothstep(0.16, 0.72, mask));
    finalRgb += mix(electricCyan, vec3(1.0), 0.38) * rim * 0.62;

    gl_FragColor = vec4(finalRgb, 1.0);
  }
`;function b(){let e=1024,t=1100,n=document.createElement(`canvas`);n.width=e,n.height=t;let r=n.getContext(`2d`),i=r.createLinearGradient(0,0,e,t);i.addColorStop(0,`#020612`),i.addColorStop(.5,`#061026`),i.addColorStop(1,`#090822`),r.fillStyle=i,r.fillRect(0,0,e,t);let s=r.createRadialGradient(e*.25,t*.28,10,e*.25,t*.28,380);s.addColorStop(0,`rgba(0, 229, 255, 0.18)`),s.addColorStop(1,`rgba(0, 229, 255, 0)`),r.fillStyle=s,r.fillRect(0,0,e,t);let c=r.createRadialGradient(e*.78,t*.72,10,e*.78,t*.72,400);c.addColorStop(0,`rgba(139, 92, 246, 0.2)`),c.addColorStop(1,`rgba(139, 92, 246, 0)`),r.fillStyle=c,r.fillRect(0,0,e,t),r.strokeStyle=`rgba(34, 211, 238, 0.08)`,r.lineWidth=1;for(let n=0;n<=e;n+=44)r.beginPath(),r.moveTo(n,0),r.lineTo(n,t),r.stroke();for(let n=0;n<=t;n+=44)r.beginPath(),r.moveTo(0,n),r.lineTo(e,n),r.stroke();r.strokeStyle=`rgba(0, 229, 255, 0.5)`,r.lineWidth=3,r.beginPath(),r.moveTo(42,90),r.lineTo(42,42),r.lineTo(90,42),r.stroke(),r.beginPath(),r.moveTo(e-42-48,42),r.lineTo(e-42,42),r.lineTo(e-42,90),r.stroke(),r.beginPath(),r.moveTo(42,t-42-48),r.lineTo(42,t-42),r.lineTo(90,t-42),r.stroke(),r.beginPath(),r.moveTo(e-42-48,t-42),r.lineTo(e-42,t-42),r.lineTo(e-42,t-42-48),r.stroke(),r.font=`600 20px 'JetBrains Mono', monospace`,r.fillStyle=`#22d3ee`,r.fillText(`[ DECRYPTED LAYER // IDENTITY HASH ]`,68,92),r.font=`700 22px 'JetBrains Mono', monospace`,r.fillStyle=`#a78bfa`,r.fillText(`MORSE // KARNA VIGNESH`,68,152),[`-.- .- .-. -. .-`,`...- .. --. -. . ... ....`].forEach((e,t)=>{let n=68,i=196+t*46;for(let t of e)t===`.`?(r.fillStyle=`#00e5ff`,r.beginPath(),r.arc(n+8,i,7.5,0,Math.PI*2),r.fill(),n+=26):t===`-`?(r.fillStyle=`#38bdf8`,r.beginPath(),r.roundRect(n,i-6.5,34,13,6.5),r.fill(),n+=46):n+=20}),r.font=`500 18px 'JetBrains Mono', monospace`,r.fillStyle=`rgba(148, 163, 184, 0.85)`,r.fillText(`-.- .- .-. -. .-   /   ...- .. --. -. . ... ....`,68,286),r.strokeStyle=`rgba(0, 229, 255, 0.35)`,r.lineWidth=1.5,r.beginPath(),r.moveTo(68,320),r.lineTo(e-68,320),r.stroke();let u=[{text:`>>> from developer import KarnaVignesh`,color:`#22d3ee`},{text:`>>> dev = KarnaVignesh(mysql='5★ Gold', cgpa=6.62)`,color:`#e2e8f0`},{text:`>>> dev.run_pipeline(['Python', 'SQL', 'Unity3D'])`,color:`#34d399`},{text:``,color:`#94a3b8`},{text:`Traceback (most recent call last):`,color:`#f87171`},{text:`  File "sleep_schedule.py", line 42, in <module>`,color:`#fca5a5`},{text:`    pause_coding(hours=8)`,color:`#e2e8f0`},{text:`RuntimeError: StillBuilding("Silent World WebGL")`,color:`#fbbf24`},{text:``,color:`#94a3b8`},{text:`-- Relational Analytics Engine`,color:`#64748b`},{text:`SELECT insight, immersion FROM projects`,color:`#a78bfa`},{text:`WHERE stack IN ('Python','MySQL','Blender','Unity')`,color:`#67e8f9`},{text:`ORDER BY impact DESC;  -- 10,000+ rows verified`,color:`#34d399`},{text:``,color:`#94a3b8`},{text:`// Unity C# Echolocation Core`,color:`#64748b`},{text:`void EmitSonarPulse(Vector3 pos) {`,color:`#60a5fa`},{text:`  Shader.SetGlobalFloat("_EchoRadius", 24.0f);`,color:`#e2e8f0`},{text:`}`,color:`#60a5fa`}];r.font=`500 21px 'JetBrains Mono', monospace`;let d=374;for(let e of u)e.text&&(r.fillStyle=e.color,r.fillText(e.text,68,d)),d+=34;r.font=`600 17px 'JetBrains Mono', monospace`,r.fillStyle=`rgba(0, 229, 255, 0.75)`,r.fillText(`-.. .- - .-  //  -.-. --- -.. .  //  ...-- -..`,68,t-78);let f=new a(n);return f.minFilter=l,f.magFilter=l,f.colorSpace=o,f.needsUpdate=!0,f}function x({imageUrl:e,pointerRef:t}){let{size:n}=r(),[a,u]=(0,h.useState)(null),d=(0,h.useRef)(null),f=(0,h.useRef)(Array.from({length:_},()=>new i(-1,-1,0))),x=(0,h.useRef)(new m(-1,-1)),S=(0,h.useRef)(0),C=(0,h.useMemo)(()=>b(),[]);(0,h.useEffect)(()=>()=>{C.dispose()},[C]),(0,h.useEffect)(()=>{let t=new p,n=!0,r=null;return t.load(e,e=>{if(!n){e.dispose();return}e.minFilter=l,e.magFilter=l,e.colorSpace=o,r=e,u(e)}),()=>{n=!1,r&&r.dispose()}},[e]);let w=(0,h.useMemo)(()=>({uTexture:{value:null},uRevealTexture:{value:C},uImageRes:{value:new m(1e3,1e3)},uPlaneRes:{value:new m(400,430)},uTime:{value:0},uTrail:{value:Array.from({length:_},()=>new i(-1,-1,0))}}),[C]);return(0,h.useEffect)(()=>{let e=d.current;a&&e&&(e.uniforms.uTexture.value=a,e.uniforms.uRevealTexture.value=C,a.image&&e.uniforms.uImageRes.value.set(a.image.naturalWidth||a.image.width||1e3,a.image.naturalHeight||a.image.height||1e3))},[a,C]),c((e,r)=>{let i=d.current;if(!i)return;let a=Math.min(r,.05);i.uniforms.uTime.value=e.clock.elapsedTime,i.uniforms.uPlaneRes.value.set(n.width,n.height);let o=f.current;for(let e=0;e<_;e++)o[e].z=Math.max(0,o[e].z-a*.95);if(t.current.active){if(x.current.x<0?x.current.set(t.current.x,t.current.y):(x.current.x=s.lerp(x.current.x,t.current.x,a*14),x.current.y=s.lerp(x.current.y,t.current.y,a*14)),o[0].set(x.current.x,x.current.y,1),e.clock.elapsedTime-S.current>.04){for(let e=_-1;e>0;e--)o[e].copy(o[e-1]),o[e].z*=.93;S.current=e.clock.elapsedTime}}else x.current.set(-1,-1);let c=i.uniforms.uTrail.value;for(let e=0;e<_;e++)c[e].copy(o[e])}),a?(0,g.jsxs)(`mesh`,{children:[(0,g.jsx)(`planeGeometry`,{args:[2,2]}),(0,g.jsx)(`shaderMaterial`,{ref:d,vertexShader:v,fragmentShader:y,uniforms:w})]}):null}function S({imageUrl:e,alt:t}){let[n]=(0,h.useState)(()=>typeof window>`u`?!1:f()&&!u()&&!window.matchMedia(`(pointer: coarse)`).matches),[r,i]=(0,h.useState)(!1),[a,o]=(0,h.useState)(!1),s=(0,h.useRef)(null),c=(0,h.useRef)({x:.5,y:.5,active:!1});(0,h.useEffect)(()=>{let e=s.current;if(!e||!n)return;let t=new IntersectionObserver(([e])=>i(e.isIntersecting),{rootMargin:`120px`});return t.observe(e),()=>t.disconnect()},[n]);let l=e=>{let t=e.currentTarget.getBoundingClientRect();c.current={x:(e.clientX-t.left)/t.width,y:1-(e.clientY-t.top)/t.height,active:!0}};return(0,g.jsxs)(`div`,{ref:s,onMouseEnter:e=>{o(!0),l(e)},onMouseMove:l,onMouseLeave:()=>{o(!1),c.current.active=!1},className:`relative aspect-[4/4.3] rounded-2xl overflow-hidden bg-slate-900 border border-white/10`,children:[(0,g.jsx)(`img`,{src:e,alt:t,loading:`lazy`,className:`w-full h-full object-cover object-top`}),n&&(0,g.jsx)(`div`,{className:`absolute inset-0 z-10`,children:(0,g.jsx)(d,{orthographic:!0,dpr:[1,1.5],frameloop:r?`always`:`demand`,gl:{antialias:!0,alpha:!1,powerPreference:`high-performance`},children:(0,g.jsx)(x,{imageUrl:e,pointerRef:c})})}),n&&(0,g.jsx)(`div`,{className:`pointer-events-none absolute top-3 right-3 z-20 px-2.5 py-1 rounded-full bg-slate-950/75 border border-cyan-400/30 backdrop-blur-md font-mono text-[10px] uppercase tracking-wider text-cyan-200 transition-opacity duration-300 ${a?`opacity-45`:`opacity-95`}`,children:`Hover · Decrypt Layer`})]})}export{S as default};