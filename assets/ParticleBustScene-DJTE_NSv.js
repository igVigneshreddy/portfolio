import{c as e,d as t,n,s as r,t as i}from"./index-B_3fhGPU.js";import{_ as a,a as o,g as s,i as c,l,n as u,o as d,p as f,r as p,s as m,t as h,v as g}from"./webgl-Bhfu-746.js";var _=t(e(),1),v=r(),y=`#38bdf8`,b=`
  attribute vec3 aNormal;
  attribute float aSize;
  attribute float aLum;
  attribute float aSeed;

  uniform float uPixelRatio;
  uniform float uTime;
  uniform vec2 uCursor;
  uniform float uCursorActive;
  uniform vec4 uPulse0;
  uniform vec4 uPulse1;
  uniform float uReducedMotion;

  varying vec3 vWorldPos;
  varying vec3 vNormalWorld;
  varying float vLum;
  varying float vHoverWave;
  varying float vSonar;
  varying float vBlur;

  float evalPulseRing(vec2 p, vec4 pulse, float maxSpeed) {
    if (pulse.w <= 0.001 || pulse.z < 0.0) return 0.0;
    float radius = pulse.z * maxSpeed;
    float d = length(p - pulse.xy);
    float ring = exp(-pow((d - radius) / 0.22, 2.0));
    float fade = exp(-pulse.z * 1.05);
    return ring * fade * pulse.w;
  }

  void main() {
    vec3 p = position;
    float motion = 1.0 - uReducedMotion;

    // Subtle in-place micro-breathing (strictly contained inside the bust silhouette)
    p.z += motion * sin(uTime * 1.15 + aSeed) * 0.014;
    p.x += motion * cos(uTime * 0.85 + aSeed * 1.3) * 0.003;
    p.y += motion * sin(uTime * 0.92 + aSeed * 0.7) * 0.003;

    // 1. Hover 3D Sonar Relief Wave (pure Z-axis tactile elevation, zero horizontal scatter)
    float hoverDist = length(p.xy - uCursor);
    float tactileSwell = exp(-hoverDist * hoverDist / 0.48);
    float microRipple = (0.5 + 0.5 * sin(hoverDist * 11.0 - uTime * 4.4)) * exp(-hoverDist * 1.65);
    float hoverWave = clamp(tactileSwell * 0.85 + microRipple * 0.35, 0.0, 1.0) * uCursorActive * motion;
    p.z += hoverWave * 0.30;

    // 2. Click Concentric Sonar Pulse Rings
    float clickSonar =
      evalPulseRing(p.xy, uPulse0, 2.75) +
      evalPulseRing(p.xy, uPulse1, 2.75);

    // 3. Faint Ambient Idle Sonar Heartbeat (every 6.5s so bust feels alive before hover)
    float cycle = mod(uTime + 1.8, 6.5);
    float idleRadius = cycle * 1.65;
    float idleDist = length(p.xy - vec2(0.0, 0.16));
    float idleRing = exp(-pow((idleDist - idleRadius) / 0.24, 2.0)) * exp(-cycle * 0.85) * 0.32 * motion;

    float totalSonar = clamp(clickSonar + idleRing, 0.0, 1.35);
    p.z += totalSonar * 0.22;

    vec4 worldPosition = modelMatrix * vec4(p, 1.0);
    vWorldPos = worldPosition.xyz;
    vNormalWorld = normalize(mat3(modelMatrix) * aNormal);
    vLum = aLum;
    vHoverWave = hoverWave;
    vSonar = totalSonar;

    vec4 mvPosition = viewMatrix * worldPosition;

    // 4. Cinema Macro Depth-of-Field (sharp foreground facial/hair planes, softer deep back edges)
    float focalDist = abs(-mvPosition.z - 4.48);
    float dofBlur = smoothstep(0.32, 1.35, focalDist);
    vBlur = dofBlur;

    float sizeBoost = 1.0 + hoverWave * 0.28 + totalSonar * 0.32 + dofBlur * 0.38;
    gl_PointSize = aSize * sizeBoost * uPixelRatio * (3.95 / max(-mvPosition.z, 0.5));
    gl_Position = projectionMatrix * mvPosition;
  }
`,x=`
  precision highp float;

  uniform vec3 uLightPos;
  uniform vec3 uAccentColor;
  uniform float uAccentBoost;

  varying vec3 vWorldPos;
  varying vec3 vNormalWorld;
  varying float vLum;
  varying float vHoverWave;
  varying float vSonar;
  varying float vBlur;

  void main() {
    vec2 centered = gl_PointCoord - vec2(0.5);
    float dist = length(centered);
    if (dist > 0.5) discard;

    // Cinema macro depth-of-field grain softness (crisp foreground, soft bokeh back contours)
    float innerEdge = mix(0.24, 0.03, vBlur);
    float grain = smoothstep(0.5, innerEdge, dist);

    // Real-time 3D studio directional lighting from cursor-driven spotlight
    vec3 N = normalize(vNormalWorld);
    vec3 L = normalize(uLightPos - vWorldPos);
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 H = normalize(L + V);

    float ndotl = max(dot(N, L), 0.0);
    float spec = pow(max(dot(N, H), 0.0), 20.0);
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.3);

    // Matte obsidian-to-sculpted-silver base tone
    vec3 deepObsidian = vec3(0.20, 0.21, 0.25);
    vec3 sculptedSilver = vec3(0.76, 0.78, 0.83);
    vec3 warmStudioWhite = vec3(0.96, 0.96, 0.98);

    vec3 baseTone = mix(deepObsidian, sculptedSilver, smoothstep(0.05, 0.72, vLum));
    baseTone = mix(baseTone, warmStudioWhite, smoothstep(0.72, 1.0, vLum) * 0.72);

    // Live 3D studio spotlight shading + specular contour catch
    float studioKey = 0.74 + ndotl * 0.44;
    vec3 litColor = baseTone * studioKey;
    litColor += mix(warmStudioWhite, uAccentColor, 0.32 + uAccentBoost * 0.45) * spec * (0.28 + vLum * 0.42);

    // Card-synced studio rim light wrapping around silhouette contours
    float rimStrength = (0.22 + uAccentBoost * 0.52) * fresnel * (0.35 + vLum * 0.65);
    litColor += uAccentColor * rimStrength;

    // Hover Z-depth relief bloom (crisp illuminated silver-accent sheen)
    vec3 hoverTint = mix(vec3(0.92, 0.95, 1.0), uAccentColor, 0.52);
    litColor = mix(litColor, hoverTint, clamp(vHoverWave * 0.52, 0.0, 0.65));

    // Sonar pulse ring illumination tracing facial features and hair waves
    vec3 sonarTint = mix(uAccentColor, vec3(0.94, 0.98, 1.0), 0.45);
    litColor += sonarTint * vSonar * (0.48 + vLum * 0.55);

    float alpha = mix(0.56, 0.98, vLum);
    alpha *= mix(1.0, 0.66, vBlur);
    alpha = min(1.0, alpha + vSonar * 0.25 + vHoverWave * 0.14);

    gl_FragColor = vec4(litColor, grain * alpha);
  }
`;function S(e,t){let n=t?156:216,r=e.naturalHeight/Math.max(e.naturalWidth,1),i=Math.round(n*r),a=document.createElement(`canvas`);a.width=n,a.height=i;let o=a.getContext(`2d`,{willReadFrequently:!0});o.drawImage(e,0,0,n,i);let{data:s}=o.getImageData(0,0,n,i),c=new Float32Array(n*i);for(let e=0;e<n*i;e++){let t=e*4;c[e]=(s[t]*.299+s[t+1]*.587+s[t+2]*.114)/255}let l=e=>{let t=Math.sin(e*12.9898+78.233)*43758.5453;return t-Math.floor(t)},u=[],d=4.22,f=d/r;for(let e=1;e<i-1;e++){let t=e/i;for(let r=1;r<n-1;r++){let a=r/n,o=c[e*n+r];if(o<.048)continue;let s=o>.2?.94:.42+o*2.2;if(l(r*131+e*977)>s)continue;let p=(l(r*17+e*53)-.5)*(f/n)*.92,m=(l(r*41+e*89)-.5)*(d/i)*.92,h=(a-.5)*f+p,g=(.5-t)*d+m,_=Math.max(0,1-((a-.5)*2.1)**2),v=Math.max(0,1-((t-.47)*1.65)**2),y=o*.86+_*v*.56-.52+(l(r*73+e*29)-.5)*.04,b=c[e*n+(r+1)]-c[e*n+(r-1)],x=c[(e+1)*n+r]-c[(e-1)*n+r],S=-b*2.4+(a-.5)*1.35,C=x*2.4+(.46-t)*.65,w=.85,T=1/Math.max(Math.hypot(S,C,w),1e-4);S*=T,C*=T,w*=T,u.push({x:h,y:g,z:y,nx:S,ny:C,nz:w,lum:Math.min(1,o**.88*1.12),size:1.55+o*1.55+l(r*5+e*7)*.72,seed:l(r*97+e*61)*Math.PI*2})}}let p=u.length,m=new Float32Array(p*3),h=new Float32Array(p*3),g=new Float32Array(p),_=new Float32Array(p),v=new Float32Array(p);for(let e=0;e<p;e++){let t=u[e],n=e*3;m[n]=t.x,m[n+1]=t.y,m[n+2]=t.z,h[n]=t.nx,h[n+1]=t.ny,h[n+2]=t.nz,g[e]=t.size,_[e]=t.lum,v[e]=t.seed}return{count:p,positions:m,normals:h,sizes:g,lums:_,seeds:v}}function C({data:e,pointerLocalRef:t,pointerActiveRef:n,globalMouseRef:r,pulsesRef:i,accentHex:u,accentBoost:p,reducedMotion:h}){let S=(0,_.useRef)(null),C=(0,_.useRef)(null),w=(0,_.useRef)(new s(0,.1)),T=(0,_.useRef)(0),E=(0,_.useRef)(new a(2.2,2,3.6)),D=(0,_.useRef)(new a(2.2,2,3.6)),O=(0,_.useRef)(new l(u||y)),k=(0,_.useRef)(0),{gl:A}=o(),j=(0,_.useMemo)(()=>{let t=new m;return t.setAttribute(`position`,new d(e.positions,3)),t.setAttribute(`aNormal`,new d(e.normals,3)),t.setAttribute(`aSize`,new d(e.sizes,1)),t.setAttribute(`aLum`,new d(e.lums,1)),t.setAttribute(`aSeed`,new d(e.seeds,1)),t},[e]),M=(0,_.useMemo)(()=>({uPixelRatio:{value:Math.min(A.getPixelRatio(),2)},uTime:{value:0},uCursor:{value:new s(0,.1)},uCursorActive:{value:0},uLightPos:{value:new a(2.2,2,3.6)},uAccentColor:{value:new l(y)},uAccentBoost:{value:0},uPulse0:{value:new g(0,0,-1,0)},uPulse1:{value:new g(0,0,-1,0)},uReducedMotion:{value:+!!h}}),[A,h]);return(0,_.useEffect)(()=>{O.current.set(u||y)},[u]),(0,_.useEffect)(()=>()=>{j.dispose()},[j]),c((e,a)=>{let o=Math.min(a,.05),s=e.clock.elapsedTime,c=C.current;if(S.current){let e=h?-.05:r.current.x*.26-.05,t=h?.02:-r.current.y*.16+.02;S.current.rotation.y=f.lerp(S.current.rotation.y,e,o*3.4),S.current.rotation.x=f.lerp(S.current.rotation.x,t,o*3.4)}if(!c)return;T.current=f.lerp(T.current,+!!n.current,o*5.5),n.current&&(w.current.x=f.lerp(w.current.x,t.current.x,o*11),w.current.y=f.lerp(w.current.y,t.current.y,o*11)),D.current.set(1.1+r.current.x*3.4,1.2-r.current.y*2.6,3.2+T.current*.8),E.current.lerp(D.current,o*4.5),c.uniforms.uAccentColor.value.lerp(O.current,o*4.2),k.current=f.lerp(k.current,+!!p,o*4.5);let l=i.current;for(let e=0;e<2;e++){let t=l[e];t.w>0&&(t.z+=o,t.z>3.2&&(t.w=0,t.z=-1))}c.uniforms.uTime.value=s,c.uniforms.uCursor.value.copy(w.current),c.uniforms.uCursorActive.value=T.current,c.uniforms.uLightPos.value.copy(E.current),c.uniforms.uAccentBoost.value=k.current,c.uniforms.uPulse0.value.copy(l[0]),c.uniforms.uPulse1.value.copy(l[1])}),(0,v.jsx)(`group`,{ref:S,children:(0,v.jsx)(`points`,{geometry:j,frustumCulled:!1,children:(0,v.jsx)(`shaderMaterial`,{ref:C,vertexShader:b,fragmentShader:x,uniforms:M,transparent:!0,depthWrite:!1,blending:1})})})}function w({reducedMotion:e}){let t=(0,_.useRef)(null),n=(0,_.useMemo)(()=>{let e=new Float32Array(240),t=e=>{let t=Math.sin(e*19.19+41.3)*43758.5453;return t-Math.floor(t)};for(let n=0;n<80;n++)e[n*3]=(t(n*3+1)-.5)*6.4,e[n*3+1]=(t(n*3+2)-.5)*5.2,e[n*3+2]=(t(n*3+3)-.5)*2.8-.6;let n=new m;return n.setAttribute(`position`,new d(e,3)),n},[]);return(0,_.useEffect)(()=>()=>n.dispose(),[n]),c((n,r)=>{!t.current||e||(t.current.rotation.y+=r*.02)}),(0,v.jsx)(`points`,{ref:t,geometry:n,children:(0,v.jsx)(`pointsMaterial`,{size:.024,color:`#d4d4d8`,transparent:!0,opacity:.22,depthWrite:!1,sizeAttenuation:!0})})}function T({pointerLocalRef:e,pointerActiveRef:t,onTriggerPulse:n}){return(0,v.jsxs)(`mesh`,{position:[0,0,.25],onPointerMove:n=>{e.current.set(n.point.x,n.point.y),t.current=!0},onPointerOver:n=>{e.current.set(n.point.x,n.point.y),t.current=!0},onPointerOut:()=>{t.current=!1},onClick:e=>{e.stopPropagation(),n(e.point.x,e.point.y)},children:[(0,v.jsx)(`planeGeometry`,{args:[6.4,6.4]}),(0,v.jsx)(`meshBasicMaterial`,{transparent:!0,opacity:0,depthWrite:!1})]})}function E({activeAccent:e=null}){let[t]=(0,_.useState)(()=>h()),[r]=(0,_.useState)(()=>u()),[a,o]=(0,_.useState)(null),[c,l]=(0,_.useState)(!0),[d,f]=(0,_.useState)(!0),m=(0,_.useRef)(null),b=(0,_.useRef)(new s(0,.1)),x=(0,_.useRef)(!1),E=(0,_.useRef)({x:0,y:0}),D=(0,_.useRef)([new g(0,0,-1,0),new g(0,0,-1,0)]),O=(0,_.useRef)(0);return(0,_.useEffect)(()=>{if(!t)return;let e=!0,r=new Image;return r.crossOrigin=`anonymous`,r.onload=()=>{e&&o(S(r,window.innerWidth<768))},r.src=n.heroBust,()=>{e=!1}},[t]),(0,_.useEffect)(()=>{let e=()=>f(!document.hidden),t=e=>{E.current.x=e.clientX/window.innerWidth*2-1,E.current.y=e.clientY/window.innerHeight*2-1},n=m.current,r;return n&&(r=new IntersectionObserver(([e])=>l(e.isIntersecting),{rootMargin:`150px`}),r.observe(n)),document.addEventListener(`visibilitychange`,e),window.addEventListener(`mousemove`,t,{passive:!0}),()=>{r?.disconnect(),document.removeEventListener(`visibilitychange`,e),window.removeEventListener(`mousemove`,t)}},[]),t?(0,v.jsxs)(`div`,{ref:m,className:`relative w-full h-[400px] sm:h-[480px] lg:h-[560px] select-none cursor-pointer`,"aria-label":`Interactive 3D obsidian sculpture of Karna Vignesh — hover for studio lighting and depth wave, click for sonar pulse`,children:[(0,v.jsx)(`div`,{"aria-hidden":`true`,className:`pointer-events-none absolute -top-10 -right-8 w-80 h-80 rounded-full blur-2xl transition-opacity duration-500`,style:{background:e?`radial-gradient(circle, ${e}22 0%, rgba(226,232,240,0.06) 44%, transparent 72%)`:`radial-gradient(circle, rgba(226,232,240,0.11) 0%, rgba(56,189,248,0.04) 42%, transparent 72%)`}}),!a&&(0,v.jsx)(`div`,{className:`absolute inset-0 flex items-center justify-center`,children:(0,v.jsx)(`div`,{className:`w-8 h-8 rounded-full border border-white/15 border-t-zinc-200 animate-spin`})}),a&&(0,v.jsxs)(p,{camera:{position:[0,.05,4.95],fov:42},dpr:[1,1.75],frameloop:d&&c?`always`:`demand`,gl:{antialias:!0,alpha:!0,powerPreference:`high-performance`},onCreated:({gl:e})=>{e.setClearColor(0,0)},children:[(0,v.jsx)(C,{data:a,pointerLocalRef:b,pointerActiveRef:x,globalMouseRef:E,pulsesRef:D,accentHex:e||y,accentBoost:!!e,reducedMotion:r}),(0,v.jsx)(w,{reducedMotion:r}),(0,v.jsx)(T,{pointerLocalRef:b,pointerActiveRef:x,onTriggerPulse:(e,t)=>{let n=O.current%2;O.current+=1,D.current[n].set(e,t,0,1.15),i.playTransition()}})]}),(0,v.jsx)(`div`,{"aria-hidden":`true`,className:`pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_68%_72%_at_50%_48%,transparent_48%,#09090b_100%)]`}),(0,v.jsxs)(`div`,{className:`pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#09090b]/80 border border-white/[0.08] backdrop-blur-md whitespace-nowrap`,children:[(0,v.jsx)(`span`,{className:`w-1.5 h-1.5 rounded-full animate-pulse shrink-0 transition-colors duration-300`,style:{backgroundColor:e||`#7dd3fc`}}),(0,v.jsx)(`span`,{className:`font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400`,children:`Hover to illuminate · Click for sonar pulse`})]})]}):(0,v.jsx)(`div`,{className:`relative w-full h-[400px] sm:h-[480px] lg:h-[540px] flex items-center justify-center overflow-hidden`,children:(0,v.jsx)(`img`,{src:n.heroBust,alt:`Sculptural portrait of Karna Vignesh`,className:`h-full w-auto object-contain opacity-90 [mask-image:radial-gradient(ellipse_75%_80%_at_50%_46%,black_55%,transparent_100%)]`})})}export{E as default};