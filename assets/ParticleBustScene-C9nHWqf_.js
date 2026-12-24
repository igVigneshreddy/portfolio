import{c as e,d as t,n,s as r}from"./index-B8ENoOEk.js";import{_ as i,a,i as o,n as s,o as c,p as l,r as u,s as d,t as f}from"./webgl-Clf-puQR.js";var p=t(e(),1),m=r(),h=`
  attribute float aSize;
  attribute float aLum;
  attribute float aExcite;
  attribute float aDrift;

  uniform float uPixelRatio;

  varying float vLum;
  varying float vExcite;
  varying float vDrift;
  varying float vDepth;

  void main() {
    vLum = aLum;
    vExcite = aExcite;
    vDrift = aDrift;

    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vDepth = clamp((-mvPosition.z - 2.6) / 4.2, 0.0, 1.0);

    float exciteBoost = 1.0 + aExcite * 0.42;
    gl_PointSize = aSize * exciteBoost * uPixelRatio * (3.9 / max(-mvPosition.z, 0.5));
    gl_Position = projectionMatrix * mvPosition;
  }
`,g=`
  precision highp float;

  varying float vLum;
  varying float vExcite;
  varying float vDrift;
  varying float vDepth;

  void main() {
    vec2 centered = gl_PointCoord - vec2(0.5);
    float dist = length(centered);
    if (dist > 0.5) discard;

    // Crisp matte mineral grain falloff (avoids glowing neon blobs)
    float grain = smoothstep(0.5, 0.14, dist);

    // Matte obsidian-stone to warm silver rim palette (balanced shadow separation)
    vec3 deepObsidian = vec3(0.25, 0.26, 0.30);
    vec3 sculptedSilver = vec3(0.80, 0.82, 0.86);
    vec3 warmRimHighlight = vec3(0.96, 0.95, 0.93);

    vec3 baseColor = mix(deepObsidian, sculptedSilver, smoothstep(0.06, 0.70, vLum));
    baseColor = mix(baseColor, warmRimHighlight, smoothstep(0.70, 1.0, vLum) * 0.78);

    // Excited particles shift temporarily to pale cyan / warm silver
    vec3 exciteColor = mix(vec3(0.68, 0.89, 0.99), vec3(0.97, 0.91, 0.80), vDrift);
    vec3 finalColor = mix(baseColor, exciteColor, clamp(vExcite * 0.9, 0.0, 1.0));

    float baseAlpha = mix(0.56, 0.98, vLum);
    baseAlpha *= mix(1.0, 0.58, vDrift * 0.7);
    baseAlpha *= mix(1.0, 0.72, vDepth);

    gl_FragColor = vec4(finalColor, grain * baseAlpha);
  }
`;function _(e,t){let n=t?148:205,r=e.naturalHeight/Math.max(e.naturalWidth,1),i=Math.round(n*r),a=document.createElement(`canvas`);a.width=n,a.height=i;let o=a.getContext(`2d`,{willReadFrequently:!0});o.drawImage(e,0,0,n,i);let{data:s}=o.getImageData(0,0,n,i).data?{data:o.getImageData(0,0,n,i).data}:{data:new Uint8ClampedArray},c=e=>{let t=Math.sin(e*12.9898+78.233)*43758.5453;return t-Math.floor(t)},l=[],u=4.15,d=u/r;for(let e=0;e<i;e++){let t=e/i;for(let r=0;r<n;r++){let a=r/n,o=(e*n+r)*4,f=(s[o]*.299+s[o+1]*.587+s[o+2]*.114)/255;if(f<.055)continue;let p=f>.22?.92:.35+f*2.1;if(c(r*131+e*977)>p)continue;let m=(c(r*17+e*53)-.5)*(d/n)*1.15,h=(c(r*41+e*89)-.5)*(u/i)*1.15,g=(a-.5)*d+m,_=(.5-t)*u+h,v=Math.max(0,1-((a-.5)*2.15)**2),y=Math.max(0,1-((t-.48)*1.7)**2),b=f*.78+v*y*.48-.42+(c(r*73+e*29)-.5)*.08,x=a>.62&&f<.48?.45+c(r*19+e*37)*.55:c(r*11+e*23)*.18;if(l.push({x:g,y:_,z:b,lum:Math.min(1,f**.88*1.12),size:1.55+f*1.65+c(r*5+e*7)*.85,drift:x,seed:c(r*97+e*61)*Math.PI*2}),a>.66&&t>.18&&t<.84&&f>.12&&c(r*211+e*43)>.78){let t=.08+c(r*31+e*101)*.42;l.push({x:g+t,y:_+(c(r*13+e*71)-.5)*.18,z:b-t*.35,lum:f*.72,size:1.15+c(r*23+e*67)*1.1,drift:.95,seed:c(r*59+e*83)*Math.PI*2})}}}let f=l.length,p=new Float32Array(f*3),m=new Float32Array(f*3),h=new Float32Array(f*3),g=new Float32Array(f),_=new Float32Array(f),v=new Float32Array(f),y=new Float32Array(f),b=new Float32Array(f);for(let e=0;e<f;e++){let t=l[e],n=e*3;p[n]=t.x+Math.cos(t.seed)*.45,p[n+1]=t.y+Math.sin(t.seed)*.35,p[n+2]=t.z-.35,m[n]=t.x,m[n+1]=t.y,m[n+2]=t.z,g[e]=t.size,_[e]=t.lum,v[e]=0,y[e]=t.drift,b[e]=t.seed}return{count:f,positions:p,homes:m,velocities:h,sizes:g,lums:_,excites:v,drifts:y,seeds:b}}function v({data:e,pointerWorldRef:t,pointerActiveRef:n,globalMouseRef:r,reducedMotion:s}){let u=(0,p.useRef)(null),f=(0,p.useRef)(null),_=(0,p.useRef)(new i(0,0,0)),v=(0,p.useRef)(new i(0,0,0)),y=(0,p.useRef)(null),{gl:b}=a(),x=(0,p.useMemo)(()=>{let t=new d;return t.setAttribute(`position`,new c(new Float32Array(e.positions),3)),t.setAttribute(`aSize`,new c(e.sizes,1)),t.setAttribute(`aLum`,new c(e.lums,1)),t.setAttribute(`aExcite`,new c(new Float32Array(e.excites),1)),t.setAttribute(`aDrift`,new c(e.drifts,1)),t},[e]);(0,p.useEffect)(()=>{y.current={velocities:new Float32Array(e.count*3)}},[e]);let S=(0,p.useMemo)(()=>({uPixelRatio:{value:Math.min(b.getPixelRatio(),2)}}),[b]);return(0,p.useEffect)(()=>()=>{x.dispose()},[x]),o((i,a)=>{let o=Math.min(a,.045),c=i.clock.elapsedTime;if(u.current){let e=r.current.x*.24-.06,t=-r.current.y*.14+.02;u.current.rotation.y=l.lerp(u.current.rotation.y,e,o*3.2),u.current.rotation.x=l.lerp(u.current.rotation.x,t,o*3.2)}let d=y.current;if(!d)return;let f=x.getAttribute(`position`),p=x.getAttribute(`aExcite`),m=f.array,h=e.homes,g=d.velocities,b=p.array,S=e.drifts,C=e.seeds,w=e.count,T=n.current&&!s,E=t.current.x,D=t.current.y;T?(v.current.x=l.lerp(v.current.x,E-_.current.x,.45),v.current.y=l.lerp(v.current.y,D-_.current.y,.45),_.current.set(E,D,0)):v.current.multiplyScalar(.85);let O=v.current.x,k=v.current.y,A=Math.min(.45,Math.hypot(O,k)),j=.78+A*1.4,M=j*j,N=s?10:5.4,P=.86**(o*60),F=+!s;for(let e=0;e<w;e++){let t=e*3,n=C[e],r=S[e],i=F*(Math.sin(c*.75+n)*.016+r*(.045+Math.sin(c*.55+n*1.7)*.032)),a=F*(Math.cos(c*.68+n*1.3)*.015+r*Math.cos(c*.48+n)*.025),s=F*Math.sin(c*.62+n*.9)*(.018+r*.03),l=h[t]+i,u=h[t+1]+a,d=h[t+2]+s,f=m[t],p=m[t+1],_=m[t+2],v=g[t],y=g[t+1],x=g[t+2];v+=(l-f)*N*o,y+=(u-p)*N*o,x+=(d-_)*N*o;let w=b[e]*.94**(o*60);if(T){let e=f-E,t=p-D,r=e*e+t*t;if(r<M&&r>1e-5){let i=Math.sqrt(r),a=1-i/j,s=a*a,l=e/i,u=t/i,d=-u,f=l,p=(2.15+A*7.5)*s*o;v+=(l*.72+d*.45)*p+O*s*1.9,y+=(u*.72+f*.45)*p+k*s*1.9,x+=(Math.sin(n+c*3)*.8+.4)*p,w=Math.min(1,w+s*.65)}}v*=P,y*=P,x*=P,m[t]=f+v,m[t+1]=p+y,m[t+2]=_+x,g[t]=v,g[t+1]=y,g[t+2]=x,b[e]=w}f.needsUpdate=!0,p.needsUpdate=!0}),(0,m.jsx)(`group`,{ref:u,children:(0,m.jsx)(`points`,{ref:f,geometry:x,frustumCulled:!1,children:(0,m.jsx)(`shaderMaterial`,{vertexShader:h,fragmentShader:g,uniforms:S,transparent:!0,depthWrite:!1,blending:1})})})}function y({reducedMotion:e}){let t=(0,p.useRef)(null),n=(0,p.useMemo)(()=>{let e=new Float32Array(270),t=e=>{let t=Math.sin(e*19.19+41.3)*43758.5453;return t-Math.floor(t)};for(let n=0;n<90;n++)e[n*3]=(t(n*3+1)-.5)*6.5,e[n*3+1]=(t(n*3+2)-.5)*5.2,e[n*3+2]=(t(n*3+3)-.5)*3-.5;let n=new d;return n.setAttribute(`position`,new c(e,3)),n},[]);return(0,p.useEffect)(()=>()=>n.dispose(),[n]),o((n,r)=>{!t.current||e||(t.current.rotation.y+=r*.025)}),(0,m.jsx)(`points`,{ref:t,geometry:n,children:(0,m.jsx)(`pointsMaterial`,{size:.026,color:`#d4d4d8`,transparent:!0,opacity:.28,depthWrite:!1,sizeAttenuation:!0})})}function b({pointerWorldRef:e,pointerActiveRef:t}){return(0,m.jsxs)(`mesh`,{position:[0,0,.25],onPointerMove:n=>{e.current.copy(n.point),t.current=!0},onPointerOver:n=>{e.current.copy(n.point),t.current=!0},onPointerOut:()=>{t.current=!1},children:[(0,m.jsx)(`planeGeometry`,{args:[7,7]}),(0,m.jsx)(`meshBasicMaterial`,{transparent:!0,opacity:0,depthWrite:!1})]})}function x(){let[e]=(0,p.useState)(()=>f()),[t]=(0,p.useState)(()=>s()),[r,a]=(0,p.useState)(null),[o,c]=(0,p.useState)(!0),[l,d]=(0,p.useState)(!0),h=(0,p.useRef)(null),g=(0,p.useRef)(new i(0,0,0)),x=(0,p.useRef)(!1),S=(0,p.useRef)({x:0,y:0});return(0,p.useEffect)(()=>{if(!e)return;let t=!0,r=new Image;return r.crossOrigin=`anonymous`,r.onload=()=>{t&&a(_(r,window.innerWidth<768))},r.src=n.heroBust,()=>{t=!1}},[e]),(0,p.useEffect)(()=>{let e=()=>d(!document.hidden),t=e=>{S.current.x=e.clientX/window.innerWidth*2-1,S.current.y=e.clientY/window.innerHeight*2-1},n=h.current,r;return n&&(r=new IntersectionObserver(([e])=>c(e.isIntersecting),{rootMargin:`150px`}),r.observe(n)),document.addEventListener(`visibilitychange`,e),window.addEventListener(`mousemove`,t,{passive:!0}),()=>{r?.disconnect(),document.removeEventListener(`visibilitychange`,e),window.removeEventListener(`mousemove`,t)}},[]),e?(0,m.jsxs)(`div`,{ref:h,className:`relative w-full h-[400px] sm:h-[480px] lg:h-[560px] select-none cursor-crosshair`,"aria-label":`Interactive 3D GPU particle bust of Karna Vignesh — move cursor to disperse particles`,children:[(0,m.jsx)(`div`,{"aria-hidden":`true`,className:`pointer-events-none absolute -top-10 -right-8 w-80 h-80 rounded-full bg-[radial-gradient(circle,rgba(226,232,240,0.11)_0%,rgba(56,189,248,0.04)_42%,transparent_72%)] blur-2xl`}),!r&&(0,m.jsx)(`div`,{className:`absolute inset-0 flex items-center justify-center`,children:(0,m.jsx)(`div`,{className:`w-8 h-8 rounded-full border border-white/15 border-t-zinc-200 animate-spin`})}),r&&(0,m.jsxs)(u,{camera:{position:[0,.05,4.95],fov:42},dpr:[1,1.75],frameloop:l&&o?`always`:`demand`,gl:{antialias:!0,alpha:!0,powerPreference:`high-performance`},onCreated:({gl:e})=>{e.setClearColor(0,0)},children:[(0,m.jsx)(v,{data:r,pointerWorldRef:g,pointerActiveRef:x,globalMouseRef:S,reducedMotion:t}),(0,m.jsx)(y,{reducedMotion:t}),(0,m.jsx)(b,{pointerWorldRef:g,pointerActiveRef:x})]}),(0,m.jsx)(`div`,{"aria-hidden":`true`,className:`pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_68%_72%_at_50%_48%,transparent_48%,#09090b_100%)]`}),(0,m.jsxs)(`div`,{className:`pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#09090b]/80 border border-white/[0.08] backdrop-blur-md whitespace-nowrap`,children:[(0,m.jsx)(`span`,{className:`w-1.5 h-1.5 rounded-full bg-sky-300/90 animate-pulse shrink-0`}),(0,m.jsx)(`span`,{className:`font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400`,children:`Move cursor to disturb particles`})]})]}):(0,m.jsx)(`div`,{className:`relative w-full h-[400px] sm:h-[480px] lg:h-[540px] flex items-center justify-center overflow-hidden`,children:(0,m.jsx)(`img`,{src:n.heroBust,alt:`Sculptural portrait of Karna Vignesh`,className:`h-full w-auto object-contain opacity-90 [mask-image:radial-gradient(ellipse_75%_80%_at_50%_46%,black_55%,transparent_100%)]`})})}export{x as default};