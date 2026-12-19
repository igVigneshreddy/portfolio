import{a as e,n as t,t as n}from"./index-Dt8p8qtZ.js";import{_ as r,a as i,h as a,i as o,m as s,n as c,p as l,r as u,t as d,v as f,y as p}from"./webgl-Cax7Xp0f.js";var m=e(t(),1),h=n(),g=14,_=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`,v=`
  precision highp float;

  uniform sampler2D uTexture;
  uniform vec2 uImageRes;
  uniform vec2 uPlaneRes;
  uniform float uTime;
  uniform vec3 uTrail[${g}];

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
    // Slight upward framing bias for portraits (object-top feel)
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

    for (int i = 0; i < ${g}; i++) {
      vec3 pt = uTrail[i];
      if (pt.z > 0.005) {
        vec2 diff = vUv - pt.xy;
        diff.x *= aspect;
        float dist = length(diff);

        // Organic fluid noise wobble around radius
        float angle = atan(diff.y, diff.x);
        float wobble =
          0.028 * sin(angle * 4.0 + uTime * 3.2 + float(i)) +
          0.018 * cos(angle * 7.0 - uTime * 2.4) +
          0.022 * (noise(vUv * 6.5 + uTime * 0.8) - 0.5);

        float radius = (0.21 + wobble) * pt.z;
        float blob = smoothstep(radius + 0.07, radius - 0.055, dist);
        mask = max(mask, blob * pt.z);

        // Concentric water ripple refraction ring
        float ring = exp(-pow((dist - radius) * 18.0, 2.0)) * pt.z;
        float wave = sin(dist * 46.0 - uTime * 8.0) * ring;
        vec2 dir = dist > 0.0001 ? normalize(diff) : vec2(0.0);
        rippleOffset += dir * wave * 0.016;
      }
    }

    vec2 refractedUv = clamp(uv + rippleOffset, 0.001, 0.999);
    vec4 baseColor = texture2D(uTexture, refractedUv);

    // Build futuristic holographic blueprint / cyber-alt layer revealed inside the liquid mask
    vec2 texel = 1.6 / max(uImageRes, vec2(1.0));
    float lC = dot(texture2D(uTexture, refractedUv).rgb, vec3(0.299, 0.587, 0.114));
    float lR = dot(texture2D(uTexture, clamp(refractedUv + vec2(texel.x, 0.0), 0.0, 1.0)).rgb, vec3(0.299, 0.587, 0.114));
    float lL = dot(texture2D(uTexture, clamp(refractedUv - vec2(texel.x, 0.0), 0.0, 1.0)).rgb, vec3(0.299, 0.587, 0.114));
    float lU = dot(texture2D(uTexture, clamp(refractedUv + vec2(0.0, texel.y), 0.0, 1.0)).rgb, vec3(0.299, 0.587, 0.114));
    float lD = dot(texture2D(uTexture, clamp(refractedUv - vec2(0.0, texel.y), 0.0, 1.0)).rgb, vec3(0.299, 0.587, 0.114));

    float edge = clamp(length(vec2(lR - lL, lU - lD)) * 4.4, 0.0, 1.0);

    // Animated blueprint grid + scanline backdrop
    vec2 gridUv = fract(vUv * vec2(18.0, 22.0));
    float gridLine = smoothstep(0.95, 1.0, gridUv.x) + smoothstep(0.95, 1.0, gridUv.y);
    float scanline = 0.05 * sin(vUv.y * 160.0 - uTime * 4.0);

    vec3 deepMidnight = vec3(0.025, 0.05, 0.13);
    vec3 electricCyan = vec3(0.13, 0.85, 0.96);
    vec3 neonViolet = vec3(0.58, 0.36, 0.98);

    // Stylized cyber-blueprint portrait layer
    vec3 altBg = mix(deepMidnight, neonViolet * 0.35, vUv.y * 0.75 + 0.1);
    vec3 duoTone = mix(altBg, mix(electricCyan, neonViolet, 0.42), pow(lC, 1.15) * 0.82);
    vec3 altColor = duoTone + electricCyan * edge * 0.95 + electricCyan * gridLine * 0.09 + scanline;

    // Liquid refractive highlight along the water boundary
    float rim = smoothstep(0.12, 0.45, mask) * (1.0 - smoothstep(0.45, 0.88, mask));
    vec3 finalRgb = mix(baseColor.rgb, altColor, smoothstep(0.18, 0.78, mask));
    finalRgb += mix(electricCyan, vec3(1.0), 0.35) * rim * 0.55;

    gl_FragColor = vec4(finalRgb, 1.0);
  }
