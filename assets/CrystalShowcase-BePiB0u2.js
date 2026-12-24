import{a as e,c as t,d as n,i as r,n as i,o as a,r as o,s,t as c}from"./index-B_3fhGPU.js";import{_ as l,a as u,d,f,g as p,h as m,i as h,l as g,m as _,n as v,p as y,r as b,t as x,u as S}from"./webgl-Bhfu-746.js";var C=a(`arrow-left`,[[`path`,{d:`m12 19-7-7 7-7`,key:`1l729n`}],[`path`,{d:`M19 12H5`,key:`x3x0zl`}]]),w=n(t(),1),T=s(),E=18,D=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,O=`
  precision highp float;

  uniform sampler2D uTexture;
  uniform vec2 uRes;
  uniform float uTime;
  uniform vec3 uAccent;
  uniform vec3 uTrail[${E}];

  varying vec2 vUv;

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

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p *= 2.04;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    float aspect = uRes.x / max(uRes.y, 1.0);

    // Centered UV framing with subtle bleed for parallax displacement
    vec2 imgUv = vUv * vec2(0.94, 0.94) + vec2(0.03, 0.03);

    // Organic high-frequency granular dust field
    float coarseNoise = fbm(vUv * vec2(aspect * 5.2, 5.2) + vec2(uTime * 0.08, -uTime * 0.05));
    float fineGrain = hash(floor(vUv * uRes * 0.42) + floor(uTime * 14.0) * 0.07);
    float microSand = noise(vUv * vec2(aspect * 46.0, 46.0) + uTime * 0.35);

    float revealMask = 0.0;
    float rimEnergy = 0.0;
    vec2 swirlOffset = vec2(0.0);

    for (int i = 0; i < ${E}; i++) {
      vec3 pt = uTrail[i];
      if (pt.z > 0.01) {
        vec2 diff = vUv - pt.xy;
        diff.x *= aspect;
        float dist = length(diff);

        // Irregular organic feathered brush radius driven by fBM + fine grains
        float organicEdge = (coarseNoise - 0.5) * 0.14 + (microSand - 0.5) * 0.055;
        float radius = (0.20 + organicEdge) * pow(pt.z, 0.65);

        float openArea = smoothstep(radius + 0.085, radius - 0.055, dist) * pt.z;
        revealMask = max(revealMask, openArea);

        // Granular displaced particle rim at the swept boundary
        float edgeBand = exp(-pow((dist - radius) * 18.0, 2.0)) * pt.z;
        rimEnergy = max(rimEnergy, edgeBand);

        if (dist > 0.0001) {
          vec2 dir = normalize(diff);
          swirlOffset += dir * edgeBand * 0.012;
        }
      }
    }

    vec2 sampledUv = clamp(imgUv + swirlOffset, 0.01, 0.96);
    vec3 worldColor = texture2D(uTexture, sampledUv).rgb;

    // Dark obsidian matte surface covering the hidden artwork
    float centerGlow = 1.0 - smoothstep(0.0, 0.78, length((vUv - vec2(0.5, 0.48)) * vec2(aspect * 0.65, 1.0)));
    float upperRightLight = exp(-length((vUv - vec2(0.92, 0.94)) * vec2(aspect * 0.6, 1.0)) * 2.1);

    vec3 obsidianSurface = vec3(0.042, 0.044, 0.052);
    obsidianSurface += uAccent * centerGlow * 0.045;
    obsidianSurface += vec3(0.88, 0.92, 0.98) * upperRightLight * 0.085;
    // Matte mineral dust texture over the obsidian surface
    obsidianSurface += (microSand - 0.5) * 0.028 + (fineGrain - 0.5) * 0.016;

    // Whisper of hidden world even before sweeping so the stage feels alive
    vec3 restingBg = mix(obsidianSurface, worldColor * 0.24, 0.16 * centerGlow);

    // Swept reveal with granular feathered transition
    float grainBreak = smoothstep(0.18, 0.76, revealMask + (microSand - 0.48) * 0.22 * rimEnergy);
    vec3 revealed = worldColor * 0.92 + uAccent * 0.04;
    vec3 finalColor = mix(restingBg, revealed, grainBreak);

    // Bright scattered mineral dust motes along the feathered wave edge
    float edgeSpark = step(0.56, fineGrain) * rimEnergy * (0.45 + microSand * 0.55);
    finalColor += mix(vec3(0.86, 0.9, 0.96), uAccent, 0.45) * edgeSpark * 0.55;

    // Soft peripheral corner vignette
    float vig = smoothstep(1.18, 0.36, length((vUv - 0.5) * vec2(1.22, 1.1)));
    finalColor *= mix(0.45, 1.0, vig);

    gl_FragColor = vec4(finalColor, 1.0);
  }
`,k=`
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying vec3 vWorldPos;
  varying vec2 vScreenUv;

  void main() {
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormalView = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    vWorldPos = (modelMatrix * vec4(position, 1.0)).xyz;

    vec4 clipPos = projectionMatrix * mvPos;
    vScreenUv = (clipPos.xy / clipPos.w) * 0.5 + 0.5;
    gl_Position = clipPos;
  }
`,A=`
  precision highp float;

  uniform sampler2D uTexture;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uHover;
  uniform vec3 uAccent;
  uniform vec3 uRim;

  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying vec3 vWorldPos;
  varying vec2 vScreenUv;

  void main() {
    vec3 N = normalize(vNormalView);
    vec3 V = normalize(vViewDir);

    float ndotv = clamp(dot(N, V), 0.0, 1.0);
    float fresnel = pow(1.0 - ndotv, 2.65);

    // Localized liquid-glass hover ripple + beveled normal refraction
    float liquidRipple = sin(vWorldPos.y * 6.5 - uTime * 2.6 + vWorldPos.x * 4.0) * 0.012 * uHover;
    vec2 baseUv = vec2(vWorldPos.x * 0.28 + 0.48, vWorldPos.y * 0.24 + 0.52);

    // Independent internal world parallax + normal refraction + hover magnification
    float mag = mix(1.0, 0.91, uHover);
    vec2 parallaxUv = (baseUv - 0.5) * mag + 0.5;
    parallaxUv -= uMouse * 0.065;
    parallaxUv += N.xy * (0.115 + uHover * 0.035) + liquidRipple;

    // Clamp refracted UVs within artwork bounds
    vec2 uvR = clamp(parallaxUv + vec2(0.011, 0.004) * (1.0 + fresnel), 0.03, 0.97);
    vec2 uvG = clamp(parallaxUv, 0.03, 0.97);
    vec2 uvB = clamp(parallaxUv - vec2(0.011, 0.004) * (1.0 + fresnel), 0.03, 0.97);

    // Chromatic glass refraction of the inner world
    float r = texture2D(uTexture, uvR).r;
    float g = texture2D(uTexture, uvG).g;
    float b = texture2D(uTexture, uvB).b;
    vec3 refractedWorld = vec3(r, g, b);

    // Boost internal dimensional contrast so the realm glows softly inside the crystal
    refractedWorld = pow(max(refractedWorld, 0.0), vec3(0.92)) * 1.18;

    // Upper-right studio key light + opposite cool fill specular reflections on crystal facets
    vec3 L1 = normalize(vec3(0.75, 0.82, 0.68));
    vec3 H1 = normalize(L1 + V);
    float spec1 = pow(max(dot(N, H1), 0.0), 48.0);

    vec3 L2 = normalize(vec3(-0.7, -0.35, 0.55));
    vec3 H2 = normalize(L2 + V);
    float spec2 = pow(max(dot(N, H2), 0.0), 26.0);

    // Subtle internal caustic band drifting through the glass
    float caustic = pow(
      0.5 + 0.5 * sin(vWorldPos.y * 5.2 + vWorldPos.x * 3.8 + uTime * 1.15),
      5.0
    ) * (0.2 + uHover * 0.25);

    // Smoked obsidian glass body absorption + bright beveled rim
    vec3 glassTint = mix(vec3(0.08, 0.1, 0.14), uAccent, 0.26);
    vec3 color = mix(refractedWorld, glassTint, fresnel * 0.36);

    color += uRim * fresnel * (0.68 + uHover * 0.32);
    color += vec3(1.0, 0.98, 0.96) * spec1 * (0.72 + uHover * 0.35);
    color += uAccent * spec2 * 0.42;
    color += uRim * caustic * 0.18;

    // Crisp faceted glass opacity (thick translucent crystal)
    float alpha = mix(0.90, 0.99, fresnel);
    gl_FragColor = vec4(color, alpha);
  }
`;function j(e=1){let t=new d(1.36,1),n=t.attributes.position,r=new l;for(let t=0;t<n.count;t++){if(r.fromBufferAttribute(n,t),r.y*=1.32,r.x*=.86,r.z*=.82,r.y<0){let e=Math.min(1,Math.abs(r.y)/1.85);r.x*=1-e*.22,r.z*=1-e*.22}let i=Math.sin(r.x*2.9+e*1.7)*Math.cos(r.y*2.4-e*1.1)*Math.sin(r.z*3.1+e);r.multiplyScalar(1+i*.12),n.setXYZ(t,r.x,r.y,r.z)}let i=t.toNonIndexed();return t.dispose(),i.computeVertexNormals(),i}function M({texture:e,accentColor:t,trailRef:n,pointerRef:r,reducedMotion:i}){let{viewport:a,size:o}=u(),s=(0,w.useRef)(null),c=(0,w.useRef)(new p(.5,.5)),d=(0,w.useRef)(0),f=(0,w.useMemo)(()=>({uTexture:{value:e},uRes:{value:new p(o.width,o.height)},uTime:{value:0},uAccent:{value:new g(t)},uTrail:{value:Array.from({length:E},()=>new l(-1,-1,0))}}),[]);return(0,w.useEffect)(()=>{s.current&&(e&&(s.current.uniforms.uTexture.value=e),s.current.uniforms.uAccent.value.set(t))},[e,t]),h((e,t)=>{let a=s.current;if(!a)return;let l=Math.min(t,.05);a.uniforms.uTime.value=e.clock.elapsedTime,a.uniforms.uRes.value.set(o.width,o.height);let u=n.current;for(let e=0;e<E;e++)u[e].z=Math.max(0,u[e].z-l*.56);if(r.current.active&&!i&&(c.current.x=y.lerp(c.current.x,r.current.x,l*14),c.current.y=y.lerp(c.current.y,r.current.y,l*14),u[0].set(c.current.x,c.current.y,1),e.clock.elapsedTime-d.current>.036)){for(let e=E-1;e>0;e--)u[e].copy(u[e-1]),u[e].z*=.94;d.current=e.clock.elapsedTime}let f=a.uniforms.uTrail.value;for(let e=0;e<E;e++)f[e].copy(u[e])}),e?(0,T.jsxs)(`mesh`,{position:[0,0,-2.5],scale:[a.width*1.55,a.height*1.55,1],children:[(0,T.jsx)(`planeGeometry`,{args:[1,1]}),(0,T.jsx)(`shaderMaterial`,{ref:s,vertexShader:D,fragmentShader:O,uniforms:f,depthWrite:!1})]}):null}function N({texture:e,world:t,pointerRef:n,hovered:r,setHovered:i,transitionPulse:a,onInspect:o,reducedMotion:s}){let l=(0,w.useRef)(null),u=(0,w.useRef)(null),d=(0,w.useRef)(0),f=(0,w.useRef)(0),{geometry:m,edgesGeo:_}=(0,w.useMemo)(()=>{let e=j(t.crystalSeed);return{geometry:e,edgesGeo:new S(e,16)}},[t.crystalSeed]);(0,w.useEffect)(()=>()=>{m.dispose(),_.dispose()},[m,_]),(0,w.useEffect)(()=>{f.current=1},[a]);let v=(0,w.useMemo)(()=>({uTexture:{value:e},uTime:{value:0},uMouse:{value:new p(0,0)},uHover:{value:0},uAccent:{value:new g(t.accentHex)},uRim:{value:new g(t.rimHex)}}),[]);return(0,w.useEffect)(()=>{u.current&&(e&&(u.current.uniforms.uTexture.value=e),u.current.uniforms.uAccent.value.set(t.accentHex),u.current.uniforms.uRim.value.set(t.rimHex))},[e,t.accentHex,t.rimHex]),h((e,t)=>{let i=Math.min(t,.05),a=e.clock.elapsedTime;d.current=y.lerp(d.current,+!!r,i*6),f.current=y.lerp(f.current,0,i*3.8);let o=(n.current.x-.5)*2,c=(n.current.y-.5)*2;if(u.current&&(u.current.uniforms.uTime.value=a,u.current.uniforms.uHover.value=d.current,u.current.uniforms.uMouse.value.set(o,c)),l.current){let e=s?0:Math.sin(a*1.15)*.11;l.current.position.y=e+.06;let t=(s?0:a*.16)+o*.52+f.current*1.25,n=-c*.32+Math.sin(a*.7)*.06;l.current.rotation.y=y.lerp(l.current.rotation.y,t,i*4.5),l.current.rotation.x=y.lerp(l.current.rotation.x,n,i*4.5);let u=(r?1.07:1)*(1-f.current*.14),d=y.lerp(l.current.scale.x,u,i*5.5);l.current.scale.setScalar(d)}}),e?(0,T.jsxs)(`group`,{children:[(0,T.jsxs)(`group`,{ref:l,onPointerOver:e=>{e.stopPropagation(),i(!0),c.playHover(),document.body.style.cursor=`pointer`},onPointerOut:()=>{i(!1),document.body.style.cursor=``},onClick:e=>{e.stopPropagation(),c.playClick(),o()},children:[(0,T.jsx)(`mesh`,{geometry:m,children:(0,T.jsx)(`shaderMaterial`,{ref:u,vertexShader:k,fragmentShader:A,uniforms:v,transparent:!0})}),(0,T.jsx)(`lineSegments`,{geometry:_,scale:1.003,children:(0,T.jsx)(`lineBasicMaterial`,{color:t.rimHex,transparent:!0,opacity:r?.42:.2})})]}),(0,T.jsx)(`group`,{position:[0,-2.05,-.15],rotation:[-Math.PI/2.08,0,0],children:[.85,1.38,1.95].map((e,n)=>(0,T.jsxs)(`mesh`,{children:[(0,T.jsx)(`ringGeometry`,{args:[e,e+.015,64]}),(0,T.jsx)(`meshBasicMaterial`,{color:t.rimHex,transparent:!0,opacity:.18-n*.045,side:2})]},e))})]}):null}function P({worlds:e,activeIdx:t,pointerRef:n,hovered:r,setHovered:i,transitionPulse:a,onInspect:o,reducedMotion:s}){let[c,u]=(0,w.useState)({}),d=(0,w.useRef)(Array.from({length:E},()=>new l(-1,-1,0)));(0,w.useEffect)(()=>{let t=new m,n=!0,r=[];return e.forEach(e=>{t.load(e.image,t=>{if(!n){t.dispose();return}t.minFilter=f,t.magFilter=f,t.colorSpace=_,r.push(t),u(n=>({...n,[e.id]:t}))})}),()=>{n=!1,r.forEach(e=>e.dispose())}},[e]);let p=e[t],h=c[p.id]||null;return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(M,{texture:h,accentColor:p.accentHex,trailRef:d,pointerRef:n,reducedMotion:s}),(0,T.jsx)(N,{texture:h,world:p,pointerRef:n,hovered:r,setHovered:i,transitionPulse:a,onInspect:o,reducedMotion:s})]})}function F({onSelectProjectById:t}){let n=i.crystalWorlds,[a,s]=(0,w.useState)(0),[l,u]=(0,w.useState)(0),[d,f]=(0,w.useState)(!1),[p]=(0,w.useState)(()=>x()),[m]=(0,w.useState)(()=>v()),[h,g]=(0,w.useState)(!0),[_,y]=(0,w.useState)(!0),S=(0,w.useRef)(null),E=(0,w.useRef)({x:.5,y:.5,active:!1}),D=n[a];(0,w.useEffect)(()=>{let e=()=>y(!document.hidden),t=S.current,n;return t&&(n=new IntersectionObserver(([e])=>g(e.isIntersecting),{rootMargin:`160px`}),n.observe(t)),document.addEventListener(`visibilitychange`,e),()=>{n?.disconnect(),document.removeEventListener(`visibilitychange`,e),document.body.style.cursor=``}},[]);let O=e=>{let t=(e+n.length)%n.length;t!==a&&(c.playTransition(),s(t),u(e=>e+1))};return(0,T.jsx)(`div`,{ref:S,onMouseMove:e=>{let t=e.currentTarget.getBoundingClientRect();E.current={x:(e.clientX-t.left)/t.width,y:1-(e.clientY-t.top)/t.height,active:!0}},onMouseLeave:()=>{E.current.active=!1,f(!1)},className:`relative rounded-3xl overflow-hidden border border-white/[0.09] bg-[#0b0b0e] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.95)]`,children:(0,T.jsxs)(`div`,{className:`relative h-[430px] sm:h-[490px] lg:h-[520px] w-full`,children:[p?(0,T.jsx)(b,{camera:{position:[0,0,5.4],fov:44},dpr:[1,1.5],frameloop:_&&h?`always`:`demand`,gl:{antialias:!0,alpha:!1,powerPreference:`high-performance`},children:(0,T.jsx)(P,{worlds:n,activeIdx:a,pointerRef:E,hovered:d,setHovered:f,transitionPulse:l,onInspect:()=>t(D.id),reducedMotion:m})}):(0,T.jsxs)(`div`,{className:`relative w-full h-full`,children:[(0,T.jsx)(`img`,{src:D.image,alt:D.realmTitle,className:`w-full h-full object-cover object-[42%_42%] scale-[1.1] opacity-45`}),(0,T.jsx)(`div`,{className:`absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/40 to-transparent`})]}),(0,T.jsxs)(`div`,{className:`pointer-events-none absolute top-4 sm:top-6 inset-x-4 sm:inset-x-7 flex items-center justify-between gap-4 z-10`,children:[(0,T.jsxs)(`div`,{className:`space-y-1`,children:[(0,T.jsxs)(`span`,{className:`font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-300 block`,children:[`WORLD `,D.indexLabel]}),(0,T.jsx)(`span`,{className:`font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500 hidden sm:block`,children:D.meta})]}),(0,T.jsxs)(`div`,{className:`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#09090b]/75 border border-white/[0.1] backdrop-blur-md`,children:[(0,T.jsx)(o,{className:`w-3 h-3 text-sky-300`}),(0,T.jsx)(`span`,{className:`font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-300`,children:`Sweep cursor to uncover world`})]})]}),(0,T.jsx)(`div`,{className:`pointer-events-none absolute bottom-20 left-5 right-5 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 sm:left-auto sm:right-7 sm:w-64 lg:w-72 z-10`,children:(0,T.jsxs)(`div`,{className:`flex items-start gap-3`,children:[(0,T.jsxs)(`div`,{className:`hidden lg:flex items-center mt-3.5 shrink-0`,children:[(0,T.jsx)(`span`,{className:`w-1.5 h-1.5 rounded-full bg-zinc-200`}),(0,T.jsx)(`span`,{className:`w-10 h-px bg-gradient-to-r from-zinc-200/80 to-white/15`})]}),(0,T.jsxs)(`div`,{className:`space-y-2.5 bg-[#09090b]/60 sm:bg-transparent backdrop-blur-md sm:backdrop-blur-none p-4 sm:p-0 rounded-2xl border border-white/[0.08] sm:border-0`,children:[(0,T.jsx)(`h3`,{className:`font-display text-2xl sm:text-3xl font-semibold tracking-[0.04em] text-white leading-none`,children:D.realmTitle}),(0,T.jsx)(`p`,{className:`text-xs sm:text-sm text-zinc-400 leading-relaxed`,children:D.subtitle}),(0,T.jsxs)(`button`,{type:`button`,onMouseEnter:()=>c.playHover(),onClick:()=>{c.playClick(),t(D.id)},className:`pointer-events-auto btn-studio group inline-flex items-center gap-1.5 pt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-100 hover:text-white`,children:[(0,T.jsx)(`span`,{className:`border-b border-white/35 group-hover:border-white pb-0.5 transition-colors`,children:`Inspect project`}),(0,T.jsx)(r,{className:`w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform`})]})]})]})}),(0,T.jsxs)(`div`,{className:`absolute bottom-4 inset-x-4 sm:inset-x-7 flex items-center justify-between gap-3 z-20`,children:[(0,T.jsxs)(`div`,{className:`flex items-center gap-1.5`,children:[(0,T.jsx)(`button`,{type:`button`,onClick:()=>O(a-1),"aria-label":`Previous 3D world`,className:`btn-studio p-2 rounded-xl bg-[#09090b]/80 hover:bg-white/[0.1] border border-white/[0.1] text-zinc-300 hover:text-white backdrop-blur-md`,children:(0,T.jsx)(C,{className:`w-4 h-4`})}),(0,T.jsx)(`button`,{type:`button`,onClick:()=>O(a+1),"aria-label":`Next 3D world`,className:`btn-studio p-2 rounded-xl bg-[#09090b]/80 hover:bg-white/[0.1] border border-white/[0.1] text-zinc-300 hover:text-white backdrop-blur-md`,children:(0,T.jsx)(e,{className:`w-4 h-4`})})]}),(0,T.jsx)(`div`,{className:`flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5`,children:n.map((e,t)=>(0,T.jsx)(`button`,{type:`button`,onMouseEnter:()=>c.playHover(),onClick:()=>O(t),className:`btn-studio shrink-0 px-3 py-1.5 rounded-xl font-mono text-[10px] uppercase tracking-[0.16em] backdrop-blur-md border transition-colors ${t===a?`bg-zinc-100 text-zinc-950 border-zinc-100 font-semibold`:`bg-[#09090b]/75 text-zinc-400 border-white/[0.08] hover:text-white hover:border-white/[0.18]`}`,children:e.shortName},e.id))})]})]})})}export{F as default};