`;function y({imageUrl:e,pointerRef:t}){let{size:n}=i(),[c,u]=(0,m.useState)(null),d=(0,m.useRef)(null),y=(0,m.useRef)(Array.from({length:g},()=>new p(-1,-1,0))),b=(0,m.useRef)(new f(-1,-1)),x=(0,m.useRef)(0);(0,m.useEffect)(()=>{let t=new r,n=!0,i=null;return t.load(e,e=>{if(!n){e.dispose();return}e.minFilter=l,e.magFilter=l,e.colorSpace=a,i=e,u(e)}),()=>{n=!1,i&&i.dispose()}},[e]);let S=(0,m.useMemo)(()=>({uTexture:{value:null},uImageRes:{value:new f(1e3,1e3)},uPlaneRes:{value:new f(400,430)},uTime:{value:0},uTrail:{value:Array.from({length:g},()=>new p(-1,-1,0))}}),[]);return(0,m.useEffect)(()=>{let e=d.current;c&&e&&(e.uniforms.uTexture.value=c,c.image&&e.uniforms.uImageRes.value.set(c.image.naturalWidth||c.image.width||1e3,c.image.naturalHeight||c.image.height||1e3))},[c]),o((e,r)=>{let i=d.current;if(!i)return;let a=Math.min(r,.05);i.uniforms.uTime.value=e.clock.elapsedTime,i.uniforms.uPlaneRes.value.set(n.width,n.height);let o=y.current;for(let e=0;e<g;e++)o[e].z=Math.max(0,o[e].z-a*1.15);if(t.current.active){if(b.current.x<0?b.current.set(t.current.x,t.current.y):(b.current.x=s.lerp(b.current.x,t.current.x,a*14),b.current.y=s.lerp(b.current.y,t.current.y,a*14)),o[0].set(b.current.x,b.current.y,1),e.clock.elapsedTime-x.current>.04){for(let e=g-1;e>0;e--)o[e].copy(o[e-1]),o[e].z*=.92;x.current=e.clock.elapsedTime}}else b.current.set(-1,-1);let c=i.uniforms.uTrail.value;for(let e=0;e<g;e++)c[e].copy(o[e])}),c?(0,h.jsxs)(`mesh`,{children:[(0,h.jsx)(`planeGeometry`,{args:[2,2]}),(0,h.jsx)(`shaderMaterial`,{ref:d,vertexShader:_,fragmentShader:v,uniforms:S})]}):null}function b({imageUrl:e,alt:t}){let[n]=(0,m.useState)(()=>typeof window>`u`?!1:d()&&!c()&&!window.matchMedia(`(pointer: coarse)`).matches),[r,i]=(0,m.useState)(!1),[a,o]=(0,m.useState)(!1),s=(0,m.useRef)(null),l=(0,m.useRef)({x:.5,y:.5,active:!1});(0,m.useEffect)(()=>{let e=s.current;if(!e||!n)return;let t=new IntersectionObserver(([e])=>i(e.isIntersecting),{rootMargin:`120px`});return t.observe(e),()=>t.disconnect()},[n]);let f=e=>{let t=e.currentTarget.getBoundingClientRect();l.current={x:(e.clientX-t.left)/t.width,y:1-(e.clientY-t.top)/t.height,active:!0}};return(0,h.jsxs)(`div`,{ref:s,onMouseEnter:e=>{o(!0),f(e)},onMouseMove:f,onMouseLeave:()=>{o(!1),l.current.active=!1},className:`relative aspect-[4/4.3] rounded-2xl overflow-hidden bg-slate-900 border border-white/10`,children:[(0,h.jsx)(`img`,{src:e,alt:t,loading:`lazy`,className:`w-full h-full object-cover object-top`}),n&&(0,h.jsx)(`div`,{className:`absolute inset-0 z-10`,children:(0,h.jsx)(u,{orthographic:!0,dpr:[1,1.5],frameloop:r?`always`:`demand`,gl:{antialias:!0,alpha:!1,powerPreference:`high-performance`},children:(0,h.jsx)(y,{imageUrl:e,pointerRef:l})})}),n&&(0,h.jsx)(`div`,{className:`pointer-events-none absolute top-3 right-3 z-20 px-2.5 py-1 rounded-full bg-slate-950/75 border border-cyan-400/30 backdrop-blur-md font-mono text-[10px] uppercase tracking-wider text-cyan-200 transition-opacity duration-300 ${a?`opacity-45`:`opacity-95`}`,children:`Hover · Liquid Reveal`})]})}export{b as default};