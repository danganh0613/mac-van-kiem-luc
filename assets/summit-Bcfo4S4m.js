import{J as Ye,C as W,D as nt,u as j0,s as K0,a3 as st,E as ys,S as Ze,a4 as Ms,a5 as bs,a6 as zs,a7 as Io,a8 as ks,L as O0,a9 as _n,aa as Tn,ab as zo,ac as it,ad as Ps,M as Ve,ae as V,af as V0,ag as Xe,ah as at,ai as y0,aj as ie,ak as Co,al as uo,am as Oe,an as Bo,ao as Jo,ap as tn,aq as c0,ar as Ao,V as s0,as as Ss,at as Bt,m as d0,A as Ae,au as Ds,av as Ns,aw as Is,_ as gt,a2 as St,ax as Bs,ay as _s,a0 as je,$ as fe,az as Ts,aA as Ls,aB as Es,aC as Hs,B as lt,w as Re,a1 as Ln,aD as _o,aE as To,l as $t,q as ot,X as xt,aF as Xs,aG as En,c as Z,f as G0,aH as Os,T as g0,aI as Rs,aJ as qs,aK as Gs,aL as wt,aM as Fs,W as qe,aN as $s,R as Ke,aO as Us,aP as Ws,aQ as Ys,k as Lo,aR as Zs,aS as Vs,Z as Eo,aT as js,aU as Ks,aV as Qs,aW as le,aX as Hn,n as Lt,aY as Xn,aZ as Cs,a_ as Js,a$ as ta,b0 as ea,b1 as oa,Y as On,h as dt,a as na,g as sa,e as aa,i as ca,j as fo,U as ra,p as ia,N as en,y as po,z as la}from"./start-DqIb8qPB.js";import{e as L0,A as Rn,c as ua,w as Aa}from"./props_paper-B-wkDsHA.js";import{g as fa,b as pa,s as on,l as ma}from"./props_lantern-D7dl-dX5.js";import{spearGeo as da,standardGeo as va,thornGeo as ha}from"./props_pass-D8mvVQ78.js";import"./index-DujvT-qv.js";/*! Mặc Vân Kiếm Lục. © 2026 tác giả Mặc Vân Kiếm Lục, giữ mọi quyền. Bản chính thức: https://macvankiemluc.pages.dev/ . Phần của bên thứ ba: xem LICENSE.txt */function xa(t){const e=t.track(ga());return t.track(new Ye({map:e,transparent:!0,depthWrite:!1,side:nt,color:new W(1.25,1.2,1.1)}))}function wa(t,e,a){const n=new j0(e,a,22,1),o=n.getAttribute("position"),c=n.getAttribute("uv");for(let s=0;s<o.count;s++){const u=o.getX(s)/e,i=Math.pow(Math.abs(u)*2,3);o.setXYZ(s,o.getX(s)*(1-i*.06),o.getY(s)*(1-i*.35)+i*(u>0?.55:-.4)+Math.sin(u*5+t)*.07,Math.sin(u*7+t*1.7)*.22-i*.7),c.setXY(s,c.getX(s),1-(t+1-c.getY(s))/8)}return n.computeVertexNormals(),n}function ga(){const[t,e]=[1024,1024],a=document.createElement("canvas");a.width=t,a.height=e;const n=a.getContext("2d"),o=K0(4471),c=e/8;st.forEach((u,i)=>{const r=i*c,l=n.createLinearGradient(0,r,0,r+c);l.addColorStop(0,"#fff0b8"),l.addColorStop(.45,"#f6c858"),l.addColorStop(1,"#d89a30"),n.fillStyle=l,n.fillRect(0,r+8,t,c-16),n.fillStyle="rgba(120, 66, 14, 0.55)",n.fillRect(0,r+15,t,2),n.fillRect(0,r+c-17,t,2),n.globalCompositeOperation="destination-out";for(let A=0;A<60;A++){const p=20+o()*150,[f,d]=[r+o()*c,1+o()*5];n.fillStyle="#000",A%2?n.fillRect(0,f,p,d):n.fillRect(t-p,f,p,d)}n.globalCompositeOperation="source-over",n.font='700 84px "Playfair Display", "Be Vietnam Pro", serif',n.textAlign="center",n.textBaseline="middle",n.fillStyle="#2a1206",n.fillText(u.says,t/2,r+c/2+2,t*.62)});const s=new ys(a);return s.colorSpace=Ze,s.anisotropy=4,s}const mt=289;let tt=null;const Pe=t=>t-Math.floor(t);function Qe(){if(tt)return tt;const t=new Uint8Array(mt*mt*2);for(let e=0;e<mt;e++)for(let a=0;a<mt;a++){const n=(e*mt+a)*2;t[n]=Math.round(Pe(Math.sin(a*12.9898+e*78.233)*43758.5453)*255);const[o,c]=[Pe(a*.1031),Pe(e*.1031)],s=o*(c+33.33)+c*(o+33.33)+o*(o+33.33);t[n+1]=Math.round(Pe((o+s+c+s)*(o+s))*255)}return tt=new Ms(t,mt,mt,bs,zs),tt.wrapS=tt.wrapT=Io,tt.minFilter=tt.magFilter=ks,tt.generateMipmaps=!1,tt.unpackAlignment=1,tt.name="summit-noise",tt.needsUpdate=!0,tt}const qn=(t,e)=>`
float ${t}(vec2 p) {
vec2 i = floor(p), f = p - i;
f = f * f * (3.0 - 2.0 * f);
return textureLod(tNoise, (i + f + 0.5) / ${mt}.0, 0.0).${e};
}`,mo=23.6,Mt=20.75,nn=.015,ya="3b605e67676666665c60646a686c385b6d6c6c6e6e6864616163686e6f6e6d6d2d5f6d696c6d6d6e68656263656d6c6d4e6c6b6e6c6c696369666b6864636567696c6d6e68666d6d6c6a576d6a696c6d6e6e69636362646e716f6d6c6c6d651035707070635e6970706d686c6e6b65626c6b65596566686a6b6969665c5f5f60565d5f6465655e5c65666540186565646767615d5c5c606a6a6b62616a6c6b551a4f6a6968686a69636160626668666664473464686a666160606365605f605a555c646565676664645f60666659676666645f5d5d5e636b6b6b646a6a6969103a6d6c6c655f646b6b68696b6a6562616165536665616166676260605f636463",I0=256,yt=8;function Rt(t,e=!1){if(!O0)return _n(`summit/${t}.webp`,!0);const a=new Tn().load(`./assets/summit/${t}${e?zo:""}.webp`);return a.wrapS=a.wrapT=Io,a.colorSpace=Ze,a.anisotropy=4,a}const Ho=`
uniform sampler2D tNoise;
${qn("cN","g")}
float cF(vec2 p) { return cN(p) * 0.62 + cN(p * 2.7 + 9.1) * 0.${O0?"38":"26 + cN(p * 7.3 + 3.7) * 0.12"}; }
`,qt=6,Ma=()=>({uPage:{value:new it},uTear:{value:Array.from({length:qt},()=>new it)},uSun:{value:new it}});function ba(t,e){const a=t.track(Rt("san-muc",!0)),n=t.track(Rt("san-mau")),o=t.kit.get("climb-rock-map")??a,c=t.track(O0?new Ps({map:a,side:nt}):new Ve({map:a,roughness:.95,metalness:0,side:nt}));c.onBeforeCompile=u=>{Object.assign(u.uniforms,e,{tMau:{value:n},tRock:{value:o},tNoise:{value:Qe()}}),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aSide;
uniform vec4 uTear[${qt}];
varying vec4 vP;
varying float vKind;
varying float vSide;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP = vec4(position.x - ${V.x.toFixed(1)}, position.z - (${V.z.toFixed(1)}), aSide.y, position.y);
vKind = aSide.x;
vSide = aSide.y;
if (aSide.z > 0.5) {
float a = atan(vP.x, -vP.y);
for (int i = 0; i < ${qt}; i++) {
vec4 t = uTear[i];
float d = abs(mod(a - t.x + 3.14159265, 6.2831853) - 3.14159265);
transformed.y += t.w * smoothstep(t.y, t.y * 0.5, d) * t.z * max(0.0, length(vP.xy) - ${Mt}) * 0.25;
}
}`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tMau;
uniform sampler2D tRock;
varying float vSide;
uniform vec4 uPage;
uniform vec4 uSun;
uniform vec4 uTear[${qt}];
varying vec4 vP;
varying float vKind;
float cWet = 0.0;
${Ho}`).replace("#include <normal_fragment_begin>",`vec3 cFace = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition)));
#include <normal_fragment_begin>
if (vKind > 1.5) normal = cFace; // broken rock, not a polished one`).replace("#include <map_fragment>",za).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.34, cWet);`)};const s=new V0(t.track(ka()),c);return s.name="court-page",s.renderOrder=-1,s.receiveShadow=!0,s.castShadow=!1,t.group.add(s),s}const za=`
{
float r = length(vP.xy);
float a = atan(vP.x, -vP.y);
float n = cF(vP.xy * 0.42);
float f = cF(vP.xy * 2.3 + 7.0);
vec4 drawn = texture2D(map, vMapUv);
vec3 ink = drawn.a > 0.0 ? drawn.rgb : vec3(0.86, 0.765, 0.59);
if (r > 20.3 && vKind < 1.5) {
for (int i = 0; i < ${qt}; i++) {
vec4 t = uTear[i];
if (t.w < 0.5) continue;
float d = abs(mod(a - t.x + 3.14159265, 6.2831853) - 3.14159265);
if (r > mix(28.0, 20.9, t.z * smoothstep(t.y, t.y * 0.5, d)) + (f - 0.5) * 1.1 + (n - 0.5) * 0.8) discard;
}
}
vec3 col;
if (vKind < 0.5) {
vec3 paper = mix(vec3(0.79, 0.735, 0.60), vec3(0.585, 0.53, 0.40), smoothstep(13.0, 22.0, r + (n - 0.5) * 7.0));
paper *= 0.9 + 0.2 * f;
vec3 blank = mix(vec3(0.83, 0.84, 0.80), vec3(0.63, 0.59, 0.505), smoothstep(14.0, 22.0, r + (n - 0.5) * 6.0)) * (0.92 + 0.16 * f);
vec3 d = clamp(ink / vec3(0.86, 0.765, 0.59), 0.0, 1.1);
d = pow(max(d, vec3(0.0)), vec3(1.0 + 0.9 * smoothstep(2.0, 17.0, -vP.y)));
float gone = smoothstep(0.0, 0.34, uPage.y * 1.5 - n * 0.7 - 0.45 * (r / 22.0) * (1.0 - uPage.y));
col = mix(paper, blank, gone) * mix(vec3(1.0), d, mix(mix(0.99, 0.8, smoothstep(0.08, 0.5, d.g)), 0.05, gone));
float no = 0.5 + 0.5 * cos(a);
float lim = 25.2 - uPage.x * (2.2 + 5.2 * no * no) + (n - 0.5) * 8.0 * min(1.0, uPage.x * 2.0);
float rr = r + (f - 0.5) * 1.3;
float wash = smoothstep(lim - 3.4, lim, rr) * step(0.002, uPage.x);
float pool = smoothstep(lim - 0.12, lim + 0.14, rr) * step(0.002, uPage.x);
col *= 1.0 - 0.42 * wash * wash;
col = mix(col, vec3(0.017, 0.012, 0.008) * (0.6 + f), pool * 0.97);
cWet = pool * 0.9;
if (uPage.z > 0.001) {
vec4 mau = texture2D(tMau, vMapUv);
vec3 c = mau.a > 0.0 ? mau.rgb : vec3(0.86, 0.765, 0.59);
vec3 soft = drawn.a > 0.0 ? texture2D(map, vMapUv, 1.8).rgb : ink;
c = pow(clamp(c / vec3(0.86, 0.765, 0.59), 0.0, 1.15), vec3(1.85)) * clamp(ink / max(soft, vec3(0.015)), 0.2, 1.5);
c = max(mix(vec3(dot(c, vec3(0.3, 0.55, 0.15))), c, 1.3), 0.0) * vec3(0.80, 0.735, 0.60) * (0.95 + 0.1 * f);
float lane = smoothstep(17.7, 18.0, r) * smoothstep(20.6, 20.3, r);
c = mix(c, vec3(0.74, 0.68, 0.54) * (0.9 + 0.2 * f), lane);
float deep = 1.0 - abs(r - 19.15 + (n - 0.5) * 0.3) / (0.74 + (cN(vec2(a * 5.0 + 30.0, 3.0)) - 0.5) * 0.4);
float px = fwidth(r);
float hair = mix(0.45, cN(vec2(a * 7.0 + 50.0, r * 7.0)), clamp(2.0 - 10.0 * px, 0.0, 1.0)) * 0.6 + mix(0.45, cN(vec2(a * 17.0 + 11.0, r * 19.0)), clamp(1.6 - 26.0 * px, 0.0, 1.0)) * 0.4;
float dry = 0.75 + 1.25 * smoothstep(0.25, 0.7, cN(vec2(a * 2.3 + 9.0, 1.0)));
c = mix(c, vec3(0.0085, 0.0085, 0.009) * (0.6 + f), smoothstep(-0.02, 0.14, deep - max(0.0, hair - 0.3) * dry) * 0.985);
vec2 sd = vP.xy / (r + 0.001);
float st = cN(sd * 5.0 + 30.0 + r * 0.06) * 0.6 + cN(sd * 26.0 + 70.0 + r * 0.10) * 0.4;
float e = uPage.z * 36.0 - r - (st - 0.5) * 9.0 - (n - 0.5) * 7.0 - (f - 0.5) * 1.8;
float on = smoothstep(-0.05, 0.3, e);
float wet = smoothstep(2.6, 0.1, e) * on * uPage.w;
float lip = smoothstep(0.5, 0.0, abs(e - 0.1)) * uPage.w;
col = mix(col * (1.0 - 0.25 * uPage.w * smoothstep(-1.8, 0.0, e) * smoothstep(7.0, 12.0, r)), c * (1.0 - 0.3 * wet * smoothstep(7.0, 12.0, r)), on) * (1.0 - 0.45 * lip * smoothstep(7.0, 12.0, r));
cWet = mix(cWet, wet * 0.8, on);
}
if (uSun.w > 0.001) {
vec2 q = vP.xy - uSun.xy;
float qr = length(q) + 0.001;
float turn = qr * 0.10;
vec2 qd = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * q / qr;
float ray = cN(qd * 4.5 + 20.0 + (cN(q * 0.6) - 0.5) * 0.7) * 0.65 + cN(qd * 13.0 + 60.0) * 0.35;
float reach = uSun.z * 7.0 * (0.18 + 1.05 * ray * ray);
float hair = cN(qd * 34.0 + 90.0 + qr * 0.10) * 0.65 + cN(qd * 80.0 + 40.0 + qr * 0.2) * 0.35;
float x = qr / max(reach, 0.01);
float pool = smoothstep(0.0, 0.10, 1.0 - x - max(0.0, hair - 0.22) * 1.5 * smoothstep(0.18, 0.8, x));
pool *= 1.0 - smoothstep(0.35, 0.95, x) * smoothstep(0.40, 0.56, cN(qd * 21.0 + 7.0 + vec2(qr * 0.9, -qr * 0.7)));
pool *= smoothstep(0.0, 0.12, uSun.w * 1.15 - mix(hair, f, 0.4) * smoothstep(1.02, 0.6, uSun.w));
col = mix(col, vec3(0.010, 0.0095, 0.009), pool * 0.97);
cWet = max(cWet, pool * 0.7);
}
if (vP.z < 1.7) {
float ed = vP.z + (f - 0.5) * 0.7;
col *= mix(vec3(0.42, 0.29, 0.18), vec3(1.0), smoothstep(-0.2, 1.25, ed));
col *= 1.0 - 0.75 * smoothstep(0.17, 0.05, vP.z + (cN(vP.xy * 5.0) - 0.5) * 0.22);
}
if (r > 20.0) col *= 1.0 - smoothstep(20.0, 21.5, r) * 0.34 * smoothstep(0.35, 0.85, cN(vec2(a * 60.0, r * 1.1)) * 0.5 + cN(vP.xy * vec2(1.3, 1.3)) * 0.6);
if (!gl_FrontFacing) { col = mix(vec3(0.40, 0.30, 0.185), vec3(0.42, 0.335, 0.235), max(uPage.y, uPage.z * 0.4)) * (0.75 + 0.5 * f); cWet = 0.0; }
} else if (vKind < 1.5) {
float s = cN(vec2(a * 26.0, vP.z * 9.0 + n * 3.0));
float l = smoothstep(0.32, 0.68, s);
col = mix(vec3(0.17, 0.105, 0.055), vec3(0.52, 0.385, 0.235), l) * mix(1.15, 0.35, smoothstep(0.0, 1.0, vP.z));
} else {
a = atan(vP.x, vP.y);
vec2 k = vec2(a * 22.5 * 0.15, vP.w * 0.13);
vec3 side = texture2D(tRock, k + 0.37).rgb * 1.32;
float l = dot(side, vec3(0.3, 0.55, 0.15));
col = mix(vec3(l), side, 0.45) * vec3(1.26, 1.24, 1.20) + 0.03;
col *= mix(0.30, 1.0, smoothstep(-0.5, 0.35, vSide)) * mix(0.5, 1.0, smoothstep(-13.0, -3.0, vP.w));
float low = -vP.w - 0.15 + (cN(vec2(a * 9.0, 2.0)) - 0.5) * 1.5 + (cN(vec2(a * 41.0, 5.0)) - 0.5) * 0.35;
float sheet = low * 2.1;
float torn = smoothstep(4.2, 3.6, sheet + 2.0 * cN(vec2(a * 5.0, 9.0)));
vec3 old = mix(vec3(0.60, 0.52, 0.38), vec3(0.34, 0.27, 0.175), fract(sheet)) * (0.8 + 0.4 * f) * (1.0 - 0.7 * smoothstep(0.86, 1.0, fract(sheet)));
col = mix(col, old, torn * step(0.0, low));
}
diffuseColor.rgb = vKind > 0.5 ? col : diffuseColor.rgb * col;
}
`;function ka(){const t=K0(5813),e=Array.from({length:I0},(v,k)=>880+parseInt(ya.slice(k*2,k*2+2),16)),a=[];for(let v=0;v<I0;v++)e[v]<962&&e[v]<=e[(v+1)%I0]&&e[v]<e[(v+I0-1)%I0]&&(!a.length||v-a[a.length-1]>5)&&a.push(v);for(let v=a.length-1;v>=0;v--){const k=v+1<a.length?a[v+1]:a[0]+I0,S=Math.round((k-a[v])/15),x=Array.from({length:Math.max(0,S-1)},(b,h)=>a[v]+Math.round((h+1)*(k-a[v])/S+(t()-.5)*6));a.splice(v+1,0,...x)}const n=[];a.sort((v,k)=>v%I0-k%I0),a.forEach((v,k)=>a[k]=v%I0),a.sort((v,k)=>v-k),a.forEach((v,k)=>{const S=k+1<a.length?a[k+1]:a[0]+I0,x=(v+S)/2%I0/I0,b=Math.abs(x-.25)<.075,h=Math.min(Math.abs(x-.5),x,1-x)<.07,w=t(),g=b?{up:0,more:0,lean:0}:h?{up:5.2,more:3.4,lean:t()-.5}:w<.42?{up:-.35-t()*.9,more:.1+t()*.7,lean:t()-.5}:{up:.25+t()*(Math.abs(x-.75)<.12?1.1:2.2),more:.2+t()*1.3,lean:t()-.5};for(let P=v;P<S;P++){const O=(P-v+.5)/(S-v),R=Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(0,O+g.lean*O*(1-O)))),.55);n[P%I0]={up:g.up*R,more:g.more*R-(b?0:.95*Math.exp(-((Math.min(O,1-O)*(S-v)/1.1)**2))),lean:0}}});const o=[],c=[],s=[],u=[],i=(v,k,S,x,b,h,w,g)=>(o.push(V.x+S*v,k,V.z+x*v),c.push(.5+S*b/(2*mo),.5-x*b/(2*mo)),s.push(h,w,g),o.length/3-1),r=(v,k)=>{for(let S=0;S<I0;S++){const x=(S+1)%I0;u.push(v[S],v[x],k[S],v[x],k[x],k[S])}},l=v=>[Math.cos(v/I0*Math.PI*2+.006),Math.sin(v/I0*Math.PI*2+.006)],A=i(0,nn,1,0,0,0,20,0),p=Array.from({length:yt},()=>[]),f=[];for(let v=0;v<I0;v++){const[k,S]=l(v),x=n[v]??{up:0,more:0,lean:0},b=Math.max(.05,e[v]/1024*mo-Mt),h=Math.max(.35,b+x.more*(.86+.14*Math.sin(v*2.3)*Math.sin(v*.71))+(t()-.5)*.36);let[w,g,P]=[Mt,nn,0];for(let O=0;O<yt;O++){const R=O/(yt-1);O&&(P=x.up*Math.pow(R-.5/(yt-1),1.4),w+=Math.cos(P)*h/(yt-1),g+=Math.sin(P)*h/(yt-1));const F=.05*Math.sin(v*.9)*R;p[O].push(i(w,g+Math.max(0,F),k,S,Mt+b*R,0,(1-R)*h,O?1:0))}f.push([w,g,Math.min(1,Math.abs(x.up)/1.6)])}for(let v=0;v<I0;v++)u.push(A,p[0][(v+1)%I0],p[0][v]);for(let v=0;v+1<yt;v++)r(p[v],p[v+1]);const d=[[],[]];for(let v=0;v<I0;v++){const[k,S]=l(v),[x,b,h]=f[v],w=.62*(1-h)+.07*h+.12*(1-h)*Math.sin(v*1.7)*Math.sin(v*.37);d[0].push(i(x,b,k,S,Mt,1,0,1)),d[1].push(i(x-.3*(1-h),b-w,k,S,Mt,1,1,1))}r(d[0],d[1]);const z=[[21.1,-.06],[21.9,-.7],[22.5,-2.4],[23.3,-5],[24.3,-8.6],[25,-13]],y=z.map(()=>[]);let[M,N]=[z.map(()=>0),0];for(let v=0;v<I0;v++){const[k,S]=l(v);if(N--<=0){N=2+Math.floor(t()*5);const w=(t()-.45)*1.7;M=z.map((g,P)=>P?w*Math.min(1,.35+P*.25)+(t()-.5)*.8:0)}const x=N===0?-.75:0,b=Math.abs(k),h=S>0?1.7*Xe.smoothstep(b,.17,.3)*(1-Xe.smoothstep(b,.75,.95)):0;z.forEach(([w,g],P)=>{const O=M[P]+(P?x:0),R=w+O+(P>1?h:P*h*.5);y[P].push(i(R,g+(P?Math.sin(v*1.9+P*2.1)*.3:0),k,S,Mt,2,O,0))})}for(let v=0;v+1<z.length;v++)r(y[v],y[v+1]);const D=new at;return D.setAttribute("position",new y0(o,3)),D.setAttribute("uv",new y0(c,2)),D.setAttribute("aSide",new y0(s,3)),D.setIndex(u),D.computeVertexNormals(),D}const Jt=O0?22:46,Pa=9,_t=12;function Sa(t){const e={value:t.track(Rt("court-manh"))},a={value:new ie(0,1)},n=K0(3391);{const p=new j0(1,1,1,6),f=new Co;f.setIndex(p.index),f.setAttribute("position",p.getAttribute("position")),f.setAttribute("uv",p.getAttribute("uv"));const d=new Float32Array(Jt*4);for(let M=0;M<Jt;M++)d.set([n(),n(),n(),M/Jt],M*4);f.setAttribute("aSeed",new uo(d,4)),f.instanceCount=Jt;const z=t.track(new Oe({uniforms:{uMvWind:Bo.uMvWind,uFly:a,tNoise:{value:Qe()}},side:nt,vertexShader:`
uniform vec4 uMvWind;
uniform vec2 uFly;
attribute vec4 aSeed;
varying vec3 vUv;
varying float vL;
vec3 turn(vec3 v, vec3 k, float a) { float c = cos(a), s = sin(a); return v * c + cross(k, v) * s + k * dot(k, v) * (1.0 - c); }
void main() {
float t = uMvWind.w;
float calm = step(aSeed.w, ${(Pa/Jt).toFixed(3)});
float life = fract(t * (0.035 + 0.03 * aSeed.y) * mix(1.0, 0.45, calm * (1.0 - uFly.x)) + aSeed.x);
float on = max(calm * 0.85, smoothstep(aSeed.w, aSeed.w + 0.12, uFly.x * 1.12));
float a = aSeed.z * 6.2831853 + t * (0.05 + 0.07 * aSeed.x) + life * 2.2;
float r = 23.0 + 11.0 * aSeed.y + life * 5.0;
float north = 0.5 + 0.5 * cos(a);
float y = -4.0 + life * mix(5.0, 21.0, north) + sin(t * 0.9 + aSeed.x * 30.0) * 0.5;
vec3 at = vec3(${V.x.toFixed(1)} + sin(a) * r, y, ${V.z.toFixed(1)} - cos(a) * r * 0.86);
float size = (1.5 + 1.5 * aSeed.y) * on * smoothstep(0.0, 0.08, life) * smoothstep(1.0, 0.86, life);
vec3 p = vec3(position.x * 0.72, position.y, 0.0);
float bend = 0.8 + 0.6 * sin(t * 2.0 + aSeed.y * 40.0);
p.z += (p.y * p.y - 0.1) * bend;
vec3 n = vec3(0.0, -2.0 * p.y * bend, 1.0);
vec3 k = normalize(vec3(aSeed.x - 0.5, 0.7, aSeed.z - 0.5));
float spin = t * (0.5 + aSeed.y) + aSeed.x * 20.0;
float tilt = -0.75 + 0.5 * sin(t * 0.7 + aSeed.z * 20.0);
p = turn(turn(p, vec3(1.0, 0.0, 0.0), tilt), k, 0.9 * sin(spin * 0.6));
n = normalize(turn(turn(n, vec3(1.0, 0.0, 0.0), tilt), k, 0.9 * sin(spin * 0.6)));
vL = 0.55 + 0.45 * abs(dot(n, normalize(vec3(-0.55, 0.62, 0.5))));
vUv = vec3(uv, aSeed.x + aSeed.w);
gl_Position = projectionMatrix * viewMatrix * vec4(at + p * size, 1.0);
}`,fragmentShader:`
uniform vec2 uFly;
varying vec3 vUv;
varying float vL;
${Ho}
void main() {
vec2 p = vUv.xy;
vec2 e = min(p, 1.0 - p) * vec2(0.72, 1.0);
float rag = min(e.x, e.y) - 0.035 * cN(p * 9.0 + vUv.z * 31.0) - 0.02 * cN(p * 31.0 + vUv.z * 17.0);
rag = min(rag, (p.x * 0.72 + p.y) - 0.10 - 0.25 * fract(vUv.z * 7.3) + 0.05 * cN(p * 14.0));
if (rag < 0.0) discard;
vec3 c = mix(vec3(0.86, 0.79, 0.65), vec3(0.72, 0.60, 0.43), 0.75 * cN(p * 3.0 + vUv.z * 9.0));
c *= mix(0.55, 1.0, smoothstep(0.0, 0.045, rag));
vec2 col = vec2(p.x * 7.0, p.y * 17.0);
float ink = step(0.45, fract(vUv.z * 5.7)) * smoothstep(0.32, 0.2, abs(fract(col.x) - 0.5)) * smoothstep(0.42, 0.62, cN(vec2(col.x * 3.0, col.y * 1.6) + vUv.z * 40.0)) * step(0.13, min(p.x, 1.0 - p.x)) * step(0.1, min(p.y, 1.0 - p.y));
gl_FragColor = vec4(mix(c, vec3(0.03, 0.026, 0.022), ink * 0.85) * vL * uFly.y, 1.0);
}`})),y=new V0(t.track(f),z);y.name="court-sheets",y.frustumCulled=!1,t.group.add(y)}const o=new Co,c=new j0(2,2).rotateX(-Math.PI/2);o.setIndex(c.index),o.setAttribute("position",c.getAttribute("position")),o.setAttribute("uv",c.getAttribute("uv"));const s=new uo(new Float32Array(_t*4),4),u=new uo(new Float32Array(_t*2).fill(99),2);o.setAttribute("aAt",s),o.setAttribute("aAge",u),o.instanceCount=_t;const i=t.track(new Oe({uniforms:{tAtlas:e},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,vertexShader:`
attribute vec4 aAt;
attribute vec2 aAge;
varying vec2 vUv;
varying float vAge;
void main() {
vAge = aAge.x;
float s = aAt.z * (0.55 + 0.45 * smoothstep(0.0, 0.16, aAge.x)) * step(aAge.x, ${vo.toFixed(1)});
float c = cos(aAt.w), n = sin(aAt.w);
vec2 p = mat2(c, n, -n, c) * position.xz * s;
vUv = vec2((aAge.y + clamp(uv.x, 0.01, 0.99)) * 0.25, 0.25 + clamp(uv.y, 0.01, 0.99) * 0.25);
gl_Position = projectionMatrix * viewMatrix * vec4(aAt.x + p.x, 0.028, aAt.y + p.y, 1.0);
}`,fragmentShader:`
uniform sampler2D tAtlas;
varying vec2 vUv;
varying float vAge;
void main() {
float k = texture2D(tAtlas, vUv).r;
float dry = smoothstep(2.0, 9.0, vAge);
float soft = texture2D(tAtlas, vUv, 3.0).r;
float a = smoothstep(0.25, 0.6, k) * mix(0.988, 0.6 * smoothstep(0.2, 0.9, soft), dry) * (1.0 - smoothstep(9.0, ${vo.toFixed(1)}, vAge));
if (a < 0.01) discard;
gl_FragColor = vec4(mix(vec3(0.010, 0.010, 0.014), vec3(0.07, 0.062, 0.055), dry), a);
}`})),r=new V0(t.track(o),i);r.name="court-splash",r.frustumCulled=!1,r.renderOrder=-5,t.group.add(r);let l=0,A=1;return t.updaters.push(p=>{if(!(A<=0)){A=0;for(let f=0;f<_t;f++){const d=u.getX(f);d>vo||(u.setX(f,d+p),A++)}u.needsUpdate=!0,r.visible=A>0}}),{uFly:a,splash(p,f,d){s.setXYZW(l,p,f,d,n()*6.28),u.setXY(l,0,l%4),s.needsUpdate=!0,l=(l+1)%_t,A=1},wipe(){for(let p=0;p<_t;p++)u.getX(p)<8.5&&u.setX(p,8.5)}}}const vo=14,Da=()=>({uSky:{value:new it},uSeen:{value:1}}),Gn=-125,Na=57,Ia=45.6,Fn=.44,Ba=.34,Se=`
uniform vec4 uMvWind;
uniform vec4 uSky;
uniform float uSeen;
float horizonY() {
float pitch = asin(clamp(viewMatrix[1][2], 0.0, 0.95));
return cameraPosition.y - tan(pitch * 0.62) * 93.0;
}`,sn=`
uniform sampler2D tNen;
uniform sampler2D tDoi;
uniform sampler2D tSang;
${Ho}
float luma(vec3 c) { return dot(c, vec3(0.3, 0.57, 0.13)); }
vec2 fold(vec2 p) { return abs(fract(p * 0.5) * 2.0 - 1.0); }
vec3 cloud(vec2 p) {
vec3 c = texture2D(tNen, vec2(0.25, 0.03) + fold(p) * vec2(0.48, 0.25)).rgb;
float l = luma(c);
c = mix(l * mix(vec3(1.5, 1.0, 0.56), vec3(1.08, 1.0, 0.88), smoothstep(0.05, 0.55, l)), c, 0.1);
return mix(c, vec3(0.54, 0.47, 0.37), 0.42 - 0.14 * uSky.x);
}
vec3 lands(vec2 m) {
vec2 q = vec2(0.5 + m.x / 132.0, 1.0 + m.y / 60.0);
return texture2D(tDoi, vec2(1.0 - abs(1.0 - abs(q.x)), 1.0 - abs(1.0 - abs(q.y)))).rgb;
}
vec3 mood(vec3 c, float up) {
float l = luma(c);
vec3 day = mix(c, vec3(1.0, 0.86, 0.6) * (0.25 + l), 0.12) * 1.22;
vec3 dark = mix(vec3(l), c, 0.75) * (0.28 + 0.5 * l);
vec3 col = mix(day, dark, uSky.x);
float slit = exp(-up * up * 420.0);
vec3 ink = vec3(1.3, 1.0, 0.70) * (0.003 + 0.10 * l * l) + vec3(0.115, 0.104, 0.086) * slit;
return mix(col, ink, uSky.y);
}
vec3 rosy(vec3 c) {
float l = luma(c);
return mix(vec3(1.02, 0.56, 0.46), vec3(1.42, 1.22, 1.06), smoothstep(0.26, 0.72, l));
}
vec3 inkSea(vec2 q, float back, float far) {
float t = uMvWind.w;
vec2 w = q + vec2(cN(q * 0.05 + t * 0.02), cN(q * vec2(0.045, 0.07) + 5.0 - t * 0.03)) * vec2(10.0, 17.0);
float u = w.y * 0.07 + 0.5 * sin(w.x * 0.033 + 1.0) - t * 0.03;
float id = floor(u), p = u - id;
float du = fwidth(u);
float high = smoothstep(0.24, 0.56, cN(vec2(w.x * 0.055 + id * 7.31, id * 3.17 + t * 0.03)));
float wide = max(0.016, 1.3 * du);
float line = smoothstep(wide, 0.0, min(p, 1.0 - p)) * mix(1.0, 0.016 / wide, 0.75);
float hair = cN(vec2(w.x * 0.5 + id * 5.0, p * 26.0 - t * 0.1));
float torn = smoothstep(0.62, 0.80, hair) * smoothstep(0.20, 0.03, p) * smoothstep(0.05, 0.02, du);
vec3 c = vec3(0.0064, 0.0052, 0.0040);
c += vec3(0.125, 0.105, 0.082) * (1.0 - 0.8 * far) * (0.35 + 0.65 * smoothstep(0.35, 0.08, du)) * high * exp(-p * 4.2) * (0.7 + 0.5 * cN(vec2(w.x * 0.22, p * 9.0 + id)));
c += vec3(0.014, 0.012, 0.0095) * smoothstep(0.4, 0.9, cN(vec2(w.x * 0.09, w.y * 0.3))) * (0.4 + 0.6 * back);
return c + vec3(0.78, 0.72, 0.62) * (line * high * smoothstep(0.17, 0.05, du) + 0.16 * torn * high) * (1.0 - 0.9 * far);
}`;function an(t,e,a,n,o){return t.track(new Oe({uniforms:{uMvWind:Bo.uMvWind,tNoise:{value:Qe()},...e,...a},vertexShader:n,fragmentShader:o,transparent:!0,depthWrite:!1,fog:!1,side:nt}))}function _a(t,e){const a={tNen:{value:t.track(Rt("court-nen",!0))},tDoi:{value:t.track(Rt("court-doi"))},tSang:{value:t.track(Rt("court-sang",!0))}},n=new V0(t.track(Ta()),an(t,e,a,`
${Se}
attribute vec3 aCard;
varying vec2 vUv;
varying vec3 vC;
varying vec3 vK;
void main() {
vec3 p = position;
vUv = uv;
vK = aCard;
if (aCard.x < 0.5) { p.y += horizonY(); p.x += cameraPosition.x * 0.3; }
vC = vec3(p.x - ${V.x.toFixed(1)}, p.y - horizonY(), p.z);
gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,`
${Se.replace("float horizonY","float unused")}
${sn}
varying vec2 vUv;
varying vec3 vC;
varying vec3 vK;
void main() {
float t = uMvWind.w;
vec3 col;
float a = uSeen;
if (vK.x < 0.5) {
float up = vUv.y - ${Fn.toFixed(2)};
vec2 p = vUv;
float run = smoothstep(0.17, 0.42, up) + 0.45 * smoothstep(-0.12, -0.34, up);
p.y = abs(p.y);
vec2 dir = vec2(1.0, 0.45 * sin(p.x * 11.0 + p.y * 9.0)) * run * (0.045 + 0.05 * uSky.x);
float k = t * (0.022 + 0.03 * uSky.x);
vec2 q0 = p + dir * (fract(k) - 0.5);
${O0?"vec3 c = texture2D(tNen, vec2(1.0 - abs(1.0 - abs(p.x)), 1.0 - abs(1.0 - p.y))).rgb;":`vec2 q1 = p + dir * (fract(k + 0.5) - 0.5);
vec3 c = mix(texture2D(tNen, vec2(1.0 - abs(1.0 - abs(q0.x)), 1.0 - abs(1.0 - abs(q0.y)))).rgb, texture2D(tNen, vec2(1.0 - abs(1.0 - abs(q1.x)), 1.0 - abs(1.0 - abs(q1.y)))).rgb, abs(fract(k) * 2.0 - 1.0));`}
vec3 below = cloud(vec2(vC.x / 25.0 + t * 0.006, vC.y / 12.0));
c = mix(c, below, smoothstep(0.07, 0.0, p.y));
col = mood(c, up);
if (uSky.w > 0.001) {
float far = 260.0 / max(1.2, 1.5 - vC.y * 1.6);
col = mix(col, inkSea(vec2(vC.x * far * 0.012, far), 0.4, clamp(far / 90.0, 0.0, 1.0)) + vec3(0.05, 0.048, 0.044) * exp(vC.y * 0.6), smoothstep(0.0, -0.15, vC.y) * smoothstep(0.35, 1.0, uSky.w));
}
if (uSky.z > 0.001) {
float rag = (cF(vec2(vC.x * 0.13, 4.0 + step(vC.y, 1.5) * 9.0)) - 0.52) * 9.0 + (cN(vec2(vC.x * 0.7, vC.y * 0.35)) - 0.5) * 2.2 + (cN(vec2(vC.x * 2.6, vC.y * 1.1)) - 0.5) * 0.9;
float sun = exp(-vC.x * vC.x / 130.0);
float w = uSky.z * uSky.z * 46.0 + uSky.z * 7.0;
float d = w * (1.0 + 0.5 * sun) + min(rag * min(1.0, w * 0.35), w * 0.8 + sun) - abs(vC.y - 1.5);
if (uSky.z > 0.999) d = 9.0;
vec2 q = vec2(0.5 + vC.x / 114.0, ${Ba.toFixed(2)} + vC.y / 33.5);
vec3 s = texture2D(tSang, vec2(1.0 - abs(1.0 - abs(q.x)), clamp(1.0 - abs(1.0 - q.y), 0.01, 0.99))).rgb;
s = max(mix(vec3(luma(s)), s, 1.3), 0.0) * 1.5;
s = mix(s, rosy(below), smoothstep(0.17, 0.02, q.y));
vec2 so = vC.xy - vec2(0.0, 3.6);
float sd = length(so);
float beam = 0.75 + 0.25 * sin(atan(so.y, so.x) * 17.0 + 0.6 * sin(t * 0.1)) * smoothstep(2.0, 9.0, sd);
s += vec3(1.0, 0.72, 0.30) * (0.55 * exp(-sd * 0.20) * beam + 0.30 * exp(-sd * 0.065)) + vec3(1.1, 0.80, 0.34) * smoothstep(1.9, 1.3, sd);
float open = smoothstep(-0.08, 0.16, d);
float busy = 1.0 - smoothstep(0.8, 1.0, uSky.z);
col += vec3(1.0, 0.66, 0.26) * busy * smoothstep(0.0, 0.25, uSky.z) * 0.6 * exp(-length(vC.xy * vec2(1.0, 1.0)) * 0.12) * (0.7 + 0.3 * sin(atan(vC.y - 1.5, vC.x) * 23.0));
col = mix(col, s + vec3(0.5, 0.36, 0.16) * busy * smoothstep(1.4, 0.0, d), open);
}
} else {
vec3 c = cloud(vec2(vC.x / 27.0 + vK.y + t * (0.004 + 0.002 * vK.x) * (1.0 + uSky.x), vUv.y * 0.8 + vK.y));
float l = luma(c);
float top = 0.42 + 0.3 * sin(vC.x * 0.13 + vK.y * 7.0 + t * 0.03) * sin(vC.x * 0.057 + vK.y * 3.0);
a *= smoothstep(0.0, 0.34, top + (l - 0.35) * 0.9 - vUv.y) * smoothstep(0.0, 0.65, vUv.y) * smoothstep(1.0, 0.82, abs(vC.x) / 74.0);
a *= 1.0 - smoothstep(0.0, 0.8, uSky.w);
col = mix(mood(c, -0.2) * mix(1.06, 0.8, uSky.y), rosy(c), smoothstep(0.08, 0.45, uSky.z));
}
gl_FragColor = vec4(col, a);
}`));n.name="court-sky",n.renderOrder=-1.9;const o=new V0(t.track(La()),an(t,e,a,`
${Se}
attribute vec3 aSea;
varying vec3 vW;
varying vec2 vS;
varying float vH;
varying float vInk;
${cn}
void main() {
vec3 p = position;
vInk = clamp((uSky.w * 1.35 - aSea.y) / 0.35, 0.0, 1.0);
if (uSky.z > 0.0005) vInk = uSky.w;
vInk *= vInk * (3.0 - 2.0 * vInk);
float ink = -1.35 - 0.02 * aSea.x - aSea.y * aSea.y * 17.0 + wave(p.xz, uMvWind.w).z * 0.62 * smoothstep(0.0, 5.0, aSea.x);
p.y = mix(aSea.z, ink, vInk);
vW = p;
vS = aSea.xy;
vH = horizonY();
gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,`
${Se.replace("float horizonY","float unused")}
${sn}
varying vec3 vW;
varying vec2 vS;
varying float vH;
varying float vInk;
${cn}
void main() {
float t = uMvWind.w;
vec2 q = vW.xz;
vec3 w = wave(q, t);
vec2 d = vec2(t * 0.011, t * 0.004);
vec3 c0 = cloud(q / vec2(24.0, 9.0) + d + w.xy * 0.05);
vec3 c1 = cloud(q / vec2(43.0, 17.0) - d * 0.6 + 0.37);
float mixer = 0.5 + 0.5 * sin(q.x * 0.11 + 1.7 * sin(q.y * 0.07) + t * 0.02);
vec3 c = mix(c0, c1, 0.2 + 0.6 * mixer);
float l = luma(c);
vec3 col = mood(c, -0.25);
if (uSky.z > 0.001) {
float k = (${Gn.toFixed(1)} - cameraPosition.z) / min(-4.0, vW.z - cameraPosition.z);
vec3 at = cameraPosition + (vW - cameraPosition) * k;
float clear = smoothstep(0.02, 0.42, uSky.z + (l - 0.3) * 0.3 * (1.0 - uSky.z));
float open = smoothstep(0.52, 0.80, 0.62 * mixer + 0.55 * (1.0 - l) + vS.x * 0.012);
vec3 lit = mix(rosy(c), lands(vec2(at.x - ${V.x.toFixed(1)}, at.y - vH)) * 1.1, open * 0.85);
col = mix(col, lit, clear);
}
if (vInk > 0.001) {
float back = smoothstep(-0.9, 1.1, w.z);
vec3 ink = inkSea(q, back, clamp(vS.x / 60.0, 0.0, 1.0));
float lick = cN(q * 0.55 + t * 0.12) - 0.5;
float slope = fwidth(lick);
ink += vec3(0.16, 0.152, 0.14) * smoothstep(1.3, 0.2, abs(vS.x - 1.6 - w.z * 0.9)) * smoothstep(0.045, 0.0, abs(lick)) * smoothstep(0.10, 0.24, slope / max(fwidth(q.x) + fwidth(q.y), 0.0001)) * smoothstep(0.3, 0.6, cN(q * 0.3 + 8.0));
float turned = smoothstep(0.25, 0.6, vInk + (1.0 - l) * 0.35 - 0.2);
col = mix(col, ink, turned);
}
float a = uSeen * (1.0 - smoothstep(0.62, 1.0, vS.y)) * mix(smoothstep(-25.0, -36.0, vW.z), smoothstep(-16.0, -26.0, vW.z), uSky.w);
gl_FragColor = vec4(col, a);
}`));o.name="court-sea",o.renderOrder=-1.8;for(const c of[n,o])c.frustumCulled=!1,t.group.add(c);return[n,o]}const cn=`
vec3 wave(vec2 p, float t) {
vec3 s = vec3(0.0);
vec4 a;
a = vec4(0.21, 0.13, 0.50, 0.55); s += vec3(a.xy * cos(dot(p, a.xy) + t * a.z), sin(dot(p, a.xy) + t * a.z)) * a.w;
a = vec4(-0.17, 0.31, 0.62, 0.42); s += vec3(a.xy * cos(dot(p, a.xy) + t * a.z), sin(dot(p, a.xy) + t * a.z)) * a.w;
a = vec4(0.52, 0.27, 0.95, 0.22); s += vec3(a.xy * cos(dot(p, a.xy) + t * a.z), sin(dot(p, a.xy) + t * a.z)) * a.w;
a = vec4(-0.63, 0.71, 1.2, 0.13); s += vec3(a.xy * cos(dot(p, a.xy) + t * a.z), sin(dot(p, a.xy) + t * a.z)) * a.w;
return s;
}`;function Ta(){const t=[],e=[],a=[],n=[],o=(s,u,i,r,l,A)=>{const p=t.length/3;for(let f=0;f<=u;f++)for(let d=0;d<=s;d++){const[z,y]=[d/s,f/u];t.push(...i(z,y)),e.push(r(z),l?y:y*1.8-.5),a.push(l,A,0)}for(let f=0;f<u;f++)for(let d=0;d<s;d++){const z=p+f*(s+1)+d;n.push(z,z+1,z+s+1,z+1,z+s+2,z+s+1)}};o(24,2,(s,u)=>{const i=(s*2-1)*Na*1.9;return[V.x+i,(u*1.8-.5-Fn)*Ia,Gn+.0022*i*i]},s=>.5+(s*2-1)*.95,0,0);for(const[s,u,i,r]of[[1,-110,-17.2,6.4],[2,-101,-17.4,7.2],[3,-93.5,-17.6,7.4]])o(16,1,(l,A)=>[V.x+(l*2-1)*74,i+(A-.5)*r,u+9*(l*2-1)**2],l=>l,s,s*.31);const c=new at;return c.setAttribute("position",new y0(t,3)),c.setAttribute("uv",new y0(e,2)),c.setAttribute("aCard",new y0(a,3)),c.setIndex(n),c}function La(){const t=O0?56:88,e=O0?9:14,a=[],n=[],o=[];for(let s=0;s<=e;s++)for(let u=0;u<t;u++){const i=u/t*Math.PI*2,[r,l]=[Math.cos(i),Math.sin(i)],A=1/Math.hypot(r/84,l/(l<0?60:46)),p=Math.pow(s/e,1.35),f=20.5+(A-20.5)*p;a.push(V.x+r*f,0,V.z+l*f),n.push(f-22,p,-6.2-15*Math.pow(p,1.3))}for(let s=0;s<e;s++)for(let u=0;u<t;u++){const[i,r]=[s*t+u,s*t+(u+1)%t];o.push(i,r,i+t,r,r+t,i+t)}const c=new at;return c.setAttribute("position",new y0(a,3)),c.setAttribute("aSea",new y0(n,3)),c.setIndex(o),c}const Et={storm:0,creep:0,sea:0,fly:0,blank:0,black:0,paint:0,clear:0},rn={...Et,paint:1,clear:1},ho={0:Et,1:{...Et,storm:.8,creep:.62,fly:.12},2:{...Et,storm:1,creep:1,sea:1,fly:1,black:.3},3:{...Et,storm:1,creep:.5,sea:1,fly:.75,black:1,blank:1},4:rn,5:rn},Ea={storm:2.6,creep:3.2,sea:2.8,fly:3,blank:2.6,black:2.4,paint:3.4,clear:3.2},Ha={paint:3.6,blank:6.4,clear:2.5,black:6.4,storm:6.4,sea:2.6,fly:4},[Xa,Oa,Ra]=[new W(1.3,1.48,1.5),new W(1.65,2.05,2.4),new W(1.65,1.95,2.1)],qa=Object.keys(Et),Ga=t=>t*t*(3-2*t),ln=[[-.72,.17],[.6,.14],[-1.15,.12],[1.06,.19],[-.33,.1]];function Fa(t,e){const{b:a,game:n}=t,o=Ma(),c=Da(),s=ba(a,o).material.color,u=_a(a,c),i=Sa(a);a.track({dispose:()=>{Jo.value=1,tn.more=0}});const r={...ho[c0.phase]},l={...r};$a(t,e,()=>l.storm);let A=c0.turn,p=c0.phase,f=99,d=0,z=0;const y=(h,w)=>{d>=qt||o.uTear.value[d++].set(h,w,0,1)};let M=null,N=null,D=null;const v=()=>{const h=[],w=(R,F)=>{R instanceof W&&h.push({c:R,base:R.clone(),light:F})},g=R=>R?.material?.uniforms;w(g(Ao.quad)?.uColor?.value,!1),w(g(Ao.quad)?.uShaftColor?.value,!0);const P=g(Ao.quad)?.uOpacity?.value;P instanceof s0&&(D={v:P,base:P.clone()});for(const R of["mist-sheet-0","mist-sheet-1","mist-sheet-2"])w(g(n.scene.getObjectByName(R))?.uColor?.value,!1);w(g(n.scene.getObjectByName("light-shafts"))?.uColor?.value,!0);const O=g(a.group.getObjectByName("cloud-rags"));return w(O?.uColor?.value,!1),w(O?.uColor2?.value,!1),h},k=new W,[S,x,b]=[new W(9275006),new W(1447194),new W(16180932)];a.updaters.push((h,w,g)=>{A!==c0.turn&&(A=c0.turn,p!==c0.phase&&(f=0),(p===0&&c0.phase===5||p===5&&c0.phase===0)&&Object.assign(r,ho[c0.phase]),p=c0.phase,(p===0||p===1)&&i.wipe(),p>=4&&i.wipe(),p===4&&o.uSun.value.set(c0.core.x-V.x,c0.core.z-V.z,0,1)),f+=h;const P=ho[p];for(const q of qa){const u0=P[q];if(p===4&&f<(Ha[q]??0))continue;const A0=p===0?1.7:p===4?q==="creep"?1.6:q==="sea"?2:1:1;r[q]+=Math.max(-1,Math.min(1,(u0-r[q])*1e6))*Math.min(Math.abs(u0-r[q]),h*A0/Ea[q]),l[q]=Ga(r[q])}for(const q of c0.marks.splice(0))q.kind==="splash"?i.splash(q.x,q.z,q.size):y(Math.atan2(q.x-V.x,V.z-q.z),Math.min(.3,q.size/21));if((p===2||p===3)&&d<ln.length&&f>1.2+d*1.1&&y(...ln[d]),p<2&&r.fly<.2&&d){for(const q of o.uTear.value)q.set(0,0,0,0);d=0}for(const q of o.uTear.value)q.w&&(q.z=p>=4?r.paint>.6?Math.max(0,q.z-h/1.6):q.z:Math.min(1,q.z+h/1.3));z=p===4&&f>1.6?Math.min(1,z+h/.9):p>=4?z:0,o.uSun.value.z=1-(1-z)**3,o.uSun.value.w=z>0&&p===4?1-Xe.smoothstep(f,2.9,3.9):0,o.uPage.value.set(l.creep,l.blank,l.paint,p===4&&r.paint<1?1:Math.max(0,o.uPage.value.w-h*.35)),c.uSky.value.set(l.storm,l.black,l.clear,l.sea),s.copy(Xa).lerp(Oa,l.blank).lerp(Ra,l.paint),i.uFly.value.set(l.fly,1.3-.25*l.storm),c.uSeen.value=Xe.smoothstep(-g.z,24,33),Jo.value=1+(s.g*(1+.14*l.blank)-1)*c.uSeen.value,tn.more=.95*c.uSeen.value;for(const q of u)q.visible=c.uSeen.value>.002;const O=n.scene.fog;if(!O?.color)return;const R=Ss;M??={fog:O.color.clone(),mist:[Bt.fogB[0],Bt.fogB[1],Bt.fogB[2]],ambient:R.uMvAmbient.value.clone(),mistC:R.uMvMistColor.value.clone(),density:O.density,low:Bt.fogA[0]};const[F,$,r0]=[l.storm,Math.max(l.black,l.sea*.6),l.clear*c.uSeen.value];k.copy(M.fog).lerp(S,F).lerp(x,$).lerp(b,r0);for(const q of N??=v())q.c.copy(q.base).multiplyScalar(q.light?(1-.35*F)*(1-.75*$):(1-.45*F)*(1-.92*Math.max(l.black,l.sea)));const i0=Math.max(r0,.8*c.uSeen.value);D&&D.v.copy(D.base).multiplyScalar(1-.85*i0),O.color.copy(k),O.density=M.density*(1-.35*$)*(1-.6*i0),Bt.fogA[0]=M.low*(1-.8*i0),R.uMvFogColor.value.copy(k);const n0=(1-.4*F)*(1-.94*$);for(let q=0;q<3;q++)Bt.fogB[q]=M.mist[q]*n0;R.uMvMistColor.value.copy(M.mistC).multiplyScalar(n0),R.uMvAmbient.value.copy(M.ambient).multiplyScalar((1-.25*F)*(1-.55*$))})}function $a({b:t},e,a){const n=st.map((s,u)=>{const i=u<4,r=i?u:7-u,l=Math.PI*(i?1:0)+(i?1:-1)*(-.34+r*.33),A=V.r+5.2+r%2*1.3,p=Ua(u,7.4,1.5);return p.rotateX(-.5),p.rotateY(Math.cos(l)*-.62),p.translate(V.x+Math.cos(l)*A,-1.7-r%2*.9,V.z+Math.sin(l)*A),p}),o=t.track(e.clone());o.vertexColors=!0,o.forceSinglePass=!0,o.color.setRGB(1,1,1);const c=new V0(t.track(d0(n)),o);c.renderOrder=2,c.name="court-ribbons",t.group.add(c),t.updaters.push((s,u)=>{c.position.y=Math.sin(u*.7+1)*.12-a()*9,c.visible=a()<.98})}function Ua(t,e,a){const n=new j0(e,a,40,3),o=n.getAttribute("position"),c=n.getAttribute("uv");for(let i=0;i<o.count;i++){const[r,l]=[o.getX(i)/e,o.getY(i)/a],A=Math.pow(Math.abs(r)*2,2.2),p=r*21+l*2.4+t*1.9,f=.17+.36*A,d=Math.max(0,Math.abs(r)-.36)*9;o.setXYZ(i,r*e*(1-.1*A)+l*.25*Math.sin(t+r*4),l*a*(1-.42*A)*Math.cos(d*.8)-.95*(1-4*r*r)+.35*Math.sin(r*6+t)+(r>0?.5:-.5)*A,Math.sin(p)*f+Math.sin(p*.47+1)*.22-.9*A+l*a*.55*Math.sin(d*.8)),c.setXY(i,c.getX(i),1-(t+1-c.getY(i))/8)}n.computeVertexNormals();const s=n.getAttribute("normal"),u=new Float32Array(o.count*3);for(let i=0;i<o.count;i++){const r=Math.max(0,s.getX(i)*-.62+s.getY(i)*.5+s.getZ(i)*.6),l=Math.pow(Math.abs(i%41/40-.5)*2,6),A=(.07+.95*r*r)*(1-.55*l);u.set([A,A*(.7+.2*r),A*(.46+.32*r)],i*3)}return n.setAttribute("color",new Ae(u,3)),n}const Ht=2048,De={hood:[10,10,737,730,30,30,970,960],scroll0:[770,10,121,694],scroll1:[914,10,121,694],scroll2:[1058,10,121,694],trunk:[770,724,869,662,310,130,1010,770],sleeve:[10,760,632,655,25,38,810,840],claw:[1662,10,365,416,1118,30,424,484],flat:[662,1406,397,392,622,34,462,456],face:[1662,446,278,384,364,322,296,408],point:[1082,1406,478,335,884,484,556,390],mane:[1662,850,308,238,560,30,440,340],sheet4:[1662,1108,188,190],sheet2:[1662,1318,174,184],sheet5:[1858,1318,178,182],sheet1:[10,1435,174,180],splash:[206,1435,178,180],sheet0:[406,1435,192,176],sheet3:[1582,1522,186,168],blot:[1858,1520,160,160],shade:[406,1631,120,119],stroke:[1082,1761,467,114],wash:[10,1635,99,99]},ht=[2048,1312],Wa={crown0:[1130,6,276,336],crown1:[1422,6,276,336],crown2:[1714,6,276,336],crown3:[1130,350,276,336],crown4:[1422,350,276,336],crown5:[1714,350,276,336],raised:[8,656,607,622,1590,50,820,840],hoodWhite:[640,700,443,397,1080,84,540,484],trunkWhite:[1110,700,905,460,776,240,1160,590]},Ne=[280,320],Ya=["Trúc Lâm","Thạch Động","Lôi Trì","Tuyết Sơn","Hắc Thành","Đại Mạc","Hỏa Sơn","Vân Hải"],un=16,Za=["AAAAAAAA5MzFAwAAAAAAAAAAAABwAP/+/QMAAADwAwAAAMA5fAD//v0DAAAA+AcAAADg/x4A//79AwAAAPwPAAAA8D8PHP/+/QMAAAD+DwAAAP7/Dz///v0DAAAA/h8AAAD///8///79AwAAAPw/AACA////If/+/QMAAAD4PwAAgP///wD//v0DAAAA/n8AAMD///8G//79AwAAAP//AIDA////D//+/QMAAAD1/wGA2P///zH//v0DAAAA+P8D+Nj///84//79AwAAAPj/Bzji////PP/+/QMAAAD4/x8c/P//vzf//v0DAAAA/P8/vv////9z//79AwAAAP7/P/7/////f//+/QMAAAA+/j/8/////3///v0DAAAAHv4//P///v8///79AwAAABy8P/z/P/z/H//+/QMAAAAcvD/+/w/4/x///v0DAAAAHLw//v8H8P8f//79AwAAAAy8D/z/A/D/H//+/QMAAAAIvA/8/wPg/x///v0DAAAAAJwP/P8BwP8f//79AwAAAACcAfj/AMD/D//+/QMAAAAAjAD4/wCA/w///v0DAAAAAAAA8H8AgP8H//79AwAAAAAAAPB/AAD/A//+/QMAAADADwD4fwAA/wf//v0DAAAA8B8A8H8AAP8H//79AwAAAPg/APD/AID/A//+/QMAAAD8fwDA/wHA/wP//v0DAAAA/P8AgP8H8P8D//79AwAAAP7/AAD/D/j/AP/+/QMAAAD+/wEA////HwD//v0DAAAA//8BAP///x8A//79AwAAAP//AQD///8fAP/+/QMAAAD//wEA/v//DwD//v0DAAAA//8BAPz//w8A//79AwAAAP//AQD4//8PAP/+/AMAAAD//wEAgP8/BgD//PgDAAAA//8BAID/PwAAy7zwAwAAAP7/AQAA9x8AAIkYwAIAAAD+/wAAAP4BAAAAAAAAAAAA/v8AAAA4AAAAAADAcAAAAPx/AAAAAAAAAAAA4P8AAAD8fwAAAAAAAAAAAPz/BwAA+D8AAPgDAAAAABj//58DAPAfAAD8BwAAAAD4////AwDgHwAA/gcAAACA/////38AwA8AAP9/AAAAwP////9/AIADAAD/fwAAAMj/////fxwAAACA/38AAAD4/////38eAAAAAP9/AAAA+P//////BwAPAID/fwAAAPD//////wOYBwCA//8BAAD+//////8f8AEAgP//AQAA/v//////H/zhA8D//wEAAP7//////x/8/wOA//8BAAD8//////8H/j8CgP//BwAA8P//////A/4fAID//wcAAOD//////wH+/wCA//8DAADA/////38A/v8BgP//AQAAwP////8/AP8/A8D//w8AAMD/////fwD/nwPA//8fAADg//////8A/98G4P//GwAAwP////9/AP8/Bvj//38AAMD/////fwD//wf8//93AADA/////38AAAAAPv//RwAAwP////9/ADAAAB73/4cBAMD/////fwDwAQCev//vAwCA/////wcA+A8Anvv//wcAAP////8PAPgPAIbz/38AAAD8////BwD4BwDC4/+/BwAA8P///wAA/gcAwIP//x8AALj//38AAP4HAMDD//8/AAC4//8/AAD/AQDA4///PwAA+P//fwCA/wEAgOP//y8AAPD//38AAP4BAADD//8fAADg/f9/BAD4AAAAwv//PwAAwP3/fwQA8AAAAOD//z8AAAD/f3wAAAAAAADA//9/AAAAM38AAABgAAcAgP//fwAAADBzAAAAfgA+AAD///8AAAAgQwAAAP8AfwAA/v/gAAAAAAEAAAD/AH8AAAD/wAAAAAABAAAA/wD/AAAAfkAAAAAAAACYAf+A/wAAAAAAAPgAgAcAmAD/wX8wABCAAAD/AcA/AAAA/uF/8MMY4AEA/wHg/wAAAP7zP/DHH/wBAP8B4P8HAAD+9z/4z3/+AQD/A/D/fwAA/MMf+O9//gMA/wPw//8DAPiAB/jv//4HwP8D4P//AwAAAAD85//8D+D/A/D//wOAA8AP/Od//D+A/gfw//8HgA/gH/7Hf/gfAP8PgP//D4B/8D//Q7/wDwD/H8D3/x/Af/A//oMd4AeA/z/A8f8f4H/wP/AAFMADwP//YOH/P/A/8D8AAAAAAOD//wDA/z/8P/A/fwAAeADw//cBAP9/+B/wP38AAHgA+P/nAwD+efAf4B9/AAB8APj/xwMA/PDgD8APfwAA/AD8Pw8AAPDwwAMAAH8AAPwB3D8PAAAA4AEAAAB/AAB+AOw9DwAAAMABAAAAfwAAfgDgPQ8AAAAAAAAAAAAAAAAA4DwOAAAAAAAAAAAAAAAAAGAcDvD/PwAAAAAAAAAAAAAAHAD4////AAAAAAAAAAAAAAAA+P///wAAAAAAAAAAAAAAAPj///8BAAAAAAAAAAAAAAD4////AQAAAAAAAAAAAAAA8P//PwAAAAAAAAAAAAAAAPAHAAAAAAAAAAAAAAAAAACAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=","f/79+f/z788/gAAAAAAAAP///f///+//P8AAAAIAGAD///3////v/z/AAAACABgA///9////7/8/wAAAAwAIAP///f///+//P8ABAAMADAD///3////v/z/AAQAHABwA///9////7/8/wAAABwAcAP///f///+//P+ABAAcAHAD///3////v/z/gAQAHAB4A///9////7/8/4AGABwAeAP///f///+//P+ABgAcAHgD///3////v/3/gAYMHGB4M////////7///4AOPBzg+B////f///+//v+AHin94/Af///3////v/z/4Afh/+P8H///9////7/8/+Af4f/D/A////f///+//P/8P/v/4/wf///3////v/z//H/h/4P8D2H/w/8D+g/8H+Ef8//D/AwAMABgAYACAAKBgsILAHgZ83Pk45+POxz8AgIACABoA///9////7/8/AAAAAAAAAP///f///+//PwAAAAAAAAD///3////v/z8AAAAAAAAA///9////7/8/gAAAAAAAAP///f///+//P4AAAAIAAAD///3////v/z8AAAACAAAA///9////7/8/4AAAAAAYAP///f///+//P+AAAAEAAAD///3////v/z+AAIADAAAA///9////7/8/4ACAAgAGAP///f///+//P+ABgAcAFgD///3////v///ggYMHCh4A///9////7///4GGDhwMeDP///f///+//v+P9h/cD/gf///3////v/7/vv53/efgf///9////7////z/8//H6D////f///+//H///9P/B/wbcf/D/4P6D/9/+P/7/mf8PAAwAGABgAMAA/z/4//j+BwAAAAAAAAAAAP0/8P/A+wYAAAAAAAAAAACwAIATgH8AAAAOAAAAAAAAAAAAAAAGAAAA7gAAAAAAAAAAAAAAAAAAAP4AAAD4AAAADwAAgAMAAAD+AQAA/gMAAI8/f4ADAAAA/wMAAP8HAPD///+PfwAA4P8DAAD/BwD4/////38AAPD/AwCA/w8A/v////9/AADw/wMAgP8PAP///////wAAsP8DAPD//wH+//////8H4Ob/AwD+//8D/v//////B+D/vwMA/v//7////////x/g/78BAP6P/+////////8/4P//wQf/h//P////////P+D//+AP/wP+z////////x/g///5Hf8D/g/+//////8B4P//fxD+AfwH/P//////AeD//x8A/gD8A/z/////fwD4//8BAPwA+AH4/////38A+P//BwD4AfgA+P////9/APj///8A+AN+APj/////fwD4////AfgHfwBw9///P34A+P///wPgjx8AcPv//392APj///8HgP8HAHD7////dgDw////BwD8AQBw/////38AsP///wMA+AAA8P////9/ALD///8DAHAAAPD/////PQDw4//vBwAwAADw/////wcA4PH//w8AAAAA8P////8PAABwhD8PAAAAAMD/////DwAAeAAPDAAAAAAAvv//PwMAADgADwwAAAAAAA7//w8AAAA4AAcMAAAAAAAAAAAAAAAAeAAHDAAAAAAAAAAAAAAAADgABwYAAAAAAAAAAAAAAAAYgAcCAAAAAAAAAAAAAAAAAIADAAAAAAAAAAAAAAAAAADAAQAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=="],B0=0,vt=1,$n=2,kt=3,Xt=4,Un=5,Wn=6,Yn=7,Xo=8,Oo=9,Zn=10,Vn=11,rt=14,Pt=10,ft=0,Va=1,Ie=2,ja=3,Ka=4,Be=5,Qa=6,Ca=7,Ja=8,tc=9,ec=10,oc=11;const An=1,fn=2,nc=3,sc=4,ac=`
float gHash(vec2 p) { return fract(sin(dot(mod(p, 289.0), vec2(12.9898, 78.233))) * 43758.5453); }
float gNoise(vec2 p) {
vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
return mix(mix(gHash(i), gHash(i + vec2(1.0, 0.0)), f.x), mix(gHash(i + vec2(0.0, 1.0)), gHash(i + vec2(1.0, 1.0)), f.x), f.y);
}`,cc=`
#include <common>
${ac}
attribute vec4 aMeta;
attribute vec4 aMore;
uniform mat4 uBone[${Vn}];
uniform vec4 uArm[${rt*2}];
uniform vec3 uX, uU, uN;
uniform vec4 uClock;
uniform vec4 uPoseOf;
uniform vec4 uLag[4];
uniform vec4 uMany;
uniform vec4 uBurst;
uniform vec4 uDripT;
uniform vec3 uCore;
uniform vec2 uFront;
uniform vec4 uThread;
uniform vec4 uTop;
uniform vec4 uRaise;
uniform vec4 uInk;
uniform vec4 uCrown[2];
varying vec2 vUv;
varying vec4 vData;
varying vec3 vWorld;
varying vec4 vAux;
varying vec4 vRole;
mat3 turn(vec3 a) {
vec3 s = sin(a), c = cos(a);
return mat3(c.z, s.z, 0.0, -s.z, c.z, 0.0, 0.0, 0.0, 1.0) * mat3(1.0, 0.0, 0.0, 0.0, c.x, s.x, 0.0, -s.x, c.x) * mat3(c.y, 0.0, -s.y, 0.0, 1.0, 0.0, s.y, 0.0, c.y);
}
vec2 flap(vec2 p, float k, float seed) {
float t = uClock.x;
vec2 w = vec2(sin(t * 1.3 + p.y * 0.8 + p.x * 0.35 + seed * 6.3) + 0.5 * sin(t * 2.3 - p.y * 1.7 + seed * 17.0), 0.7 * sin(t * 1.05 + p.x * 0.9 + seed * 9.0) + 0.35 * sin(t * 2.9 + p.x * 2.1 + p.y));
return w * k + vec2(sin(p.y * 7.0 + t * 41.0), sin(p.x * 6.0 + t * 37.0)) * uClock.z * k * 0.6;
}
void main() {
int bone = int(aMeta.x + 0.5);
float kind = aMeta.y;
float t = uClock.x;
vec3 p = position;
vec3 w;
vRole = vec4(step(1.5, uv.x), kind < 0.5 ? aMore.w : 0.0, 1.0, 0.0);
vUv = vec2(uv.x - 2.0 * vRole.x, uv.y);
vAux = vec4(0.0);
float shown = 1.0;
vec2 across = p.xy;
if ((kind < 0.5 && (bone == ${kt} || bone == ${Xt} || bone > 7)) || (kind > 0.5 && kind < 1.5)) vRole.w = 1.0;
if (kind < 0.5 || (kind > 4.5 && kind < 7.5) || (kind > 9.5 && kind < 10.5)) {
if (kind > 4.5 && kind < 5.5) {
w = (uBone[bone] * vec4(p, 1.0)).xyz;
} else {
if (bone == ${B0}) {
p.xy *= 1.0 + uClock.y * vec2(0.014, 0.02) * smoothstep(-5.0, 0.0, p.y);
p.xy += uLag[0].xy * aMeta.z;
} else if (bone < 3) p.xy += uLag[1].xy * aMeta.z;
p.xy += flap(p.xy, aMeta.z, aMeta.w) * 0.34;
p.z += sin(t * 1.1 + p.x * 0.7 + p.y * 0.5) * aMeta.z * 0.6;
if (bone == ${kt}) shown = step(abs(aMore.x - uPoseOf.x), 0.3);
if (bone == ${Xt}) shown = step(abs(aMore.x - uPoseOf.y), 0.3);
if (bone == ${kt}) vRole.z = 1.0 - uRaise.x;
if (bone == ${Xt}) vRole.z = 1.0 - uRaise.y;
if (bone == ${Xo}) vRole.z = uRaise.x;
if (bone == ${Oo}) vRole.z = uRaise.y;
if (bone > 7) p.xy += uLag[bone - 6].xy * aMeta.z * 1.3;
if (vRole.z < 0.02) shown = 0.0;
if (kind > 5.5 && kind < 6.5) {
float open = uMany.w * aMore.y;
float over = max(0.0, aMore.x - open);
float r = 0.2 + 0.12 * (1.0 - uMany.w);
p.y += over - (over > 0.0 ? sin(min(over / r, 6.0)) * r : 0.0);
p.z += (over > 0.0 ? (1.0 - cos(min(over / r, 6.0))) * r : 0.0) + 0.25 * sin(aMore.x * 1.4 - t * 1.2) * aMore.x / aMore.y;
vAux.x = clamp(over / 0.5, 0.0, 1.0);
shown = step(0.01, uMany.w);
}
if (kind < 0.5 && (bone == ${kt} || bone == ${Xt})) vAux.y = aMore.y;
w = (uBone[bone] * vec4(p, 1.0)).xyz;
if (kind > 6.5 && kind < 7.5) {
if (aMeta.w > 0.4) w += uU * 7.5 * uDripT.z;
w += uX * (sin(t * 0.13 + aMeta.w * 40.0) * 1.8) + uU * sin(t * 0.17 + aMeta.w * 23.0) * 0.5;
vAux.x = 0.72 + 0.28 * sin(t * 0.21 + aMeta.w * 31.0);
}
}
} else if (kind < 1.5) {
int base = bone * ${rt};
float step1 = aMore.x;
float k = clamp(p.y / step1, 0.0, ${(rt-1).toFixed(1)});
int i = int(min(floor(k), ${(rt-2).toFixed(1)}));
float f = k - float(i);
vec3 a = uArm[base + i].xyz, b = uArm[base + i + 1].xyz;
vec3 a0 = i > 0 ? uArm[base + i - 1].xyz : a - (b - a);
vec3 b1 = i < ${rt-2} ? uArm[base + i + 2].xyz : b + (b - a);
vec3 tan1 = mix(b - a0, b1 - a, f) * 0.5;
float len = length(tan1);
tan1 = len > 1e-3 ? tan1 / len : uU;
w = mix(a, b, f);
if (p.y < 0.0) w += normalize(uArm[base + 1].xyz - uArm[base].xyz) * p.y;
vec3 side = normalize(mix(normalize(cross(tan1, uN)), normalize(uX - uU * (bone == 0 ? -0.34 : 0.34)), smoothstep(0.8, 3.0, abs(p.x)) * 0.9));
float s = bone == 0 ? -1.0 : 1.0;
float front = bone == 0 ? uFront.x : uFront.y;
if (p.x > 0.0) p.x *= 1.0 - 0.42 * front * smoothstep(0.6, 3.0, p.x);
vec2 fl = flap(vec2(p.x * 0.6, p.y * 0.55), aMeta.z, fract(aMeta.w) + float(bone) * 0.37);
w += side * s * (p.x * (1.0 + 0.05 * sin(p.y * 1.3 - t * 1.4)) + fl.x * 0.4) + uU * fl.y * 0.42;
w -= uU * smoothstep(1.4, 5.0, p.x) * 0.5;
w += (uX * uLag[2 + bone].x + uU * uLag[2 + bone].y) * aMeta.z;
across = p.xy;
vRole.z = 1.0 - (bone == 0 ? uRaise.x : uRaise.y);
shown = uPoseOf.z * step(0.02, vRole.z) * step(0.5, aMeta.w > 1.0 ? front : 1.0 - front);
if (aMeta.w > 1.0) vRole.z *= 1.0 - smoothstep(0.5, 0.84, p.y / (step1 * ${(rt-1).toFixed(1)}) + 0.07 * abs(p.x));
} else if (kind < 2.5) {
float len = p.y;
float open = (aMeta.w < 1.0 ? clamp(uMany.z * 1.5 - aMeta.w * 0.5, 0.0, 1.0) : uDripT.y) * p.z;
float over = max(0.0, len - open);
float s = min(len, open);
float swing = aMeta.w < 1.0 ? 0.035 : 0.05;
float kb = aMore.w + 0.012 * sin(t * 0.5 + aMeta.w * 19.0) + (aMore.w < 0.0 ? 1.0 : -1.0) * uLag[0].x * 0.006;
kb = mix(kb, (fract(aMeta.w * 7.3) > 0.5 ? 1.0 : -1.0) * (0.05 + 0.17 * sin(t * 0.55 + aMeta.w * 9.0 - s * 0.75)), aMeta.w < 1.0 ? 0.0 : uDripT.z);
kb = abs(kb) < 0.004 ? 0.004 : kb;
float th = (aMeta.w < 1.0 ? aMore.z : mix(aMore.z, -aMore.z, uDripT.z)) + swing * sin(t * 0.7 + aMeta.w * 11.0);
vec2 q = vec2(sin(th + kb * s) - sin(th), cos(th) - cos(th + kb * s)) / kb;
vec2 d = vec2(cos(th + kb * s), sin(th + kb * s));
vec2 n = vec2(-d.y, d.x);
float r = 0.42;
float roll = min(over / r, 6.2);
float slim = aMeta.w < 1.0 ? smoothstep(0.0, 3.0, open) : sqrt(max(0.0, 1.0 - s / max(0.1, open))) * (0.75 + 0.25 * sin(len * 1.7 + aMeta.w * 23.0));
if (over > 0.0 && aMeta.w < 1.0) q += d * sin(roll) * r;
float wave = (sin(len * 0.85 - t * 1.7 + aMeta.w * 13.0) + 0.45 * sin(len * 1.9 - t * 2.6)) * 0.05 * len * (aMeta.w < 1.0 ? 1.0 : 0.6);
q += n * (p.x * slim * (1.0 + (aMeta.w < 1.0 ? 0.0 : 1.6 * uDripT.z * (1.0 - 0.6 * s / max(0.1, open)))) * (1.0 + (over > 0.0 ? 0.1 : 0.0)) + wave * (aMeta.w < 1.0 ? 0.6 : 1.5));
if (aMeta.w >= 1.0) q += vec2(aMore.x * 1.3, uDripT.w - 4.5 - aMore.y) * uDripT.z;
vec3 l = vec3(aMore.xy + q, -1.2 + wave + (over > 0.0 ? (1.0 - cos(roll)) * r : 0.0));
w = (uBone[${B0}] * vec4(l, 1.0)).xyz;
vAux = vec4(clamp(over / 1.2, 0.0, 1.0), 0.5 + 0.5 * cos(len * 0.85 - t * 1.7 + aMeta.w * 13.0), 0.0, 0.0);
shown = step(0.02, open);
} else if (kind < 3.5) {
float a = aMore.x + uMany.y * (0.6 + 0.8 * fract(aMeta.w * 7.7));
float h = aMore.z + sin(t * 0.5 + aMeta.w * 30.0) * 0.9;
vec3 c = uTop.xyz + uX * cos(a) * aMore.y + uU * h - uN * (sin(a) * aMore.y * 0.45);
vec3 e = vec3(sin(t * 0.8 + aMeta.w * 50.0) * 0.9, t * (0.5 + fract(aMeta.w * 5.3)) + aMeta.w * 40.0, sin(t * 0.6 + aMeta.w * 70.0) * 0.8);
p.z += (p.x * p.x - p.y * p.y * 0.5) * 0.5 * sin(t * 1.9 + aMeta.w * 20.0);
vec3 l = turn(e) * p * aMore.w * smoothstep(aMeta.w, aMeta.w + 0.08, uMany.x) * smoothstep(2.0, 3.6, length(vec2(cos(a) * aMore.y, h)));
w = c + uX * l.x + uU * l.y + uN * l.z;
vAux.y = 0.5 + 0.5 * normalize(turn(e) * vec3(0.0, 0.0, 1.0)).z;
shown = step(aMeta.w, uMany.x);
} else if (kind < 4.5) {
float u = p.y * uThread.x;
vec3 a = (uBone[${B0}] * vec4(aMore.xy, 0.6, 1.0)).xyz;
vec3 c3 = uCore;
vec3 c1 = a + uX * aMore.z + uU * aMore.w;
c1 += uU * max(0.0, 1.0 - dot(c1 - c3, uU));
vec3 c2 = c3 + uX * aMore.z * 0.42 + uU * (0.4 + uThread.y);
float v = 1.0 - u;
w = a * v * v * v + c1 * 3.0 * v * v * u + c2 * 3.0 * v * u * u + c3 * u * u * u;
vec3 d = (c1 - a) * v * v + (c2 - c1) * 2.0 * v * u + (c3 - c2) * u * u;
vec3 side = normalize(cross(d, uN));
float wave = sin(u * 9.0 - t * 2.1 + aMeta.w * 20.0) * 0.22 + sin(u * 21.0 - t * 3.3 + aMeta.w * 7.0) * 0.07;
float thick = 0.55 + 0.45 * sin(u * 13.0 + aMeta.w * 31.0 - t * 1.2);
w += side * (p.x * thick * smoothstep(0.0, 0.1, p.y) * (1.0 - 0.45 * u) + wave * sin(u * 3.1416));
shown = step(0.01, uThread.x);
} else if (kind < 8.5) {
bool home = uBurst.w < 0.0;
float since = home ? 0.9 - uBurst.w * aMore.z - uBurst.x : uBurst.x - aMore.z * uBurst.w;
float g = max(0.0, since);
vec3 c = (uBone[${B0}] * vec4(aMore.xy, 1.0, 1.0)).xyz;
vec2 off = uBurst.yz * g * g * (0.6 + aMeta.w) + vec2(sin(g * 3.1 + aMeta.w * 40.0), 0.35 * sin(g * 4.4 + aMeta.w * 9.0)) * min(1.0, g) * 0.9;
if (home) off = vec2((aMore.x > 0.0 ? 1.0 : -1.0) * g * (3.0 + 6.0 * g) + sin(g * 4.0 + aMeta.w * 40.0) * g, g * (2.4 * sin(aMeta.w * 50.0) + 1.0));
vec3 e = vec3(g * (1.5 + 3.0 * aMeta.w), g * (2.0 + 2.0 * fract(aMeta.w * 5.1)), aMeta.w * 6.3 + g);
p.z += (p.x * p.x - 0.4 * p.y * p.y) * 0.6 * sin(g * 4.0 + aMeta.w * 9.0);
vec3 l = turn(e * min(1.0, g * 2.0)) * p * aMore.w * smoothstep(0.0, 0.12, since) * (1.0 - smoothstep(2.2, 3.4, g));
w = c + uX * (off.x + l.x) + uU * (off.y + l.y) + uN * l.z;
vAux.y = 0.5 + 0.5 * normalize(turn(e) * vec3(0.0, 0.0, 1.0)).z;
shown = step(0.0, since) * step(g, 3.4);
} else if (kind > 10.5) {
vec4 q = aMore.x < 0.5 ? uCrown[0] : uCrown[1];
float g = q.z;
float m = g < 0.05 ? 0.0 : g < 0.12 ? 1.0 : g < 0.21 ? 2.0 : g < 0.32 ? 3.0 : g < 0.45 ? 4.0 : 5.0;
shown = step(0.0, g) * step(g, 0.6) * step(abs(aMore.y - m), 0.3);
float up = p.y > 0.0 ? 0.62 + 0.5 * smoothstep(0.0, 0.1, g) - 0.25 * smoothstep(0.2, 0.6, g) : 1.0;
w = vec3(q.x, 0.05, q.y) + uX * p.x * q.w * (0.8 + 0.25 * smoothstep(0.0, 0.2, g)) + uU * p.y * q.w * up;
vRole.z = 1.0 - smoothstep(0.48, 0.6, g);
} else {
float g = uDripT.x - aMore.z;
float fall = max(0.0, g);
vec3 c = (uBone[${B0}] * vec4(aMore.xy, 1.2, 1.0)).xyz;
float long1 = aMore.w * (0.2 + min(0.75, fall * 0.9));
w = c + uX * (p.x * (0.18 + 0.82 * smoothstep(0.35, 0.92, -p.y)) + 0.12 * sin(p.y * 5.0 + aMeta.w * 40.0)) + uU * (p.y * long1 - 5.0 * fall * fall);
shown = step(0.0, g) * step(g, 1.9);
}
if (kind < 0.5 || (kind > 9.5 && kind < 10.5) || (kind > 5.5 && kind < 6.5)) shown *= uPoseOf.w;
if (kind > 9.5 && kind < 10.5 && uMany.w < 0.01) shown = 0.0;
if (vRole.y > 1.5 && vRole.y < 2.5 && uInk.x <= 0.0) shown = 0.0;
if (bone == ${vt} && vRole.y > 0.5 && vRole.y < 1.5 && uInk.x >= 1.0) shown = 0.0;
vWorld = w;
if (shown < 0.5) w = cameraPosition - uN * -60.0;
vData = vec4(kind, clamp(dot(uTop.xyz - w, uU) / uTop.w, -0.6, 1.4), across.x, aMeta.w);
vAux.zw = bone == ${B0} ? position.xy : across;
vec4 clip = projectionMatrix * (viewMatrix * vec4(w, 1.0));
vec3 ray = w - cameraPosition;
float far = ray.y < -1e-3 ? (0.24 - cameraPosition.y) / ray.y : 1e4;
if (ray.z < -1e-3) far = min(far, (uClock.w - cameraPosition.z) / ray.z);
if (shown > 0.5 && far < 9e3) {
vec4 g = projectionMatrix * (viewMatrix * vec4(cameraPosition + ray * far, 1.0));
clip.z = g.z / g.w * clip.w;
}
gl_Position = clip;
}`,rc=`
#include <common>
uniform sampler2D tNoise;
float gHash(vec2 p) { return textureLod(tNoise, (floor(p) + 0.5) / 289.0, 0.0).r; }
${qn("gNoise","r")}
uniform sampler2D tPaint;
uniform sampler2D tLand;
uniform vec4 uClock;
uniform vec4 uPage;
uniform vec4 uCell;
uniform vec4 uTone;
uniform vec4 uInk;
uniform vec3 uMistCol;
uniform vec4 uShadeK;
uniform vec4 uMany;
uniform float uSunk;
uniform vec4 uRaise;
uniform vec4 uDripT;
uniform vec3 uX, uU, uN, uHero;
uniform vec4 uClear;
uniform vec3 uMask;
uniform vec4 uSmall[${Pt}];
uniform vec2 uSmallR[${Pt}];
varying vec2 vUv;
varying vec4 vData;
varying vec3 vWorld;
varying vec4 vAux;
varying vec4 vRole;
void main() {
float kind = vData.x;
vec4 c;
vec4 l = vec4(0.0);
float rimA = 0.0;
if (vRole.x > 0.5) {
c = texture2D(tLand, vUv);
if (kind > 4.5 && kind < 5.5) rimA = texture2D(tLand, vUv, 2.5).a;
} else {
c = texture2D(tPaint, vUv);
if (kind > 4.5 && kind < 5.5) rimA = texture2D(tPaint, vUv, 4.0).a;
}
if (kind > 5.5 && kind < 6.5) l = texture2D(tLand, uCell.xy + vUv * uCell.zw);
#ifdef SOLID
if ((kind < 3.5 || kind > 6.5) && c.a < 0.5) discard;
#else
if ((kind < 3.5 || kind > 6.5) && c.a < 0.012) discard;
#endif
if (uInk.x >= 1.0 && vRole.y > 0.5 && vRole.y < 1.5 && vAux.w > -6.2) discard;
if (uInk.x > 0.0 && uInk.x < 1.0 && vRole.y > 0.5 && vRole.y < 2.5) {
float f = uInk.x * 1.12 - clamp((max(vData.y, -0.37) + 0.6) / 2.0, 0.0, 1.0) * 0.8;
if (vRole.y > 1.5 ? f <= 0.0 : f > 0.236 && vAux.w > -6.2) discard;
}
#ifdef SOLID
if (uSunk < 0.5 && uInk.y <= 0.0 && uDripT.w <= 0.0) {
if (kind < 0.5 && vData.w > 0.9 && vData.w < 1.6 && vAux.w < -4.6) discard;
if (vRole.y > 3.5 && uInk.x >= 1.0 && length((vAux.zw - vec2(0.0, 1.5)) / vec2(1.75, 1.7)) > 1.0) discard;
gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);
return;
}
#endif
float n = ${O0?"gNoise(vAux.zw * vec2(3.4, 1.4))":"gNoise(vAux.zw * vec2(2.6, 1.1)) * 0.65 + gNoise(vAux.zw * vec2(7.5, 2.4) + 9.0) * 0.35"};
vec3 col = c.rgb;
float a = c.a;
bool paint = true;
if (kind > 4.5 && kind < 5.5) {
float k = vData.w < 0.5 ? (vData.w < 0.2 ? uShadeK.x : vData.w < 0.35 ? uShadeK.y : uShadeK.w) : uShadeK.z;
a = smoothstep(0.0, 0.9, rimA) * k;
if (vData.w > 0.35 && vData.w < 0.5) a = c.a * k;
if (vData.w > 0.5) a = smoothstep(0.12, 0.62, c.a * (0.55 + n * 0.9)) * k;
gl_FragColor = vec4(vec3(0.03, 0.026, 0.026) * uInk.z, a * (1.0 - uInk.y));
return;
}
if (kind > 6.5 && kind < 7.5) {
if (c.a * uInk.w < 0.02) discard;
float m = ${O0?"gNoise(vWorld.xz * 0.45 + uClock.x * vec2(0.12, 0.05) + vData.w * 9.0)":"gNoise(vWorld.xz * 0.35 + uClock.x * vec2(0.12, 0.05) + vData.w * 9.0) * 0.6 + gNoise(vWorld.xy * 0.9 - uClock.x * 0.09) * 0.4"};
vec3 ray = vWorld - cameraPosition, to = uHero - cameraPosition;
vec3 q = ray * (dot(to, uN) / dot(ray, uN)) - to;
vec2 g = cameraPosition.xz - ray.xz * (cameraPosition.y / min(-0.01, ray.y));
float veil = smoothstep(1.8, 4.2, length(vec2(dot(q, uX), dot(q, uU)))) * (ray.y < -0.01 ? 1.0 - smoothstep(uHero.z - 5.5, uHero.z - 3.0, g.y) : 1.0);
if (uSunk > 0.5 && ray.y < -0.01) veil *= max(smoothstep(-4.5, -2.0, vWorld.y), smoothstep(21.0, 23.0, length(g - vec2(0.0, -58.0))));
float sea = uMany.z * (ray.y < -0.01 ? smoothstep(17.0, 20.0, length(g - vec2(0.0, -58.0))) : 1.0);
vec3 grey = mix(uMistCol, vec3(0.05, 0.048, 0.055), vData.w < 0.4 ? 0.0 : 0.82);
gl_FragColor = vec4(mix(grey, vec3(0.012, 0.011, 0.014), sea), veil * c.a * smoothstep(0.1, 0.75, m) * uInk.w * vAux.x * (vData.w < 0.4 ? 0.34 : 1.0));
return;
}
if (kind > 10.5) { gl_FragColor = vec4(vec3(0.012, 0.011, 0.012), c.a * smoothstep(0.0, 0.3, vRole.z * 1.3 - n)); return; }
if (kind > 9.5) {
gl_FragColor = vec4(uPage.rgb * 1.15, c.a * uPage.a * uMany.w * 0.2);
return;
}
if (kind > 3.5 && kind < 4.5) { col = vec3(0.012, 0.012, 0.016); a = smoothstep(1.0, 0.55, abs(vUv.x)); paint = false; }
if (kind > 8.5) { col *= 0.5; a *= smoothstep(0.0, 0.6, vWorld.y); }
if (kind > 5.5 && kind < 6.5) {
vec2 e = abs(vUv - 0.5) * 2.0;
float edge = smoothstep(0.8, 0.93, max(e.x, e.y));
col = mix(l.rgb * 1.18, uPage.rgb * (0.55 + 0.9 * dot(l.rgb, vec3(0.33))), edge * 0.78) * (1.0 + 0.12 * sin(uClock.x * 2.0));
a = l.a;
col = mix(col, vec3(0.5, 0.44, 0.34) * (0.6 + 0.4 * n), vAux.x);
paint = false;
}
if ((kind > 1.5 && kind < 3.5) || (kind > 7.5 && kind < 8.5)) col *= 0.58 + 0.52 * vAux.y;
if (kind > 1.5 && kind < 2.5 && vData.w < 1.0) col = mix(col, vec3(0.74, 0.67, 0.54) * (0.55 + 0.5 * vAux.y), 0.42);
if (kind > 1.5 && kind < 2.5) { col = mix(col, vec3(0.62, 0.54, 0.42), vAux.x * 0.8); }
if (vRole.z < 0.99) { float g = vRole.z * 1.42 - n - 0.12; a *= smoothstep(0.0, 0.16, g); col *= smoothstep(-0.05, 0.4, g); }
if (vRole.y > 2.5 && vRole.y < 3.5) {
vec2 e = vAux.zw * vec2(0.62, 0.42) - vec2(0.0, 0.62);
float k = smoothstep(0.0, 1.0, uRaise.z * 1.55 - length(e) * 0.36 - max(0.0, e.y) * 0.25);
col *= k * k;
}
if (kind < 0.5) { col *= 1.0 - 0.94 * smoothstep(0.1, 0.8, vAux.y); a *= 1.0 - smoothstep(0.82, 1.0, vAux.y); }
if (kind < 0.5 && vData.w > 0.9 && vData.w < 1.1) a *= smoothstep(-0.1, 0.35, vAux.w + 6.6 + (n - 0.5) * 3.4);
if (kind < 0.5 && vData.w > 1.4 && vData.w < 1.6) a *= smoothstep(-0.1, 0.4, vAux.w + 6.1 + (n - 0.5) * 2.0);
float L = dot(col, vec3(0.3, 0.59, 0.11));
float down = max(vData.y, -0.37) + (kind > 1.5 && kind < 2.5 ? 0.14 : 0.0);
float seal = kind < 0.5 ? smoothstep(0.08, 0.2, c.r - max(c.g, c.b) * 1.25) : 0.0;
#ifndef SOLID
if (uRaise.w > 0.0) {
float x = vWorld.x + (n - 0.5) * 0.9;
float run = uRaise.w < 1.0 ? gNoise(vec2(x * 1.3, 21.0)) * 0.6 + gNoise(vec2(x * 3.1, 6.0)) * 0.4 : 1.0;
if (kind > 1.5 && kind < 2.5) run = n;
float f = uRaise.w * 1.34 - clamp((down + 0.6) / 2.0, 0.0, 1.0) - (1.0 - run) * 0.17 - (1.0 - n) * 0.13;
col = mix(col, vec3(0.009) + col * 0.055, smoothstep(0.0, 0.03, f) * (1.0 - seal * 0.6));
}
#endif
if (vRole.y > 1.5 && vRole.y < 2.5 && uInk.x <= 0.0) discard;
if (uInk.x > 0.0 && (paint || kind > 8.5)) {
float run = uInk.x < 1.0 ? gNoise(vec2(vWorld.x * 1.7, 3.0)) * 0.6 + gNoise(vec2(vWorld.x * 5.0, 8.0)) * 0.4 : 0.5;
if (kind > 1.5 && kind < 2.5) run = n;
float th = clamp((down + 0.6) / 2.0, 0.0, 1.0) * 0.8 + run * 0.2;
float f = uInk.x * 1.12 - th;
float done = smoothstep(0.0, 0.035, f);
float lc = sqrt(L);
float s = pow(clamp((lc - 0.04) / (vRole.x > 0.5 ? 0.43 : kind > 1.5 && kind < 2.5 ? 0.72 : 0.78), 0.0, 1.0), 0.62);
vec3 blank = mix(vec3(0.94, 0.87, 0.74), vec3(1.1, 1.06, 0.97), s) * s * s + vec3(0.014, 0.013, 0.011);
if (vRole.y > 1.5 && vRole.y < 2.5) a *= done;
float wet = smoothstep(-0.12, 0.0, f) * (1.0 - done);
col = mix(col, vec3(0.01), wet * 0.85);
if (vRole.y > 0.5 && vRole.y < 1.5) a *= 1.0 - done * smoothstep(-7.2, -6.2, vAux.w);
if (vRole.y > 3.5) { col = mix(col, vec3(0.045, 0.042, 0.04), done); a *= mix(1.0, smoothstep(1.06, 0.94, length((vAux.zw - vec2(0.0, 1.5)) / vec2(1.75, 1.7))), done); }
else if (vRole.y > 2.5) col = mix(col, vec3(1.42, 1.4, 1.35) * mix(0.42, 1.0, smoothstep(0.5, 0.86, lc)) * smoothstep(0.02, 0.5, lc), done);
else if (vRole.y < 1.5) col = mix(col, blank, done * (1.0 - seal));
else col = mix(vec3(0.01), c.rgb * mix(1.0, 1.24, smoothstep(0.1, 0.6, L)), smoothstep(0.0, 0.05, f));
}
float light = mix(1.06, 0.8, clamp(vData.y, 0.0, 1.0));
col *= uTone.rgb * uTone.a * light;
if (vRole.w > 0.5) {
vec3 ray = vWorld - cameraPosition, to = uHero - cameraPosition;
vec3 q = ray * (dot(to, uN) / dot(ray, uN)) - to;
float k = 1.0 - smoothstep(2.3, 4.1, length(vec2(dot(q, uX), dot(q, uU))) + (n - 0.5) * 0.7);
if (ray.y < -0.01) {
vec2 g = cameraPosition.xz - ray.xz * (cameraPosition.y / ray.y);
for (int i = 0; i < ${Pt}; i++) {
if (uSmallR[i].y <= 0.0) continue;
vec4 s = uSmall[i];
vec2 d = g - s.xy;
d -= s.zw * clamp(dot(d, s.zw) / max(1e-4, dot(s.zw, s.zw)), -1.0, 1.0);
k = max(k, uSmallR[i].y * (1.0 - smoothstep(0.1, 1.1, length(d) - uSmallR[i].x + (n - 0.5) * 0.5)));
}
}
a *= mix(1.0, mix(0.46, 0.2, smoothstep(0.03, 0.22, L)), k);
}
#ifndef SOLID
if (uClear.w > 0.0) {
vec3 ray = vWorld - cameraPosition, to = uClear.xyz - cameraPosition;
vec3 q = ray * (dot(to, uN) / dot(ray, uN)) - to;
vec2 o = vec2(dot(q, uX), dot(q, uU));
if (dot(o, o) < 9.5) {
float hair = gNoise(vec2(o.x * 6.5 + o.y * 1.3, o.y * 0.8)) * 0.65 + gNoise(vec2(o.x * 15.0 + o.y * 3.0, o.y * 1.7 + 5.0)) * 0.35;
float d = length(vec2(o.x / 1.75, (o.y + 0.1) / 2.15)) + (hair - 0.5) * 0.62;
float k = smoothstep(1.07, 0.95, d) * uClear.w * (kind > 3.5 && kind < 4.5 ? 0.35 : 1.0);
vec3 f3 = uMask - cameraPosition;
vec3 f = ray * (dot(f3, uN) / dot(ray, uN)) - f3;
k *= smoothstep(0.95, 1.2, length(vec2(dot(f, uX) / 2.6, dot(f, uU) / 3.1))) * (1.0 - 0.8 * seal) * (1.0 - uRaise.w * (1.0 - uInk.x));
col = mix(col, mix(vec3(0.99, 0.81, 0.58), vec3(1.06, 1.02, 0.93), uInk.x) * uTone.a * (0.74 + 0.26 * smoothstep(0.12, 0.5, sqrt(L))), k * 0.9);
}
}
#endif
if (kind < 5.5 || kind > 6.5) col = mix(col, uMistCol, uInk.w * 0.16 * smoothstep(0.35, 1.0, vData.y));
if (uSunk > 0.5) {
vec3 ray = vWorld - cameraPosition;
float h = vWorld.y + (n - 0.5) * 1.4;
vec2 g = cameraPosition.xz - ray.xz * (cameraPosition.y / min(-0.01, ray.y)) - vec2(0.0, -58.0);
float over = ray.y < -0.01 ? smoothstep(22.0, 21.4, length(g) + (n - 0.5) * 0.5) : 0.0;
a *= mix(smoothstep(-9.5, -3.5, h), smoothstep(-0.05, 0.35, h), over);
col = mix(col, mix(uMistCol * 0.8, vec3(0.012), over), smoothstep(mix(-0.5, 1.6, over), mix(-7.0, 0.1, over), h) * 0.9);
}
float away = kind > 1.5 && kind < 2.5 && vData.w < 1.0 && uDripT.z < 0.5 ? uDripT.w : uInk.y;
if (away > 0.0 && kind != 8.0) {
vec2 q = mat2(0.8, 0.6, -0.6, 0.8) * vec2(vWorld.x, dot(vWorld, vec3(0.0, 0.8, -0.6)));
q.x += gNoise(q * 1.7) * 0.35; q.y += gNoise(q * 1.9 + 4.0) * 0.35;
float own = gHash(floor(q / vec2(1.0, 1.25)) + 3.0) * 0.5 + clamp(1.0 - vData.y, 0.0, 1.0) * 0.36 + gNoise(vWorld.xz * 0.4) * 0.14;
float g = away * 1.12 - own;
col = mix(col, vec3(1.0, 0.97, 0.9) * uTone.a, smoothstep(-0.09, 0.0, g) * 0.6);
a *= 1.0 - smoothstep(0.0, 0.012, g);
}
#ifdef SOLID
if (a < 0.5 || (kind < 0.5 && vData.w > 0.9 && vData.w < 1.6 && vAux.w + (n - 0.5) * 1.6 < -4.6)) discard;
#endif
if (a < 0.012) discard;
gl_FragColor = vec4(col, a);
}`,pn=new Map;function mn(t){const e=pn.get(t);if(e)return e;const a=document.createElement("canvas");a.width=a.height=1;const n=new Ds(a);n.colorSpace=Ze,n.anisotropy=zo?1:2,n.needsUpdate=!0,pn.set(t,n);const o=`./assets/summit/${t}${zo}-a.webp`,c=Ns;c.itemStart(o);const s=u=>{const i=new Image;i.src=o,i.decode().then(()=>{n.dispose(),n.image=i,n.needsUpdate=!0,Is(n),c.itemEnd(o)},()=>{u<3?window.setTimeout(()=>s(u+1),900*(u+1)*(u+1)):c.itemEnd(o)})};return s(0),n}const Z0=(t=0,e=0,a=0,n=0)=>({value:new it(t,e,a,n)}),Tt=()=>({value:new s0});function ic(){return{...Bo,tNoise:{value:Qe()},tPaint:{value:mn("giant")},tLand:{value:mn("giant-b")},uBone:{value:Array.from({length:Vn},()=>new gt)},uArm:{value:Array.from({length:rt*2},()=>new it)},uX:Tt(),uU:Tt(),uN:Tt(),uClock:Z0(),uPoseOf:Z0(),uLag:{value:Array.from({length:4},()=>new it)},uMany:Z0(),uBurst:Z0(-1),uDripT:Z0(-1),uCore:Tt(),uClear:Z0(),uMask:Tt(),uHero:Tt(),uSmall:{value:Array.from({length:Pt},()=>new it)},uSmallR:{value:Array.from({length:Pt},()=>new ie)},uFront:{value:new ie},uThread:Z0(),uTop:Z0(0,0,0,1),uPage:Z0(1,1,1,0),uCell:Z0(0,0,.1,.2),uTone:Z0(1,.975,.93,1),uInk:Z0(0,0,1,1),uMistCol:{value:new W(.8,.7,.56)},uShadeK:Z0(),uRaise:Z0(),uCrown:{value:[new it(0,0,-1,1),new it(0,0,-1,1)]},uSunk:{value:0}}}function dn(t,e=!1){return new Oe({defines:e?{SOLID:""}:{},uniforms:{...t},vertexShader:cc,fragmentShader:rc,transparent:!0,depthWrite:e,colorWrite:!e,polygonOffset:e,polygonOffsetFactor:-4,polygonOffsetUnits:-4,side:nt,forceSinglePass:!0,toneMapped:!1})}const lc=.0174,vn=.0165,bt=.0092,He=.0142,Ge=.0122,xo=[800,300],se=[512,716],ko=(se[1]-548)*bt,hn=655*He,jn=[{part:"flat",tip:[828,432],wrist:[838,78],side:-1},{part:"claw",tip:[1318,466],wrist:[1240,82],side:1},{part:"point",tip:[1405,846],wrist:[936,580],side:1}],uc=(t,e)=>{const a=jn[t];return[(a.wrist[0]-a.tip[0])*Ge*a.side*e,(a.tip[1]-a.wrist[1])*Ge]},Ot=.01515,Fe=[1712,388],pt=[(2025-Fe[0])*Ot,(Fe[1]-215)*Ot],Ac=[[428,712],[424,640],[430,560],[424,480],[396,400],[362,310],[326,220],[292,130],[268,50]],P0=(t,e,a)=>{const n=Math.min(1,Math.max(0,(a-t)/(e-t)));return n*n*(3-2*n)},fc=Za.map((t,e)=>{const a=Uint8Array.from(atob(t),c=>c.charCodeAt(0)),[n,o]=(e?ht:[Ht,Ht]).map(c=>Math.ceil(c/un));return(c,s,u,i)=>{const r=(l,A,p)=>Math.min(p-1,Math.max(0,Math.floor(l/un)+A));for(let l=r(s,-1,o);l<=r(i,1,o);l++)for(let A=r(c,-1,n);A<=r(u,1,n);A++){const p=l*n+A;if(a[p>>3]&1<<(p&7))return!0}return!1}});function pc(){const t=[],e=[],a=[],n=[],o=[],c=[],s=K0(90871),u=O0?.6:1,i=(x,b,h,w,g,P,O,R=!0,F=!1)=>{const[$,r0]=R?[Math.max(1,Math.round(x*u)),Math.max(1,Math.round(b*u))]:[x,b],i0=t.length/3;for(let q=0;q<=r0;q++)for(let u0=0;u0<=$;u0++){const[A0,S0]=[u0/$,q/r0],B=O(A0,S0),[L,G]=B.t??[A0,S0];if(t.push(...B.p),P){const t0=P[0]-3+Math.min(1,Math.max(0,L))*(P[2]+6),f0=P[1]-3+Math.min(1,Math.max(0,G))*(P[3]+6);F?e.push(2+t0/ht[0],1-f0/ht[1]):e.push(t0/Ht,1-f0/Ht)}else e.push(L,1-G);a.push(w,h,B.loose??0,g);const U=B.more??[];n.push(U[0]??0,U[1]??0,U[2]??0,U[3]??0)}const n0=$+1;for(let q=0;q<r0;q++)for(let u0=0;u0<$;u0++){const A0=i0+q*n0+u0;if(P&&h!==Be){const[S0,B]=[0,1].map(U=>[A0,A0+1,A0+n0,A0+n0+1].map(t0=>e[t0*2+U])),L=S0[0]>1.5?1:0,G=L?ht:[Ht,Ht];if(!fc[L]((Math.min(...S0)-L*2)*G[0],(1-Math.max(...B))*G[1],(Math.max(...S0)-L*2)*G[0],(1-Math.min(...B))*G[1]))continue}o.push(A0,A0+n0,A0+1,A0+1,A0+n0,A0+n0+1),(h===ft&&w<kt||h===Ie&&g<1)&&c.push(A0,A0+n0,A0+1,A0+1,A0+n0,A0+n0+1)}},r=x=>De[x],l=(x,b,h)=>{const w=De[x];return[w[4]+b*w[6],w[5]+h*w[7]]};i(1,1,Be,Yn,.8,r("blot"),(x,b)=>({p:[x-.5,0,b-.5]}),!1),i(1,1,Be,Zn,.4,r("stroke"),(x,b)=>({p:[x,0,b-.5]}),!1);for(const[x,b,h]of[[Un,.1,1],[Wn,.3,-1]])i(1,1,Be,x,b,r("flat"),(w,g)=>({p:[(w-.5)*h,0,g-.5]}),!1);const A=O0?4:6;for(let x=A-1;x>=0;x--)for(const b of[-1,1]){const h=x/(A-1),w=[b*(3.4+h*1.5),1.9-h*1.7],g=1.18-h*.98+(b>0?.05:0),P=13.8-h*2.6+(b>0?-.7:.4),O=-(.115+.03*h),R=[w[0],w[1],b>0?g:Math.PI-g,b>0?O:-O];i(2,22,Ie,B0,h*.9+(b>0?.05:0),r(`scroll${(x+(b>0?1:0))%3}`),(F,$)=>({p:[(F-.5)*1.85*(b>0?1:-1),$*P,P],more:R}))}const p=O0?18:40,f=(x,b,h)=>{for(let w=x;w<b;w++){const g=w*.618034%1*.9,O=[s()*6.283,8.5+s()*9.5,-4.5+s()*8.5,h?.8+s()*.5:.95+s()*.75];i(2,2,ja,B0,g,r(`sheet${w%6}`),(R,F)=>({p:[R-.5,.5-F,0],more:O}),!1)}};f(0,Math.round(p*.7),!1);const d=(x,b,h,w)=>{for(let g=0;g<x;g++){const P=((g+.5)/x-.5)*h,O=6.5+s()*3.5,[R,F]=[b+(s()-.5)*1.6,.5];i(2,6,Ca,B0,(w?.45:.02)+.33*s(),r("blot"),($,r0)=>({p:[P+($-.5)*O*1.6,R+(.5-r0)*O*.62,F]}),!1)}};d(4,-4.6,15,!0);for(const[x,b,h,w,g,P]of[[-5.6,-2.6,7.2,.62,1,-.12],[-3.4,-4.2,5.4,.5,0,-.05],[-1.5,-4.7,4.8,.55,1,.03],[1.3,-4.6,5.2,.5,1,-.04],[3.1,-4.3,5.6,.62,0,.06],[5.5,-2.7,7.4,.62,1,.12]]){const O=r(g?"stroke":"scroll1"),R=[x,b,-Math.PI/2+P,x>0?.03:-.03];g?i(1,10,Ie,B0,1.1+s()*.8,O,(F,$)=>({p:[(F-.5)*w*(1-$*.35),$*h,h],t:[$,F],more:R})):i(1,10,Ie,B0,1.1+s()*.8,O,(F,$)=>({p:[(F-.5)*w*(1-$*.3),$*h,h],t:[.12+F*.36,.35+$*.65],more:R}))}const z=x=>{const b=new St(Ac.map(([$,r0])=>new s0($,r0,0))),h=b.getLength(),w=new s0,g=new s0,[P,O,R,F]=De.sleeve.slice(4);for(const $ of[0,1])i(14,24,Va,$,x+.3+$*.4,r("sleeve"),(r0,i0)=>{const n0=-175+(1-i0)*(h+175),q=-258+r0*663;b.getPointAt(Math.max(0,n0)/h,w),b.getTangentAt(Math.max(0,Math.min(.999,n0/h)),g);const u0=w.x+Math.min(0,n0)*g.x-g.y*q,A0=w.y+Math.min(0,n0)*g.y+g.x*q,S0=Math.min(1,P0(120,400,q)*P0(420,40,n0)+P0(-130,-258,q)*.9*P0(560,200,n0)+P0(60,-175,n0)*.45)*.95+.04;return{p:[q*He,n0*He,0],t:[(u0-P)/R,(A0-O)/F],loose:S0,more:[h*He/(rt-1)]}})};z(0);const y=x=>{const b=Wa[x];return{r:[b[0],b[1],b[2],b[3]],x:h=>b[4]+h*b[6],y:h=>b[5]+h*b[7]}};for(const[x,b]of[[Xo,-1],[Oo,1]]){const h=y("raised");i(12,13,ft,x,.35+b*.1,h.r,(w,g)=>{const[P,O]=[h.x(w),h.y(g)],R=Math.min(1,P0(400,830,O)*P0(1660,1950,P)+P0(2110,2380,P)*P0(250,420,O)*.5)*1.1+.02,F=(Fe[1]-O)*Ot;return{p:[(P-Fe[0])*Ot*b,F<-2?-2+(F+2)*.62:F,.5+.6*P0(0,1,w)],loose:R}},!0,!0)}i(22,18,ft,B0,1,r("trunk"),(x,b)=>{const[h,w]=l("trunk",x,b),g=(h-xo[0])*lc,P=Math.abs(h-800)/480,O=P0(560,860,w)*.95+P0(.72,1,P)*P0(420,240,w)*.22+P0(420,640,w)*P0(.45,.8,P)*.4+.015;return{p:[g,(xo[1]-w)*vn,1.5*(1-P*P)-.6],loose:O,more:[0,0,0,An]}});{const x=y("trunkWhite");i(18,10,ft,B0,1.5,x.r,(b,h)=>{const[w,g]=[x.x(b),x.y(h)],P=Math.abs(w-1343)/590;return{p:[(w-1343)*Ot,(xo[1]-537)*vn+(657-g)*Ot,1.5*(1-P*P)-.6],loose:P0(560,830,g)*.8+P0(.72,1,P)*.2+.015,more:[0,0,0,fn]}},!0,!0)}i(1,1,ec,B0,0,r("blot"),(x,b)=>({p:[(x-.5)*9,-3.6+(.5-b)*9,1]}),!1);{const[x,b]=[4.5,4.9];i(6,12,Qa,B0,0,null,(h,w)=>({p:[(h-.5)*x*(1-.06*w),-1.7-w*b,1.5-(h-.5)**2*2.4],loose:.05+w*.35,more:[w*b,b]}))}for(const[x,b,h,w,g]of[[-3.2,-1.2,-2.6,-2.2,.16],[-2.5,-2,-.9,-2.4,.1],[3.2,-1.2,2.6,-2.2,.16],[2.5,-2,.9,-2.4,.1]])i(1,30,Ka,B0,s(),null,(P,O)=>({p:[(P-.5)*g*2,O,0],t:[P*2-1,O],more:[x,b,h,w]}));z(1);const M=(x,b)=>1.7*Math.max(0,1-((x-512)/500)**2)*P0(990,560,b)*P0(-60,330,b)-.2,N=(x,b,h,w,g,P,O,R=($,r0)=>[$,r0],F=An)=>i(b,h,ft,w,g,r(x),($,r0)=>{const[i0,n0]=l(x,$,r0),[q,u0]=R(i0,n0);return{p:[(q-se[0])*bt,(se[1]-u0)*bt,P(i0,n0)],loose:O(i0,n0),more:[0,0,0,F]}}),D=(x,b)=>P0(600,1e3,x+(300-b)*.4)*1.25;N("mane",9,6,vt,.21,()=>-1.4,D,(x,b)=>[x+34,b-26+(x-600)*-.1]),N("mane",9,6,vt,.47,()=>-1,D,(x,b)=>[1024-(x-40)*.94,b+30+(x-600)*.12]),N("mane",9,6,vt,.83,()=>-.7,D,(x,b)=>[x-60+(300-b)*.35,b-10-(x-600)*.42]),i(3,3,ft,vt,.5,r("wash"),(x,b)=>({p:[(275+x*470-se[0])*bt,(se[1]-(350+b*450))*bt,-.8],t:[.08+x*.84,.08+b*.84],more:[0,0,0,sc]})),N("face",6,8,$n,.5,(x,b)=>.95*Math.sqrt(Math.max(0,1-((x-512)/150)**2-((b-530)/215)**2))-.5,()=>0,void 0,nc),N("hood",20,20,vt,.6,M,(x,b)=>{const h=Math.hypot((x-512)/470,(b-560)/500);return P0(.72,1.12,h)*.42+D(x,b)*P0(400,200,b)*.75+.02});{const x=y("hoodWhite"),b=.0138;i(14,13,ft,vt,.6,x.r,(h,w)=>{const[g,P]=[x.x(h),x.y(w)],[O,R]=[(g-1344)*b/bt+512,(P-367)*b/bt+548];return{p:[(g-1344)*b,ko+(367-P)*b,M(O,R)],loose:.02+P0(.8,1.1,Math.hypot((g-1344)/270,(P-350)/260))*.25,more:[0,0,0,fn]}},!0,!0)}d(4,-7.6,11,!1);for(const x of[0,1])for(let b=0;b<6;b++)i(1,1,oc,B0,0,y(`crown${b}`).r,(h,w)=>({p:[(h-.448)*(x?1:-1),(.8-w)*1.217,0],more:[x,b]}),!1,!0);jn.forEach((x,b)=>{for(const h of[-1,1]){const w=x.side*h,g=De[x.part],P=Math.hypot(x.wrist[0]-x.tip[0],x.wrist[1]-x.tip[1]);i(8,8,ft,h<0?kt:Xt,.1,r(x.part),(O,R)=>{const[F,$]=[g[4]+O*g[6],g[5]+R*g[7]],r0=((F-x.tip[0])*(x.wrist[0]-x.tip[0])+($-x.tip[1])*(x.wrist[1]-x.tip[1]))/(P*P);return{p:[(F-x.tip[0])*Ge*w,(x.tip[1]-$)*Ge,.8*Math.sin(Math.min(1,Math.max(0,r0))*3.1)],more:[b,P0(.86,1.1,r0)]}})}});const v=O0?26:56;for(let x=0;x<v;x++){const b=[(s()-.5)*15,3.6-s()*9,x/v,.9+s()*.9];i(2,2,Ja,B0,s(),r(`sheet${x%6}`),(h,w)=>({p:[h-.5,.5-w,0],more:b}),!1)}for(let x=0;x<22;x++){const b=[(x&1?1:-1)*(2.7+s()*4.2),1.6-s()*4.8,s()*2.3,1.6+s()*2.8];i(1,4,tc,B0,s(),r("stroke"),(h,w)=>({p:[(h-.5)*.4,-w,0],t:[1-w,h],more:b}),!1)}f(Math.round(p*.7),p,!0);const k=new at;k.setAttribute("position",new y0(t,3)),k.setAttribute("uv",new y0(e,2)),k.setAttribute("aMeta",new y0(a,4)),k.setAttribute("aMore",new y0(n,4)),k.setIndex(o),k.boundingSphere=new Bs(new s0(0,0,-58),80);const S=new at;for(const x of["position","uv","aMeta","aMore"])S.setAttribute(x,k.getAttribute(x));return S.setIndex(c),S.boundingSphere=k.boundingSphere,{all:k,solid:S}}const zt=0,_e=1,Te=2,xn=6.7,wo=1.5,wn=5.4,te=.18,mc=3,dc=1.4,gn=1.7,ee=3.7,oe=1.12,yn=13,vc=6,hc=_s?.24:.29,Le=17,At=20.2,ne=.3,go=23.5,v0=(t,e,a)=>Math.min(a,Math.max(e,t)),C=(t,e,a)=>{const n=v0((a-t)/(e-t),0,1);return n*n*(3-2*n)},et=(t,e,a)=>t+(e-t)*a;class _0{constructor(e=0,a=40,n=9){this.x=e,this.k=a,this.d=n}v=0;step(e,a){for(let n=Math.min(a,.1);n>0;n-=1/90){const o=Math.min(n,.011111111111111112);this.v+=((e-this.x)*this.k-this.v*this.d)*o,this.x+=this.v*o}return this.x}set(e){this.x=e,this.v=0}}const Mn=t=>({side:t,at:new s0,from:new s0,to:new s0,end:new s0,mode:"rest",t:0,long:1,cue:null,next:[],pose:zt,flip:1,roll:new _0(0,60,9),squash:new _0(1,420,17),wrist:new s0,was:new s0,vel:new s0,lagX:new _0(0,30,5),lagY:new _0(0,30,5),shoulder:new s0,lifted:new _0(0,50,11),raise:0,angle:new _0(-1,90,13),palm:new s0,aim:new s0,near:0,crown:-1,force:1});function xc(t){const{b:e,game:a}=t,n=ic(),o=e.track(dn(n)),{all:c,solid:s}=pc(),u=new V0(e.track(c),o),i=new V0(e.track(s),e.track(dn(n,!0)));i.frustumCulled=!1,i.renderOrder=-1.4,i.name="giant-near",u.add(i),u.frustumCulled=!1,u.renderOrder=-1.5,u.name="giant",e.group.add(u);const r=n.uX.value,l=n.uU.value,A=n.uN.value,p=new gt,f=new gt,d=new je(0,0,0,"YXZ"),[z,y,M,N]=[new s0,new s0,new s0,new s0],D=new s0(1,1,1),v=new fe,k=n.uBone.value,S=[Mn(-1),Mn(1)],x=[kt,Xt],b=[Un,Wn],h=[Xo,Oo],w=new s0(0,0,-50);let g=c0.phase===5?"gone":"none",P=0,O=0,R=0;const F=new _0(0,9,6),$=new _0(-66,16,8),r0=new _0(6,14,7.5),i0=new _0(0,14,6),n0=new _0(0,70,9),q=new _0(0,10,5.5),u0=new _0(0,12,5.5),A0=new _0(.05,14,5.8),S0=new _0(0,9,5),B=[new _0(0,22,4.4),new _0(0,22,4.4),new _0(0,26,4.2),new _0(0,26,4.2)],L=new _0(0,5,4.4),G=new _0(0,2.6,3.2);let U=1,t0=0,f0=0,h0=0,H=0,E=-1,T=0,_=0,K=0,e0=0,o0=-1,l0=-1,p0=0,w0=0,M0="",F0=!0;const[Q0,Nt,C0]=[new s0,new s0,new s0],It=[0,0],de=[0,0],$0={from:new s0,to:new s0,wide:1,ink:0},U0=(m,X)=>1-Math.exp(-m*X),Vt=(m,X,j,J,Y,Q,a0)=>(d.set(J,j,Y),f.compose(z.set(0,0,0),v.setFromEuler(d),D.set(Q,a0,1)),k[m].copy(p).multiply(f).setPosition(X)),$o=(m,X)=>{const j=c0.worn>0;let J=v0(w.x+m.side*(j?10.8:9.9),-Le,Le),Y=w.z-(j?5.6:4.4);const Q=Math.hypot(J-V.x,Y-V.z);Q>At&&(J=V.x+(J-V.x)*At/Q,Y=V.z+(Y-V.z)*At/Q);let a0=0;return Math.abs(J-w.x)<5.4&&Y>w.z-6.5&&(J=w.x+m.side*8.2,Y=w.z-6.6,a0=1.3),X.set(J,0,Y),a0},Uo=(m,X)=>{const j=Math.hypot(X.x-V.x,X.z-V.z);if(j>At&&X.set(V.x+(X.x-V.x)*At/j,0,V.z+(X.z-V.z)*At/j),X.z=Math.min(X.z,w.z+1.2),X.z<w.z-5.4)return;const J=4.7,Y=X.x-w.x;if(Math.abs(Y)>=J)return;const Q=Math.abs(Y)>1.5?Math.sign(Y):m.side,a0=w.x+Q*J;Math.abs(a0)<=Le&&Math.hypot(a0-V.x,X.z-V.z)<At+.5?X.x=a0:X.z=Math.max(V.z-At,w.z-5.4)},Wo=(m,X)=>{X.z<w.z-5.8||Math.abs(X.x-w.x)>9||((X.x-w.x)*m.side<5.2&&(X.x=w.x+m.side*5.2),(Math.abs(X.x)>Le||Math.hypot(X.x-V.x,X.z-V.z)>At+.5)&&(X.z=Math.max(V.z-At,w.z-5.8)))},es=(m,X,j)=>{m.cue=X,m.mode="act",m.t=0,m.long=Math.max(te+.02,j),m.from.copy(m.at),m.pose=X.act==="press"||X.act==="sweep"?zt:X.act==="write"?Te:_e;const J=X.x-w.x;m.flip=m.pose===Te&&Math.abs(J)<9?-1:1},ve=(m,X)=>{m.mode="step",m.t=0,m.long=X,m.from.copy(m.at),m.cue=null},os=(m,X)=>{m.crown=0,m.force=X,n0.v-=5.2*X,_=Math.max(_,X),m.squash.v-=5*X,m.lagY.v+=9*X,A0.v+=.9*X,S0.v-=m.side*.5*X,Ts({x:m.at.x,z:m.at.z,size:1.6+2*X,kind:"splash"})},ns=m=>{for(;c0.hands.length;){const X=c0.hands.shift(),j=Y=>Y.mode!=="act"&&Y.mode!=="run"&&!Y.next.length;let J=X.side?S[X.side<0?0:1]:null;if(J&&X.act==="write"&&(X.x-w.x)*J.side<-1.5&&j(S[J.side<0?1:0])&&(J=S[J.side<0?1:0]),!J){const Y=X.x===w.x?S[Math.floor(R*7)&1]:X.x<F.x?S[0]:S[1],Q=Y===S[0]?S[1]:S[0];J=j(Y)||!j(Q)?Y:Q}J.next.length<3&&J.next.push({cue:X,due:m+X.warn})}for(const X of S){const j=X.next[0];if(!j||X.mode==="act"||X.mode==="run")continue;X.next.shift();const J=j.due-m;J>.05&&!j.cue.off&&es(X,j.cue,J)}},Yo=m=>{const X=a.camera;M.copy(m.shoulder).addScaledVector(l,.5).sub(z.setFromMatrixPosition(X.matrixWorld));const j=.64*Math.tan(X.fov*Math.PI/360)*-M.dot(A)-M.dot(l);return Math.asin(v0(j/(oe*Math.hypot(pt[0],pt[1])),-.9,.95))-Math.atan2(pt[1],pt[0])},ss=(m,X)=>{const j=Math.abs(m.at.x-C0.x);if(j>6.4)return X;z.setFromMatrixPosition(a.camera.matrixWorld),M.set(m.at.x,X,m.at.z).sub(z);const J=M.dot(A);M.multiplyScalar(y.copy(C0).sub(z).dot(A)/J);const Y=M.dot(l)-y.dot(l)+5.4+C(4,6.4,j)*5;return Y>0?Math.max(.15,X-Y/l.y):X},to=(m,X,j)=>{m.t+=X,m.mode==="act"&&m.cue?.off&&ve(m,.7);const J=v0(m.t/m.long,0,1);let Y=0;switch(m.mode){case"rest":{const Q=$o(m,y);m.lifted.step(Q,X);const a0=Math.hypot(y.x-m.at.x,y.z-m.at.z);if(Q>0||m.lifted.x>.2)m.at.x+=(y.x-m.at.x)*U0(3.5,X),m.at.z+=(y.z-m.at.z)*U0(3.5,X),m.pose=_e,Y=m.lifted.x+Math.sin(R*1.3+m.side)*.2;else if(a0>2.3||m.pose===_e&&m.t>.8||m.pose===Te)m.pose=zt,ve(m,v0(.38+a0*.05,.4,.8));else if(m.side>0&&!(c0.worn>0)){const b0=R*2.1,z0=C(.1,.4,R*.23%1)*C(1,.8,R*.23%1);m.at.x+=Math.cos(b0)*1.1*z0*X,m.at.z+=Math.sin(b0*1.7)*.8*z0*X,Y=(1-z0)*.22}break}case"step":{$o(m,m.to);const Q=C(0,1,J);m.at.lerpVectors(m.from,m.to,Q),Y=et(m.from.y,0,Q)+Math.sin(Math.PI*Math.pow(J,.8))*(.9+m.long*1.2),J>=1&&(m.mode="rest",m.t=0,Y=0,m.squash.v-=1.6);break}case"act":{const Q=m.cue,a0=m.long-te,b0=Math.min(m.t,a0)/a0;if(m.t<=a0&&(m.to.set(Q.x,0,Q.z),Q.act==="write"&&Wo(m,m.to),Uo(m,m.to)),m.aim.copy(m.to),m.near=b0*b0,Q.act!=="write"&&(a0>.28||Q.act==="raise")){const z0=v0(m.t/Math.min(.62,a0*.5),0,1);if(m.raise=C(.3,.72,z0),m.angle.step(et(-1.05,Math.min(Yo(m),v0(.2+(m.to.x-F.x)*m.side*.012,.08,.34)),C(.1,.8,z0))+.05*b0+Math.sin(j*43)*.004*m.near,X),M.copy(m.palm).addScaledVector(l,-1.6),m.at.lerpVectors(m.from,M,1-Math.pow(1-z0,2.2)),Q.act==="raise"){Y=m.at.y,m.t>=m.long&&ve(m,.7);break}if(m.t>a0){const H0=v0((m.t-a0)/te,0,1);m.raise=1-C(.02,.3,H0),m.at.lerpVectors(M,m.to,H0*H0)}Y=m.at.y}else{const z0=1.6+Math.min(2,a0),H0=C(0,.62,b0);m.at.x=et(m.from.x,m.to.x,H0),m.at.z=et(m.from.z,m.to.z-1.6*C(.3,.9,b0),H0);const x0=1-Math.pow(1-v0(b0/.6,0,1),3);if(Y=et(m.from.y,z0,x0)+.5*C(.55,1,b0),m.t>a0){const J0=v0((m.t-a0)/te,0,1);m.at.z=et(m.to.z-1.6,m.to.z,J0),m.at.x=m.to.x,Y=(z0+.5)*(1-J0*J0)}}m.t>=m.long&&(m.at.copy(m.to),Y=0,m.end.set(Q.x2??Q.x,0,Q.z2??Q.z),os(m,Q.act==="slam"?1:Q.act==="press"?.8:Q.act==="sweep"?.5:.3),m.from.copy(m.at),m.mode=Q.run&&Q.run>0&&(Q.act==="write"||Q.act==="sweep")?"run":"hold",m.t=0,m.long=m.mode==="run"?Q.run:.5,m.mode==="run"&&($0.from.copy(m.at),$0.wide=Q.act==="sweep"?5.4:1.3));break}case"run":{const Q=m.cue;z.lerpVectors(m.from,m.end,Q.act==="sweep"?C(0,1,J)*.7+J*.3:J),Q.act==="write"&&Wo(m,z),Uo(m,z),m.at.x+=(z.x-m.at.x)*U0(26,X),m.at.z+=(z.z-m.at.z)*U0(26,X),Y=Q.act==="sweep"?.35*Math.sin(Math.PI*J):.06+.1*Math.sin(m.t*19),_=Math.max(_,.25),$0.to.copy(m.at),$0.ink=.86,J>=1&&(m.mode="hold",m.t=0,m.long=.3);break}case"hold":J>=1&&ve(m,.75);break}m.at.y=m.raise>.02?Y:ss(m,Y)},as=()=>{let m=0;const X=(j,J,Y,Q,a0,b0)=>{m>=Pt||Math.hypot(j-w.x,J-w.z+3)>17||(n.uSmall.value[m].set(j,J,Y,Q),n.uSmallR.value[m++].set(a0,v0(b0,0,1)))};for(const j of Ls)j.mesh.renderOrder>0&&X(j.x,j.z,0,0,j.radius,j.dead?0:Math.min((j.total-j.left)/.2,1));for(const j of Es){if(!j.active||j.mesh.renderOrder<0)continue;const{uFriend:J,uMode:Y,uSize:Q}=j.mat.uniforms;if(J.value>0)continue;const[a0,b0]=[Q.value.x,Q.value.y],z0=j.mesh.position,H0=j.mesh.rotation.y,x0=Math.min(j.age/.2,j.fadeAt>=0?0:(j.duration-j.age)/.16);Y.value>1.5?X(z0.x,z0.z,Math.sin(H0)*Math.max(0,b0-a0),Math.cos(H0)*Math.max(0,b0-a0),a0,x0):Y.value>.5?X(z0.x+Math.sin(H0)*a0*.55,z0.z+Math.cos(H0)*a0*.55,Math.sin(H0)*a0*.2,Math.cos(H0)*a0*.2,a0*.6,x0):X(z0.x,z0.z,0,0,a0,x0)}for(;m<Pt;m++)n.uSmallR.value[m].set(0,0)},jt=new Hs,W0=Array.from({length:25},()=>new s0),cs=(m,X)=>{const[j,J,Y,Q]=[jt.v0,jt.v1,jt.v2,jt.v3];Q.copy(X.shoulder),j.copy(X.wrist).addScaledVector(l,-.35);const a0=j.distanceTo(Q),b0=v0((hn-a0)*.25,0,1.1)+.5;J.copy(j).addScaledVector(l,a0*.36).addScaledVector(r,X.side*b0*.95),Y.copy(Q).addScaledVector(r,X.side*(b0*.95+a0*.16)).addScaledVector(l,-a0*.12+b0*.12);let z0=0;for(let R0=0;R0<W0.length;R0++)jt.getPoint(R0/(W0.length-1),W0[R0]),R0&&(z0+=W0[R0].distanceTo(W0[R0-1]));const H0=Math.max(z0,hn*.55)/(rt-1);let[x0,J0]=[0,0];for(let R0=0;R0<rt;R0++){const xe=R0*H0;for(;x0<W0.length-2&&J0+W0[x0+1].distanceTo(W0[x0])<xe;)J0+=W0[x0+1].distanceTo(W0[x0++]);const oo=W0[x0+1].distanceTo(W0[x0]),no=Math.min(1+R0*.02,(xe-J0)/Math.max(1e-4,oo));M.lerpVectors(W0[x0],W0[x0+1],no),n.uArm.value[m*rt+R0].set(M.x,M.y,M.z,1)}},he=(m,X,j,J)=>{M.copy(m.shoulder).addScaledVector(r,m.side*J).addScaledVector(l,-8.6),m.at.lerp(M,U0(j,X))},eo=[!1,!1],rs=()=>{g="come",P=0,o0=l0=-1,f0=t0=T=h0=H=0,E=-1,M0="",n.uInk.value.y=0;for(const m of S)m.mode="rest",m.next.length=0,m.cue=null,m.pose=_e,m.at.set(w.x+m.side*7,-9,V.z-go),m.t=0,m.raise=0,m.crown=-1,eo[m.side<0?0:1]=!1};e.updaters.push((m,X,j)=>{const J=a.player?.actor?.root?.position;w.copy(J??j).setY(0);const{phase:Y}=c0;if(Y!==O&&(Y>=1&&Y<=3&&g!=="here"&&g!=="come"&&rs(),Y===0&&(g==="here"||g==="come"||g==="die")&&(g="sink",P=0),Y===4&&(g==="here"||g==="come")&&(g="die",P=0),Y===5&&(g="gone"),Y===0&&g==="gone"&&(g="none"),O=Y),g==="gone"||g==="none"&&w.z>-14){u.visible=!1;return}u.visible=!0;const Q=g==="come"&&(c0.hurry||Y>1);P+=m*(Q?mc:1);const a0=g==="die"?P/wn:0,b0=g==="die"?1-C(0,.18,a0):1,z0=c0.worn>0&&g==="here"?1:0;R+=m*b0*(z0?.55:1);const H0=a.camera,x0=H0.matrixWorld.elements;r.set(x0[0],x0[1],x0[2]),l.set(x0[4],x0[5],x0[6]),A.set(x0[8],x0[9],x0[10]),p.makeBasis(r,l,A),F0&&(F.set(w.x*.85),$.set(w.z-yn)),g==="none"?(F.set(V.x+w.x*.3),$.set(V.z-27)):(F.step(w.x*.85,m),$.step(w.z-yn,m),$.x=v0($.x,w.z-16,w.z-10));const J0=$.x+vc,R0=(1-2*hc)*Math.tan(H0.fov*Math.PI/360),[xe,oo]=[l.y*R0-A.y,l.z*R0-A.z],no=x0[13],is=x0[14],Zo=v0(no+xe*(J0-is)/oo,4.2,9);F0&&r0.set(Zo),r0.step(Zo,m);const ct=S.find(I=>I.mode==="act"||I.mode==="run");i0.step(ct?v0((ct.at.x-F.x)*.13,-1.7,1.7):0,m),n0.step(ct&&ct.mode==="act"&&ct.t<ct.long-te?.55:0,m),q.step(z0,m);const we=Math.sin(R*(z0?1.9:.95))*b0;z.set(x0[12],x0[13],x0[14]),y.set(F.x,r0.x,J0).sub(z),M.set(c0.core.x,2,c0.core.z).sub(z),M.multiplyScalar(y.dot(A)/M.dot(A)).sub(y);const[ge,ls]=[M.dot(r),M.dot(l)];Math.abs(ge)>(ge*U>0?1.6:0)&&(U=ge>0?-1:1);const us=g==="here"&&c0.core.up?C(5,3.4,Math.abs(ls)):0;G.step(us*U*v0(5.2-Math.abs(ge),0,5),m);const N0=N.set(F.x+i0.x+G.x*.7+Math.sin(R*.31)*.25,r0.x,J0);N0.addScaledVector(l,-ne+n0.x-q.x*1.15+we*.1+Math.sin(R*.43)*.08);let Kt=-i0.x*.035-G.x*.03+Math.sin(R*.37)*.014,[so,ye]=[1,0],Vo=1;const ao=M.set(F.x,-7.5,V.z-go);if(g==="come"){const I=C(.85,2,P),k0=C(1.75,3.25,P),Y0=C(5.15,5.95,P);so=Math.max(k0,Y0);const ro=et(-7.5+9.2*I,N0.y+.9*(1-Y0),k0);N0.z=et(ao.z,N0.z-3.4*(1-Y0),k0),N0.y=ro+.25*Math.sin(P*2.6)*I*(1-Y0),Kt+=Math.sin(P*2.1)*.035*I*(1-Y0),n0.v-=m*9*C(5.2,5.5,P)*C(5.8,5.5,P),P>=xn&&(g="here")}else if(g==="sink")ye=C(0,wo,P),N0.lerp(ao,ye),N0.y-=3*ye,P>=wo&&(g="none",P=0);else if(g==="die"){const I=C(0,.85,P)*C(2.1,1.45,P),k0=C(1.5,2.3,P),Y0=C(1.9,4.9,P);N0.lerp(ao,Y0),N0.y+=1.7*I-1.1*k0-5*Y0*Y0,N0.z-=1.5*I,Vo=1-.16*C(2,4.4,P),Kt+=.05*k0+.06*Y0,P>=wn&&(g="gone")}g==="none"&&N0.set(V.x+w.x*.3,-6,V.z-go-1);const As=g==="come"?3.6-N0.y:g==="die"?C(.5,2.1,P):g==="none"?9.6:0;n.uSunk.value=g==="here"||g==="come"&&P>5.95?0:1;const Me=g==="here"?1:0;(F0||g==="none")&&Q0.copy(N0),m>0&&(M.copy(N0).sub(Q0).divideScalar(m).clampLength(0,30),B[0].step(v0(-M.dot(r)*.16,-1.6,1.6),m),B[1].step(v0(-M.dot(l)*.14,-1.4,1.4),m)),Q0.copy(N0),Vt(B0,N0,u0.x*.16,.02+q.x*.1,Kt,1,Vo);const fs=ct?et(w.x,ct.at.x,.55):w.x;u0.step(v0((fs-N0.x)/9*1.1+Math.sin(R*.29)*.1,-.52,.52)*b0,m);let be=.03+v0((w.z-J0-6)*.03,-.05,.12)+(ct?.08:0)+q.x*.5+we*.012;g==="come"&&(be=et(.32,.02,C(1.4,3.1,P))+.16*C(5.1,5.5,P)*C(6.5,5.8,P)),g==="die"&&(be=-.34*C(0,.7,P)*C(1.75,1.45,P)+1*C(1.5,2.1,P)),E>=0&&(be+=.62*C(0,1.1,E)*C(ee,2.4,E)-.16*C(3.1,ee,E)*C(ee+2.5,ee+.6,E)),A0.step(be,m),S0.step(Math.sin(R*.23+1)*.05-u0.x*.14+(ct?ct.side*.03:0)+q.x*.12,m),C0.set(0,ne-ko,.5).applyMatrix4(k[B0]).addScaledVector(r,G.x*.3).addScaledVector(l,-q.x*.7-(g==="die"?1.5*C(1.55,2.3,P):0)),(F0||g==="none")&&Nt.copy(C0),m>0&&(M.copy(C0).sub(Nt).divideScalar(m).clampLength(0,30),B[2].step(v0(-M.dot(r)*.2-u0.v*.8,-1.8,1.8),m),B[3].step(v0(-M.dot(l)*.18+A0.v*.6,-1.6,1.6),m)),Nt.copy(C0),Vt(vt,C0,u0.x,A0.x,S0.x+Kt,1,1),Vt($n,C0.addScaledVector(r,u0.x*.45).addScaledVector(l,-A0.x*.5-(g==="die"?.5*C(1.6,2.2,P):0)),u0.x*1.15,A0.x*1.1,S0.x*1.1+Kt,1,1),Me||g==="come"&&P>1.8?ns(X):g!=="come"&&(c0.hands.length=0),S.some(I=>I.mode==="run")||($0.ink=Math.max(0,$0.ink-m*(.25+$0.ink*.6))),S.forEach((I,k0)=>{if((g!=="here"||I.mode!=="act")&&(I.raise*=Math.exp(-13*m)),I.raise<.01&&(I.raise=0),g==="come")I.mode==="act"||I.mode==="run"||I.mode==="hold"?(eo[k0]=!0,I.long=I.mode==="hold"?9:I.long,to(I,m,X)):eo[k0]?to(I,m,X):(he(I,m,14,2.2),I.pose=zt,P>(k0?3.75:2.95)&&!I.next.length&&!c0.hurry&&I.next.push({cue:{act:"slam",side:I.side,x:w.x+I.side*10,z:w.z-8,warn:.65},due:X+.65})),P>xn-.1&&I.mode==="hold"&&(I.mode="rest",I.t=I.side<0?2:0);else if(g==="die"){I.next.length=0,I.cue=null;const Qo=C(.05,.75,P),gs=C(1.35,2,P);I.raise=C(.25,.6,Qo)*(1-C(1.85,2.2,P)),I.angle.step(et(-1,Math.min(Yo(I),.3),Qo)-1.5*gs+Math.sin(R*3+k0)*.02,m),I.pose=zt,P<1.9?I.at.lerp(M.copy(I.palm).addScaledVector(l,-1.6),U0(7,m)):he(I,m,7,1.8)}else g==="sink"?(I.next.length=0,I.cue=null,I.pose=I.at.y>.5?I.pose:zt,he(I,m,3.5,2.4)):g==="here"?to(I,m,X):he(I,m,30,2);F0&&I.was.copy(I.at),m>0&&I.vel.copy(I.at).sub(I.was).divideScalar(m).clampLength(0,60),I.was.copy(I.at),I.squash.step(1,m);const Y0=v0(I.at.y/5,0,1),[ro,ds]=[v0(I.vel.x*.022,-.4,.4),I.pose===zt?-I.side*.1:I.side*.12];I.roll.step(ds-ro+Y0*I.side*.16+(z0?I.side*-.12:0),m);const vs=1+.12*Y0;Vt(x[k0],I.at,0,-Y0*.5,I.roll.x,(I.pose===Te?I.flip:1)*(1+(1-I.squash.x)*.5),v0(I.squash.x,.7,1.2)*vs);const[hs,xs]=uc(I.pose,I.side);y.set(hs,xs,.3).applyMatrix4(k[x[k0]]),F0&&I.wrist.copy(y),I.wrist.lerp(y,U0(38,m));const Ko=Math.max(v0(I.at.y/6,0,1),I.raise);I.shoulder.set(I.side*(4.9+Ko*.5),.35+Ko*1.1-q.x*.9+we*.12,-.4).applyMatrix4(k[B0]);const ws=(I.at.x-N0.x)*I.side;(I.raise===0||I.raise>.9||I.mode==="act")&&(de[k0]=ws<(de[k0]?6.6:5.6)&&I.at.y>-1?1:0),cs(k0,I);const Ct=I.angle.x;Vt(h[k0],M.copy(I.shoulder).addScaledVector(l,.5*I.raise).addScaledVector(A,.6),0,0,Ct*I.side,oe,oe),I.raise===0&&I.mode!=="act"&&g!=="die"&&I.angle.set(-1.05),I.palm.copy(M).addScaledVector(r,I.side*oe*(pt[0]*Math.cos(Ct)-pt[1]*Math.sin(Ct))).addScaledVector(l,oe*(pt[0]*Math.sin(Ct)+pt[1]*Math.cos(Ct))),I.crown>=0&&(I.crown=I.crown>.7?-1:I.crown+m),(I.crown===0||I.crown===m)&&n.uCrown.value[k0].set(I.at.x,I.at.z+.7,0,5.6+5.2*I.force),n.uCrown.value[k0].z=I.crown,I.lagX.step(v0(-I.vel.x*.13,-2.6,2.6),m),I.lagY.step(v0(-(I.vel.y*l.y+I.vel.z*l.z)*.1,-2.4,2.4),m),n.uLag.value[2+k0].set(I.lagX.x,I.lagY.x,0,0);const ke=Math.max(0,I.at.y),io=I.raise>.02&&g!=="die",lo=io?1.75-.6*I.near:1+Math.min(4,ke)*.09;io?M.copy(I.aim):M.set(I.at.x+.35+ke*.42,0,I.at.z-ke*.12),k[b[k0]].makeScale(6.2*lo,1,7.4*lo).setPosition(M.x,.03,M.z-2.2*lo+.3),It[k0]=g==="none"||I.at.y<-1.5?0:w0*(io?.14+.5*I.near:.62*(1-.62*v0(ke/7,0,1)))}),n.uFront.value.set(de[0],de[1]),y.copy($0.to).sub($0.from).setY(0);const co=Math.max(.01,y.length());y.divideScalar(co),k[Zn].set(y.x*(co+1.2),0,-y.z*$0.wide,$0.from.x-y.x*.6,0,1,0,.03,y.z*(co+1.2),0,y.x*$0.wide,$0.from.z-y.z*.6,0,0,0,1),n.uLag.value[0].set(B[0].x,B[1].x,0,0),n.uLag.value[1].set(B[2].x,B[3].x,0,0);const ps=g==="here"||g==="come"?1:0;t0+=((Y>=2&&(Me||g==="die")?1:0)-t0)*U0(Y>=2?.95:3,m),Y===3&&g==="here"?(E<0&&(E=0,l0=0),E+=m,h0=v0(E/dc,0,1),f0=v0((E-gn)/(ee-gn),0,1)):Y<3&&(E=-1,g==="here"&&(h0=Math.max(0,h0-m*2),f0=Math.max(0,f0-m*2))),H=g==="none"?0:g==="come"?Q?C(2.2,3.4,P):C(5.7,6.4,P):g==="die"?C(2.15,1.7,P):Math.min(1,H+m*2),n.uRaise.value.set(S[0].raise,S[1].raise,H,h0),e0+=(([.06,.42,1,.8,.9,0][Y]??0)*(g==="none"?0:1)-e0)*U0(.9,m),K+=m*b0*([.1,.13,.5,.26,.1,0][Y]??.1),p0+=((g==="none"?1:ps*(.7+.3*Math.min(1,t0*1.4))*C(4.9,5.6,g==="come"?P:9))-p0)*U0(2.6,m),g==="come"&&P<3&&(p0=1+.35*C(.2,.9,P)-1.35*C(1.9,2.8,P)),_*=Math.exp(-4.2*m);const Qt=Me&&c0.page&&Y<3?c0.page:null;if(Qt&&(Qt.land===M0||T<.03)){if(Qt.land!==M0){M0=Qt.land;const k0=Math.max(0,Ya.indexOf(M0));n.uCell.value.set(k0%4*Ne[0]/ht[0],1-(k0<4?1:2)*Ne[1]/ht[1],Ne[0]/ht[0],Ne[1]/ht[1])}const I=new W(Qt.color);n.uPage.value.set(I.r,I.g,I.b,1),T=Math.min(1,T+m/.75)}else T=Math.max(0,T-m/.28);g==="come"&&o0<0&&P>1.75&&(o0=l0=0),g==="come"&&P>2.7&&P<3&&l0>1&&(l0=.2),g==="die"&&P>1.7&&(o0<0||o0>6)&&(o0=0),E>1.6&&E<1.8&&l0>1.5&&(l0=.3),o0>=0&&(o0+=m),l0>=0&&(l0+=m),g==="die"?n.uBurst.value.set(o0,.7,1.5,2.4):n.uBurst.value.set(o0,0,0,-1.1),n.uDripT.value.set(l0,p0,g==="none"||g==="come"&&P<2.9?1:0,As),n.uMany.value.set(e0,K,t0,C(0,1,T));const ms=w.z<c0.core.z+.8&&Math.abs(w.x-c0.core.x)<7;g==="die"&&L.set(L.x*Math.exp(-7*m)),L.step(Me&&c0.core.up&&b0>.5&&!ms?1:0,m),n.uThread.value.set(v0(L.x,0,1),.3+.25*Math.sin(R*.8),0,0),n.uHero.value.set(w.x,1,w.z),n.uCore.value.set(c0.core.x,c0.core.up||L.x>.02?1.9:-1,c0.core.z);const ut=n.uClear.value,ze=Math.hypot(c0.core.x-ut.x,c0.core.z-ut.z)>4;ze&&ut.w<.08?ut.set(c0.core.x,1.9,c0.core.z,0):ze||(ut.x+=(c0.core.x-ut.x)*U0(24,m),ut.z+=(c0.core.z-ut.z)*U0(24,m)),ut.w+=((c0.core.up&&!ze?1:0)-ut.w)*U0(ze?22:9,m),n.uInk.value.set(f0,g==="die"?.75*C(1.75,3.7,P)+.25*C(3.5,4.6,P):g==="sink"?C(.5,wo,P)*.8:0,1,g==="none"?1:g==="die"?1-.8*a0:et(1.5,.95,so)),n.uPoseOf.value.set(S[0].pose,S[1].pose,g==="none"||g==="come"&&P<1.5?0:1,g==="none"?0:1),n.uTop.value.set(N0.x+l.x*ne+r.x*G.x*.3,N0.y+l.y*ne,N0.z+l.z*ne,9),n.uMask.value.copy(C0).addScaledVector(l,ko),as(),w0+=((g==="none"?0:1)*(g==="die"?1-a0:1)-w0)*U0(3,m),M.copy(N0).addScaledVector(l,-6.3),z.setFromMatrixPosition(H0.matrixWorld),y.copy(M).sub(z);const jo=y.y<-1?-z.y/y.y:1;k[Yn].makeScale(17.5,1,8.5).setPosition(z.x+y.x*jo,.03,z.z+y.z*jo-1.2),n.uShadeK.value.set(It[0],It[1],.42*w0*so*(1-ye)*(g==="die"?C(2.6,1.6,P):1),g==="here"||g==="die"?$0.ink:0),n.uClock.value.set(R,we,_,Math.min(w.z,c0.core.up?c0.core.z:0)-3),F0=!1})}const m0=(t=0,e=0,a=0)=>new s0(t,e,a),Gt=Math.PI*2;function Kn(t){const e=new at;return e.setAttribute("position",new y0(t,3)),e.setAttribute("normal",new y0(t.map((a,n)=>n%3===1?1:0),3)),e}function Ut(t,e){const a=new St(t.map(([i,r])=>new s0(i,r,0))),n=4+t.length*2,o=[],c=new s0,s=new s0;let u=null;for(let i=0;i<=n;i++){const r=i/n;a.getPoint(r,c),a.getTangent(r,s);const l=e/2*(.2+.8*Math.pow(Math.max(0,Math.sin((r*.88+.12)*Math.PI)),.7)),A=[c.x-s.y*l,c.y+s.x*l,c.x+s.y*l,c.y-s.x*l];u&&o.push(u[0],u[1],0,u[2],u[3],0,A[2],A[3],0,u[0],u[1],0,A[2],A[3],0,A[0],A[1],0),u=A}return Kn(o)}const wc=()=>({paper:new lt(200),wood:new lt(200),line:new lt(200),rock:new lt(200),leaf:new lt(200)}),Po=(t,e)=>t>-36&&t<-9&&e>2.8;class So extends lt{constructor(e,a){super(e),this.high=a}push(e,a){e.computeBoundingBox();const{min:n,max:o}=e.boundingBox;Po((n.z+o.z)/2,o.y)?this.high.push(e,0):super.push(e,a)}}function $e(t,e){const a=t.getAttribute("position"),[n,o,c]=[m0(),m0(),m0()],s=[],u=new Map,i=A=>`${Math.round(a.getX(A)*500)},${Math.round(a.getY(A)*500)},${Math.round(a.getZ(A)*500)}`;for(let A=0;A+2<a.count;A+=3){n.fromBufferAttribute(a,A),o.fromBufferAttribute(a,A+1).sub(n),c.fromBufferAttribute(a,A+2).sub(n),s.push(o.clone().cross(c));for(let p=0;p<3;p++){const f=u.get(i(A+p));f?f.push(A/3):u.set(i(A+p),[A/3])}}const r=s.map(A=>A.clone().normalize()),l=new Float32Array(a.count*3);for(let A=0;A<a.count;A++){const p=r[Math.floor(A/3)];n.set(0,0,0);for(const f of u.get(i(A)))r[f].dot(p)>Math.cos(e)&&n.add(s[f]);n.normalize().toArray(l,A*3)}return t.setAttribute("normal",new Ae(l,3)),t}function Do(t,e=3,a=!1,n=8){const o=K0(t),c=Array.from({length:n},(h,w)=>(w+(o()-.5)*.62)/n*Gt),[s,u]=[.1+o()*.12,o()*Gt],i=c.map(h=>(.88+o()*.3)*(1+s*Math.cos(2*(h-u)))),r=[Math.floor(o()*n)];r.push((r[0]+3+Math.floor(o()*3))%n);for(const h of r)i[h]*=.7;const[l,A]=[(o()-.5)*.24,(o()-.5)*.24].map(h=>h*(a?.4:1)),p=[],f=[0];for(let h=1;h<e;h++)f.push(a?1-Math.pow(1-h/e,1.5)*(.46+o()*.1):(h+(o()-.5)*.5)/e);f.push(1);let d=i.map(h=>h*(1+o()*.16)),[z,y]=[0,0];const M=(h,w,g,P=.03)=>{p.push({dark:g,p:w.map((O,R)=>{const[F,$]=[z+Math.cos(c[R])*O,y+Math.sin(c[R])*O];return m0(F,h<=0?0:Math.max(.05,h+(F*l+$*A)*Math.min(1,h)+(o()-.5)*P*(a?.8:2)),$)})})};for(let h=0;h<e;h++){const[w,g]=[f[h]*1.98,f[h+1]*1.98],P=(.1+o()*.06)*(a?.3:1);M(w+(h?.02:0),d,h?.42:.6);const O=d.map(F=>F*(.95+o()*.07));if(M(g-P,O,1.02,.05),(a?h===e-1:h>0)&&M(g,O.map(F=>F*(.86+o()*.06)),1.1,.04),h===e-1)break;const R=o()*Gt;z+=Math.cos(R)*.07,y+=Math.sin(R)*.07,d=O.map((F,$)=>F*(.86-.17*Math.max(0,Math.cos(c[$]-R+Math.PI))-o()*.12))}const N=[],D=[],v=(h,w)=>{N.push(h.x,h.y,h.z);const g=Math.min(1,Math.max(0,(h.y-.1)/1)),P=g*g*(3-2*g);D.push(w*(.42+.58*P),w*(.48+.52*P),w*(.62+.38*P))},k=(h,w)=>h.dark*(r.includes(w)?.5:1)*(.92+.16*((w*7+3)%5)/4);for(let h=0;h+1<p.length;h++){const[w,g]=[p[h],p[h+1]];for(let P=0;P<n;P++){const O=(P+1)%n;for(const[R,F]of(P+h)%2?[[w,P],[g,P],[g,O],[w,P],[g,O],[w,O]]:[[w,P],[g,P],[w,O],[w,O],[g,P],[g,O]])v(R.p[F],k(R,F))}}const S=p[p.length-1],x=m0();for(const h of S.p)x.addScaledVector(h,1/n);x.y+=.07;for(let h=0;h<n;h++)v(S.p[h],S.dark),v(x,1.12),v(S.p[(h+1)%n],S.dark);const b=new at;return b.setAttribute("position",new y0(N,3)),b.setAttribute("color",new y0(D,3)),$e(b,.62)}function bn(t,e=3){const a=K0(t),n=a()*Gt,o=[],c=(A,p,f,d,z,y,M)=>(o.push([Math.cos(M)*y,Math.sin(M)*y,d*.62,z*1.8]),Do(t+A,f,!0,p).applyMatrix4(new gt().compose(m0(o[A-1][0],0,o[A-1][1]),new fe().setFromAxisAngle(m0(0,1,0),a()*Gt),m0(d,z,d)))),s=d0([c(1,7,3,.8,1.03,.22,n),c(2,6,2,.6,.8+a()*.08,.58,n+Math.PI-.5),c(3,5,1,.46,.6+a()*.12,.76,n+Math.PI*.5+a())].slice(0,e)),u=s.getAttribute("position"),i=A=>o.some(([p,f,d,z])=>u.getY(A)<z&&Math.hypot(u.getX(A)-p,u.getZ(A)-f)<d),r=[];for(let A=0;A<u.count;A+=3)i(A)&&i(A+1)&&i(A+2)||r.push(A,A+1,A+2);s.setIndex(r);const l=s.toNonIndexed();return s.dispose(),$e(l,.62)}function gc(t,e,a,n){const o=K0(n),c=t.length-1,s=t.map(([f,d,z,y],M)=>{const N=M/c,v=Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(0,N))),.6)*(.75+.25*Math.sin(M*1.3+n)+o()*.12),k=a*(.35+.65*v);return[[-.62,0],[-.2,.62],[.1,1],[.2,.72],[.36,.16],[.62+.18*Math.sin(M*2.1),0]].map(([S,x])=>m0(f+z*S*k,x*e*v+(x?.02:-.03),d+y*S*k))}),u=[[.86,.9,1],[1.02,1.03,1.04],[1.18,1.16,1.12],[.42,.52,.76],[.6,.7,.92],[.9,.94,1.02]],i=[],r=[];for(let f=0;f<c;f++)for(let d=0;d<5;d++)for(const[z,y]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){const M=s[f+z][d+y];i.push(M.x,M.y,M.z),r.push(...u[d+y])}const l=new at;l.setAttribute("position",new y0(i,3)),l.setAttribute("color",new y0(r,3)),$e(l,.5);let A=0;const p=l.getAttribute("normal");for(let f=0;f<p.count;f++)A+=p.getY(f);if(A<0){for(const f of["position","color"]){const d=l.getAttribute(f),z=m0(),y=m0();for(let M=0;M<d.count;M+=3)z.fromBufferAttribute(d,M+1),y.fromBufferAttribute(d,M+2),d.setXYZ(M+1,y.x,y.y,y.z),d.setXYZ(M+2,z.x,z.y,z.z)}$e(l,.5)}return l}function No(t,e,a=.75,n=.02,o=0){const c=t.index?t.toNonIndexed():t.clone(),s=c.getAttribute("position"),u=new Map,i=f=>`${Math.round(s.getX(f)*200)},${Math.round(s.getY(f)*200)},${Math.round(s.getZ(f)*200)}`,[r,l,A]=[m0(),m0(),m0()];for(let f=0;f+2<s.count;f+=3)if(r.fromBufferAttribute(s,f),l.fromBufferAttribute(s,f+1).sub(r),A.fromBufferAttribute(s,f+2).sub(r),l.cross(A),!(l.lengthSq()<1e-12)){l.normalize();for(let d=0;d<3;d++){const z=u.get(i(f+d));z?z.add(l):u.set(i(f+d),l.clone())}}const p=new Float32Array(s.count*3);for(let f=0;f<s.count;f++){const d=u.get(i(f))??r.set(0,1,0),z=d.length()||1,[y,M,N]=[s.getX(f),s.getY(f),s.getZ(f)],D=e*(1-a/2+a*(.5+.5*Math.sin(y*2.3+M*3.1+N*2.7+e*40)))/z*(o?Math.max(-.4,1.25*(.5+.5*Math.sin(y*2.9-M*1.7+N*3.3+1.1)-o)/(1-o)):1);p[f*3]=y+d.x*D,p[f*3+1]=M+d.y*D,p[f*3+2]=N+d.z*D}return c.setAttribute("position",new Ae(p,3)),Ce(Re(c,n))}function Ce(t){for(const e of Object.keys(t.attributes)){const a=t.getAttribute(e),n=a.itemSize;for(let o=0;o+2<a.count;o+=3)for(let c=0;c<n;c++){const s=a.array[(o+1)*n+c];a.array[(o+1)*n+c]=a.array[(o+2)*n+c],a.array[(o+2)*n+c]=s}}return t.computeVertexNormals(),t}const yc=[[0,24,6],[18,24,6],[-18,24,6],[0,24,43],[32,24,43],[-32,24,43]].map(([t,e,a])=>m0(t,e,a).normalize());function Mc(t,e,a){const n=t.clone().applyMatrix4(e),o=n.getAttribute("position"),[c,s,u]=[m0(),m0(),m0()],i=[];for(let r=0;r+2<o.count;r+=3){c.fromBufferAttribute(o,r),s.fromBufferAttribute(o,r+1),u.fromBufferAttribute(o,r+2);const l=m0().add(c).add(s).add(u).divideScalar(3);s.sub(c),u.sub(c);const A=s.cross(u).normalize();let[p,f]=[-1,1];for(const d of yc){const z=A.dot(d);p=Math.max(p,z),f=Math.min(f,z)}p>0&&f<.72&&!a(l.x,l.y,l.z)&&i.push(r,r+1,r+2)}if(!i.length)return n.dispose(),null;for(const r of Object.keys(n.attributes)){const l=n.getAttribute(r),A=l.itemSize,p=new Float32Array(i.length*A);i.forEach((f,d)=>{for(let z=0;z<A;z++)p[d*A+z]=l.array[f*A+z]}),n.setAttribute(r,new Ae(p,A))}return n}const[bc,zc]=[1760,1472],Wt={land:t=>[t%4*440+2,(t>>2)*480+2,436,476],page:[2,962,508,508],leaf:t=>[36+t%3*154,984+(t>>2)*232,150,226],scroll:t=>[517,961+t*171,1022,168],scrap:t=>t?[1548,1164,206,212]:[1548,964,206,190]};function Yt(t,e,a,n,o=!1){const c=t.getAttribute("uv"),s=new Float32Array(c.count*3);for(let u=0;u<c.count;u++){const[i,r]=[c.getX(u),c.getY(u)],[l,A]=o?[1-r,i]:[i,r];c.setXY(u,(e[0]+l*e[2])/bc,1-(e[1]+(1-A)*e[3])/zc),s[u*3]=a(i,r),s[u*3+2]=n(i,r)}return t.setAttribute("color",new Ae(s,3)),d0([t])}function kc(t,e,a,n){const o=new j0(1,1,12,12),c=o.getAttribute("position"),s=o.getAttribute("uv"),u=.2;for(let i=0;i<c.count;i++){const[r,l]=[s.getX(i),s.getY(i)],A=(r-.5)*e,p=l*a,f=u*a;let[d,z]=[.07,f*.75-p];if(p>f*.75){const D=Math.min(1,(p-f*.75)/(f*.9))*(Math.PI/2-n),v=f*.9/(Math.PI/2-n),k=Math.max(0,p-f*1.65);d+=v*(1-Math.cos(D))+Math.cos(n)*k,z=-v*Math.sin(D)-Math.sin(n)*k}const y=Math.min(1,Math.max(0,(l-.12)/.4)),M=Math.sin(r*Math.PI);z-=M*.5*y*(1-.55*l),d-=M*.34*Math.pow(l,3),d+=(1-y)*(.05+.05*Math.sin(r*9+t)),c.setXYZ(i,A*(1-.05*M*0),d,z)}return o.computeVertexNormals(),Yt(o,Wt.land(t),(i,r)=>.92+.08*r,(i,r)=>Math.sin(i*Math.PI)*Math.min(1,r*2)*.55*(1-.3*r))}function Ro(t,e,a,n){const o=K0(n),c=Array.from({length:6},(A,p)=>t.clone().lerp(e,p/5).add(m0((o()-.5)*a*.9,0,(o()-.5)*a*.9))),s=new Ln(new St(c),9,a,6,!1),u=s.getAttribute("position"),i=new St(c),r=m0();for(let A=0;A<=9;A++){i.getPointAt(A/9,r);const p=(1.25-.45*(A/9))*(.85+.3*o());for(let f=0;f<=6;f++){const d=A*7+f,z=p*(.86+.28*Math.abs(Math.sin(f*1.05+.4)));u.setXYZ(d,r.x+(u.getX(d)-r.x)*z,r.y+(u.getY(d)-r.y)*z,r.z+(u.getZ(d)-r.z)*z)}}s.computeVertexNormals();const l=new _o(a*.75,a*2.4,5).translate(e.x+a*.2,e.y+a*.6,e.z);return L0(d0([s,l]),3813934,n,0,.7)}function qo(t,e,a,n){const o=[];for(let c=0;c<a;c++)o.push(new To(e*1.22,.05,4,9).rotateX(Math.PI/2+.12*(c%2?1:-1)).translate(t.x,t.y+c*.1,t.z));return n&&(o.push(new $t(.03,.03,n,4).translate(t.x+e*1.3,t.y-n/2,t.z+e*.8)),o.push(new _o(.1,.36,5).translate(t.x+e*1.3,t.y-n-.1,t.z+e*.8))),L0(d0(o),13081178,3,0,.3)}function Pc(t,e=.1){const a=K0(t*31+7),n=[];for(const[r,l]of[[1,1],[-1,1],[-1,-1],[1,-1]]){const[A,p]=[r*(.46+a()*.05),l*(.42+a()*.09)],f=a()<.6?.06+a()*.12:.02,[d,z]=[[A,p-l*f*1.6],[A-r*f,p]];r*l>0?n.push(d,z):n.push(z,d)}const o=n.length,c=[],s=[],u=(r,l,A,p)=>{c.push(r,l,A),s.push(p,p,p*.97)};for(let r=0;r<o;r++){const[l,A]=[n[r],n[(r+1)%o]],p=.93,f=.92+a()*.16;u(0,e,0,1),u(A[0]*p,e-.01,A[1]*p,f),u(l[0]*p,e-.01,l[1]*p,f);for(const d of[[l[0]*p,e-.01,l[1]*p,1.12],[A[0]*p,e-.01,A[1]*p,1.12],[A[0],e*.62,A[1],.8],[l[0]*p,e-.01,l[1]*p,1.12],[A[0],e*.62,A[1],.8],[l[0],e*.62,l[1],.8]])u(d[0],d[1],d[2],d[3]);for(const d of[[l[0],e*.62,l[1],.6],[A[0],e*.62,A[1],.6],[A[0]*1.02,-.05,A[1]*1.02,.2],[l[0],e*.62,l[1],.6],[A[0]*1.02,-.05,A[1]*1.02,.2],[l[0]*1.02,-.05,l[1]*1.02,.2]])u(d[0],d[1],d[2],d[3])}const i=new at;return i.setAttribute("position",new y0(c,3)),i.setAttribute("color",new y0(s,3)),i.computeVertexNormals(),d0([i])}function Qn(t,e,a){const n=new ot(t,e,a);return n.setIndex(Array.from(n.index.array).filter((o,c)=>c<18||c>=24&&c<30)),n}function Sc(t){const e=K0(t*17+3),a=[],n=[];for(const o of[-1,1]){for(let i=0;i<2;i++)a.push(Qn(.92-i*.02,.068,1.22).rotateY((e()-.5)*.07).translate(o*(.47+e()*.03),.03+i*.068,(e()-.5)*.05));const c=new j0(.93,1.23,4,2).rotateX(-Math.PI/2),s=c.getAttribute("position"),u=.02+e()*.1;for(let i=0;i<s.count;i++){const r=s.getX(i)*o/.93+.5;s.setXYZ(i,s.getX(i)+o*.465,.15+.05*Math.sin(r*Math.PI)-.03*(1-r)+u*Math.pow(r,6),s.getZ(i))}c.computeVertexNormals(),n.push(Yt(c,Wt.leaf(Math.floor(e()*6)),i=>1-.35*Math.pow(o<0?i:1-i,5),()=>0))}return{block:L0(d0(a),13481098,t,.3,.3),leaves:d0(n)}}function ue(t,e,a,n=5){const o=new St(t),c=(t.length-1)*2,s=new Ln(o,c,1,n,!1),u=s.getAttribute("position"),i=m0();for(let r=0;r<=c;r++){o.getPointAt(r/c,i);const l=e+(a-e)*Math.pow(r/c,.8);for(let A=0;A<=n;A++){const p=r*(n+1)+A;u.setXYZ(p,i.x+(u.getX(p)-i.x)*l,i.y+(u.getY(p)-i.y)*l,i.z+(u.getZ(p)-i.z)*l)}}return s.computeVertexNormals(),s}function Dc(t,e,a=xt.pine){const n=K0(t),o=n()<.5?-1:1,c=[m0(0,-.3,0),m0(o*e*.16,e*.22,e*.04),m0(-o*e*.04,e*.5,-e*.05),m0(o*e*.26,e*.74,.02*e),m0(o*e*.2,e*.94,0)],s=[ue(c,e*.066,e*.02,6)],u=new St(c),i=[[c[4].clone().add(m0(0,e*.04,0)),e*.34]];for(let l=0;l<4;l++){const A=u.getPointAt(.45+l*.13),p=(l%2?0:Math.PI)+(n()-.5)*1.3,f=e*(.56-l*.07),d=m0(A.x+Math.cos(p)*f,A.y+e*(.02+n()*.06),A.z+Math.sin(p)*f*.8);s.push(ue([A,m0((A.x+d.x)/2,A.y-e*.04,(A.z+d.z)/2),d],e*.026,e*.009,4)),i.push([d,e*(.36-l*.03)])}const r=new Xs;for(const[l,A]of i)for(let p=0;p<2;p++){const f=p?4:6;for(let d=0;d<f;d++){const z=d/f*Gt+n()*.6+p,y=A*(p?.85:1.12)*(.85+n()*.3),M=m0(Math.cos(z),p?.42:.1,Math.sin(z)).normalize(),N=(p?1.12:.74)*(.85+n()*.3);r.card({p:l.clone().add(m0(0,p*A*.16,0)).addScaledVector(M,-y*.12),dir:M,right:m0(-Math.sin(z),0,Math.cos(z)),w:y*1.15,h:y,cell:a,color:new W(N*.42,N*.5,N*.4),tip:new W(N*.95,N*1.1,N*.8),sway0:.1,sway1:.3,normal:m0(Math.cos(z)*.35,1,Math.sin(z)*.35).normalize()})}}return{wood:L0(d0(s),5915702,t,.3,.6),leaves:r.build()}}function Nc(t){const e=K0(t),a=[],n=[];for(let c=0;c<8;c++){const s=c*2.4,u=.04+e()*.12,[i,r]=[Math.cos(s)*u,Math.sin(s)*u],l=.26+e()*.34,[A,p]=[Math.cos(s)*l*.6,Math.sin(s)*l*.6],[f,d]=[-Math.sin(s)*.034,Math.cos(s)*.034];a.push(i-f,0,r-d,i+f,0,r+d,i+A,l,r+p);for(let z=0;z<3;z++)n.push(.03,.032,.04)}const o=Kn(a);return o.setAttribute("color",new y0(n,3)),d0([o])}function Ue(t,e,a,n,o,c,s,u){const i=K0(t),r=[],l=new W;for(let A=0;A*c<a;A++){const p=(A+.5)*c;for(let f=0;(f-1)*o<e;f++){const[d,z]=[Math.max(-e/2,-e/2+(f-A%2/2)*o),Math.min(e/2,-e/2+(f+1-A%2/2)*o)],y=(d+z)/2;if(z-d<.12||!s(y,p))continue;const M=Qn((z-d)*(.95+i()*.05),c*.95,n*(.94+i()*.1));M.rotateY((i()-.5)*.04).translate(y,p,(i()-.5)*.05),l.set(u).multiplyScalar(.8+i()*.36),r.push(L0(d0([M]),l.getHex(),t+f,0,.3))}}return d0(r)}const ce=(t=0,e=0,a=0)=>new s0(t,e,a),Zt=Math.PI/180,Cn=[{at:-40,turn:.42,run:10.5,wide:5.2,ink:.55,pool:[-92,4.6]},{at:-34,turn:.4,run:9.5,wide:5,ink:.7,pool:[-72,3.6]},{at:42,turn:-.42,run:9.6,wide:4.9,ink:.85,pool:[86,4.4]},{at:40,turn:-.4,run:9.2,wide:4.9,ink:1,pool:[82,4]},{at:28,turn:-.3,run:9,wide:4.6,ink:1,pool:[66,3.6]},{at:40,turn:-.4,run:9.4,wide:5.2,ink:1,pool:[80,4]},{at:-46,turn:.42,run:8.4,wide:4.4,ink:1,pool:[-92,3.6]},{at:-38,turn:.4,run:7.8,wide:4.2,ink:1,pool:[-84,3]}],[Ee,zn,Ic]=[6.8,8,.36];function D0(t,e,a=1){const n=new W(e).multiplyScalar(a),o=t.getAttribute("color");if(o)for(let c=0;c<o.count;c++)o.setXYZ(c,o.getX(c)*n.r,o.getY(c)*n.g,o.getZ(c)*n.b);return t}function Bc(t){return st.map((e,a)=>{const n=Cn[a],[o,c]=[Math.sin(n.at*Zt),-Math.cos(n.at*Zt)];let s=1;for(;s<16&&t.sdf(e.x+o*s,e.z+c*s)<.1;)s+=.1;return[e.x+o*s-Math.sin(n.turn)*2,e.z+c*s-Math.cos(n.turn)*2]})}function _c(t){st.forEach((e,a)=>{const n=(c,s)=>{const[u,i]=[Math.sin(c*Zt),-Math.cos(c*Zt)];let r=1;for(;r<16&&t.L.sdf(e.x+u*r,e.z+i*r)<s;)r+=.1;return[e.x+u*r,e.z+i*r]},o={cx:e.x,cz:e.z,i:a,rim:n};Tc(t,o,Cn[a]),[Lc,Ec,Hc,Xc,Rc,qc,Gc,$c][a](t,o)})}function Tc(t,e,a){const[n,o]=e.rim(a.at,.1),[c,s]=[Math.cos(a.turn),Math.sin(a.turn)],u=(f,d)=>[n+f*c+d*s,o-f*s+d*c],i=kc(e.i,Ee,zn,Ic);t.paper.add(i,n,0,o,a.turn),i.dispose();const r=zn*.7;for(const f of[-1,1]){const[d,z]=u(f*(Ee/2+.42),-1.15),[y,M]=u(f*(Ee/2+.75),-3.6),N=Math.min(0,t.seat(d,z,.9))-.6,D=r+1.1+(f>0?.5:0),[v,k]=[ce(d,N,z),ce(y,D,M)];t.put(Ro(v,k,.2,40+e.i*2+f),0,0,0,0,1,.05);for(const S of[.9,.52]){const x=v.clone().lerp(k,S);t.put(qo(x,.2,S>.6?4:3,S>.6?1.5:0),0,0,0,0,1,.02);const[b,h]=u(f*(Ee/2-.12),S>.6?-3.15:-1.75);t.paint.push(L0(En(x.x,x.y,x.z,b,S>.6?r-.25:2.7,h,.05,.045,3),13081178,2,0),o)}}const[l,A]=e.rim(a.pool[0],-1.2),p=15;t.spills.push({land:e.i,cx:e.cx,cz:e.cz,ink:a.ink,x0:n-p,x1:n+p,z0:o-8,z1:o+p,at:(f,d)=>[(f-n)*c-(d-o)*s,(f-n)*s+(d-o)*c],reach:(f,d)=>{const[z,y]=[(f-n)*c-(d-o)*s,(f-n)*s+(d-o)*c],M=(a.wide+.12*y)*(1-.75*Z(a.run*.42,a.run,y)),N=Math.min(M-Math.abs(z-Math.sin(y*.45+e.i)*.9*Z(1,6,y)),a.run-y,y+3.4),D=a.pool[1]-Math.hypot(f-l,d-A),v=(G0(z*.42+e.i*7,y*.12,301,3)-.5)*5.5*Z(.5,4,y);return Math.max(N,D)+v}})}function re(t,e,a,n,o,c,s,u){for(let i=0;i<a;i++){const[r,l]=e.rim(n+(i+t.rng())/a*(o-n),c+t.rng()*(s-c)),A=t.height(r,l);A>-.5&&u(r,l,A,i)}}function Lc(t,e){const a=[0,1].map(r=>Os(820+r*3,{culms:O0?4:6,height:8.5,spread:1.3,leafy:1.15,arch:1.2})),n=a.map(r=>D0(r.wood,new W(.52,.72,.24))),o=a.map(r=>t.leaf(r.leaves)),c=new W(1.15,1.35,.7);for(const[r,l,A,p]of[[-92,1.2,.95,0],[-104,1.8,.8,1],[-82,3,1,1],[6,1.8,.8,0],[16,2.8,.7,1]]){const[f,d]=e.rim(r,l),z=t.seat(f,d,1.3),y=t.room(f,d,z,2)/8.6,M=Math.min(A,y);if(M<.35)continue;const N=t.rng()*g0;t.paint.add(n[p],f,z,d,N,M),o[p].add(f,z,d,N,M,M,M,c)}for(const r of n)r.dispose();const s=Rs(9),u=t.leaf(s.leaves);D0(s.wood,new W(.55,.75,.28));const i=t.leaf(qs(5,6));re(t,e,7,-150,-60,-.5,1.2,(r,l,A,p)=>{const f=.8+t.rng()*.4;if(p%2){const d=t.rng()*g0;t.paint.add(s.wood,r,A,l,d,f),u.add(r,A,l,d,f,f,f,c)}else i.add(r,A,l,t.rng()*g0,f*.9,f*.9,f*.9,c)}),s.wood.dispose(),re(t,e,8,-70,20,-.4,1.6,(r,l,A)=>i.add(r,A,l,t.rng()*g0,.8,.7,.8,c)),pe(t,e,[[-106,.5,.7],[-60,.9,.55],[16,.7,.6]],new W(.62,.86,.42))}function pe(t,e,a,n){for(const[o,c,s]of a){const[u,i]=e.rim(o,c),r=t.seat(u,i);t.rock(u,r-.35,i,t.rng()*g0,s,Math.min(s*.62,(t.room(u,i,r)+.35)/2.1),s,n)}}function kn(t,e,a,n,o){const c=Gs(t,e,1.1),s=c.getAttribute("color").clone(),[u,i,r]=[new W(a),new W(n),new W(o)];let l=0;return wt(c,(A,p,f,d,z,y,M)=>{const N=s.getX(l++),D=.5+.5*Math.sin(d*5+y*7+z*3+s.getY(l-1)*20),v=Math.min(1,Math.max(0,N*.75+(D-.5)*.9+Math.max(0,-d)*.35));v<.5?M.copy(u).lerp(i,v*2):M.copy(i).lerp(r,v*2-1),M.multiplyScalar(.7+1*v*v)})}function Ec(t,e){const a=[31,35].map(r=>kn(r,6,3807864,10116336,15785215)),n=[41,47].map(r=>kn(r,5,805490,3981536,14875903)),o=(r,l,A,p)=>{const[f,d]=e.rim(l,A),z=t.seat(f,d),y=Math.min(p,t.room(f,d,z,.8)/1.65);if(y>.25){const M=t.rng()*g0;t.glow.add(r,f,z-.1,d,M,y),We(t,r,f,z-.1,d,M,y)}};for(const[r,l,A]of[[-76,.9,2.3],[-3,1.3,2.5],[-86,.3,1.1],[150,.5,.7]])o(a[Math.abs(r)%2],r,l,A);for(const[r,l,A]of[[-68,.4,1.2],[4,.5,1.3],[-80,2.2,1.9],[168,.5,.6],[12,2,1.6],[-90,1.6,1.4]])o(n[Math.abs(r)%2],r,l,A);pe(t,e,[[-92,.8,.8],[-72,1.6,1],[2,2.2,1.1],[18,.8,.5],[160,.7,.55]],new W(.55,.44,.86));for(const r of[...a,...n])r.dispose();const[c,s]=e.rim(-74,0);t.b.anchor(c,1.4,s,11034879,15,8,.15);const[u,i]=e.rim(0,0);t.b.anchor(u,1.4,i,4774143,13,8,.15)}function We(t,e,a,n,o,c,s){const u=e.index?e.toNonIndexed():e.clone(),i=u.getAttribute("position"),r=u.getAttribute("normal");for(let l=0;l<i.count;l++)i.setXYZ(l,i.getX(l)+r.getX(l)*.035/s,i.getY(l)+r.getY(l)*.035/s,i.getZ(l)+r.getZ(l)*.035/s);wt(u,(l,A,p,f,d,z,y)=>y.setScalar(.02)),Ce(u),t.line.add(u,a,n,o,c,s),u.dispose()}function Hc(t,e){const a=[1,2].map(M=>t.leaf(Fs(M))),n=t.leaf(qe(12,xt.tallGrass,.8,1)),o=t.leaf($s(4)),c=new W(1,1.25,.95);for(const[M,N,D,v]of[[84,-1.4,2.9,1.9],[30,-1.6,2.2,1.2]]){const[k,S]=e.rim(M,N),x=new Ke(1,22).rotateX(-Math.PI/2),b=x.getAttribute("position");for(let h=0;h<b.count;h++){const w=Math.atan2(b.getZ(h),b.getX(h)),g=.86+.16*Math.sin(w*3+M)+.08*Math.sin(w*5);b.setXYZ(h,b.getX(h)*g*D,0,b.getZ(h)*g*v)}t.water.push(x.translate(k,.035,S));for(let h=0;h<3;h++)o.add(k+(t.rng()-.5)*D,.05,S+(t.rng()-.5)*v,t.rng()*g0,.7)}re(t,e,16,58,112,-.3,1.5,(M,N,D,v)=>{const k=Math.min(.9+t.rng()*.5,t.room(M,N,D,.5)/1.9);k>.35&&a[v%2].add(M,D,N,t.rng()*g0,k,k,k,c)}),re(t,e,7,0,20,0,1.4,(M,N,D,v)=>a[v%2].add(M,D,N,t.rng()*g0,1,Math.min(1,t.room(M,N,D,.5)/1.9),1,c)),re(t,e,14,100,215,-.3,.9,(M,N,D)=>n.add(M,D,N,t.rng()*g0,.8,.7,.8,c));const[s,u]=e.rim(98,.2);t.put(D0(Us(7031860,9206344),16777215,1.2),s,.12,u,1.25,.72,.04,0,.07),pe(t,e,[[118,.6,.6],[10,1.5,.8]],new W(.5,.74,.66));const[i,r]=e.rim(66,2.4),l=[[.6,9],[-.1,7.6],[.5,6.7],[-.5,5.2],[.2,4.4],[-.3,2.6],[.15,1.7],[0,0]],A=[],p=(M,N)=>{for(let D=0;D+1<M.length;D++){const[v,k]=[M[D],M[D+1]],S=new j0(N*(1-D/M.length*.5),Math.hypot(k[0]-v[0],k[1]-v[1])+.08);S.rotateZ(Math.atan2(k[0]-v[0],v[1]-k[1])),A.push(S.translate((v[0]+k[0])/2,(v[1]+k[1])/2,0))}};p(l,.17),p([[-.5,5.2],[-1.3,4.3],[-1.1,3.5],[-1.8,2.7]],.09),p([[.5,6.7],[1.3,5.9],[1.1,5.2]],.08);const f=new V0(t.b.track(d0(A)),t.b.track(new Ye({color:new W(3.2,3.6,4.4),fog:!1,side:nt})));f.position.set(i,t.height(i,r),r),f.rotation.x=-.3,t.b.group.add(f);const[d,z]=e.rim(60,-.5),y=t.b.anchor(d,3,z,10471679,5,14,0);t.b.updaters.push((M,N)=>{const D=N%5.2,v=(D<.1||D>.17&&D<.24||D>.3&&D<.42)&&N>1;f.visible=v,f.scale.x=D<.2?1:-1,y.intensity=v?60:5})}function Xc(t,e){const a=[0,1].map(s=>D0(Ws(61+s*5,5,6),16777215,1.18));for(const[s,u,i,r]of[[84,1.1,1.05,0],[98,1.9,.8,1],[74,2.6,1.2,1],[2,1.7,1,0],[-8,2.6,.7,1]]){const[l,A]=e.rim(s,u),p=t.seat(l,A),f=Math.min(i,t.room(l,A,p,1.3)/5.1);f<.3||t.paint.add(a[r],l,p-.1,A,t.rng()*g0,f)}for(const s of a)s.dispose();const n=Ys(),[o,c]=e.rim(66,-.5);t.put(D0(n.body,11450056,1.15),o,0,c,.4,1.05,.035),t.glow.add(D0(n.glow,new W(2.4,1.2,.4)),o,0,c,.4,1.05),t.b.circle(o,c,.55),t.b.anchor(o,1.6,c,16756832,16,7,.3);for(const[s,u,i,r]of[[52,122,.8,2.5],[-16,24,.7,2.1]]){const A=Array.from({length:16},(p,f)=>{const d=s+(u-s)*f/15,[z,y]=e.rim(d,-.75);return[z,y,-Math.sin(d*Zt),Math.cos(d*Zt)]});t.put(D0(gc(A,i,r,u),new W(.66,.71,.84)),0,0,0,0,1,.03)}for(const[s,u,i]of[[110,.8,.8],[60,1.8,1],[10,1.6,.9],[-14,1,.6]]){const[r,l]=e.rim(s,u),A=t.seat(r,l),p=Math.min(i*.6,(t.room(r,l,A)+.35)/2.1);t.rock(r,A-.35,l,1,i,p,i,new W(.82,.9,1.12),0);const f=D0(Lo(3),new W(.7,.75,.87));t.paint.add(f,r,A-.42+p*2.02,l,1,i*.6,i*.4,i*.85),f.dispose()}}const Pn=5858687,Oc=new W(2.6,1.35,.42);function Sn(t,e){const a=D0(d0([new j0(t,e)]),Oc),n=[];for(let o=-1;o<=1;o++)n.push(new ot(.05,e,.05).translate(o*t/3,0,.02));for(const o of[-e/2,0,e/2])n.push(new ot(t+.12,.06,.07).translate(0,o,.02));return{pane:a,bars:L0(d0(n),2365980,2,0)}}function Rc(t,e){const a=(l,A,p,f)=>(d,z,y=0,M=0,N=0,D=0)=>{d.translate(M,N,D),z==="paint"||z==="hewn"?t.put(d,l,A,p,f,1,y,0,0,t[z]):(t[z].add(d,l,A,p,f),d.dispose())};{const[l,A]=e.rim(64,2.1),p=t.seat(l,A,1.9)-.3,f=Math.min(.78,t.room(l,A,0,2)/9),d=fa(6),z=a(l,p,A,-.5);z(D0(d.stone,Pn,1.15).scale(f,f,f),"hewn",.05),z(D0(d.wood,9061942,.9).scale(f,f,f),"paint",.03),z(D0(d.roof,5003898,1.1).scale(f,f,f),"roof");const y=(6*.52+.34)*f;for(const[M,N,D]of[[0,.97*f,0],[-.97*f,0,-Math.PI/2]]){const v=Sn(1.25*f,.85*f);for(const k of[v.pane,v.bars])k.rotateY(D).translate(M,y+.72*f,N),k===v.pane?z(k,"glow"):z(k,"paint")}t.b.anchor(l-.6,2.6,A+1.8,16752704,20,9,.2)}const n=(l,A,p,f,d,z,y)=>{const[M,N]=e.rim(l,A),D=t.seat(M,N,1.4)-.4,v=Math.min(f,t.room(M,N,0,p/2)),k=a(M,D,N,d),S=h=>Math.floor((h+20)/.7)%2?0:.5;k(Ue(z,p,v+.9,.9,.7,.36,(h,w)=>w<v+S(h)&&(h*y<p*.18||w<v*(1-(h*y-p*.18)/(p*.36))+Math.sin(h*9)*.2),Pn),"hewn",.045);const x=[];for(let h=0;h<4;h++)x.push([[p*.2*y,.4+h*.62],[p*.36*y,.42+h*.62],[p*(.5-.03*h)*y,.38+h*.62]]);for(const[h,w,g]of[[.3,.4,1],[.42,1,1.6],[.36,1.65,2.2]])x.push([[p*h*y,w],[p*h*y+.03,(w+g)/2],[p*h*y,g]]);for(const h of x){const w=Ut(h,.12);w.translate(0,0,.4),w.rotateY(d),w.translate(M,D,N),t.inked(w,.04,N)}const b=Sn(.62,.7);for(const h of[b.pane,b.bars]){const w=h.clone().translate(-y*p*.28,v*.55,.52);k(w,h===b.pane?"glow":"paint"),h.dispose()}};n(86,1.1,5.2,2.5,-1.2,51,1),n(-6,1.4,5.4,2.9,.12,57,-1);const o=Zs(),c=D0(o.glow,new W(1.7,.62,.16)),[s,u]=e.rim(56,1.2),[i,r]=e.rim(0,1.2);for(const[l,A,p,f]of[[s,u,3.4,.8],[i,r,3.6,.9],[i-1.6,r+.3,3.2,.7]])t.glow.add(c,l,p,A,0,f),t.paint.add(o.caps,l,p,A,0,f);for(const l of[c,o.caps])l.dispose();t.b.anchor(i,2.6,r+1.4,16754768,16,8,.2)}function qc(t,e){{const[s,u]=[-7,16.4],i=t.seat(s,u,2.1,new W(1.25,.88,.46)),r=Math.min(3.9,t.room(s,u,0,1.2)),l=(A,p)=>{const f=Math.abs(A-.35)<.95&&p<1.55+Math.sqrt(Math.max(0,.9025-(A-.35)**2)),d=A<-1.2?1.1+(A+2.9)*1.2:A<1.6?r-Math.abs(A-.1)*.35:2.6-(A-1.6)*1.5;return!f&&p<d};t.put(Ue(77,5.4,r+.3,.95,.5,.36,l,13081186),s,i-.35,u,-.3,1,.05,0,0,t.hewn);for(let A=0;A<9;A++){if(A===6)continue;const p=A/8*Math.PI,f=L0(d0([new ot(.42,.34,1.2)]),14332026,A,0,.35).rotateZ(p).translate(.35+Math.cos(p)*1.12,1.55+Math.sin(p)*1.12,0);t.put(f,s,i-.35,u,-.3,1,.05,0,0,t.hewn)}for(let A=0;A<6;A++){const[p,f]=[s-.4+t.rng()*2.6,u+.8+t.rng()*1.1];t.put(L0(d0([new ot(.55,.34,.45)]),13081186,A,.3),p,t.height(p,f)+.08,f,t.rng()*3,.7+t.rng()*.5,.035,.2,.15,t.hewn)}}const n=[0,1,2].map(s=>da(2.6,s===2?3:s,5+s));for(const[s,u,i,r,l]of[[78,-1.1,0,.18,.32],[86,-1.9,1,-.12,-.36],[6,.4,2,.1,.24]]){const[A,p]=e.rim(s,u),f=Math.max(-.3,t.height(A,p)),d=Math.min(1,Math.max(.42,t.room(A,p,f,.4)/3.1));t.paint.add(n[i],A,f-.1,p,.3,d,d,d,r,l),We(t,n[i],A,f-.1,p,.3,d*.999)}for(const s of n)s.dispose();{const[s,u]=[-5.2,15.2],i=t.seat(s,u),r=Math.min(5,t.room(s,u,i));t.put(ue([ce(0,-.4,0),ce(.05,r*.5,0),ce(.02,r,0)],.09,.05,5),s,i,u,0,1,.03);const l=D0(va(9,2.6,1.05,11557428,14200944),16777215,1);t.paint.add(l,s+.05,i+r-.1,u,.25);const A=Ce(l.clone());t.paint.add(A,s+.05,i+r-.1,u,.25),l.dispose(),A.dispose()}const o=[4,9].map(s=>D0(Lo(s),new W(.93,.66,.3)));[[74,-.5,1.2,.6],[90,-.7,1,.45],[60,-.8,1,.45],[4,-.8,.9,.45]].forEach(([s,u,i,r],l)=>{const[A,p]=e.rim(s,u),f=t.height(A,p);f>-.6&&t.paint.add(o[l%2],A,f,p,l*1.3,i,r,i*1.1)});for(const s of o)s.dispose();const c=[3,7].map(s=>D0(ha(s,18),13672560,.8));[[8,.3,1.5],[2,.5,1.1],[92,.3,1.5],[66,.2,1.1],[98,.7,1.2]].forEach(([s,u,i],r)=>{const[l,A]=e.rim(s,u);t.paint.add(c[r%2],l,Math.max(-.4,t.height(l,A)),A,r,i)});for(const s of c)s.dispose();pe(t,e,[[0,1.4,.7],[94,.9,.6]],new W(1.14,.86,.5))}function Gc(t,e){const a=[3,5,8].map(y=>D0(pa(y,12),5917254,1.05));[[-84,1.2,1.35,3.4],[-72,2.2,1.5,4.4],[-100,.9,1,1.9],[-6,1.5,1.2,2.6],[104,1.2,1.1,1.8],[-112,.7,.8,1]].forEach(([y,M,N,D],v)=>{const[k,S]=e.rim(y,M),x=t.seat(k,S,1.4),b=Math.min(D,t.room(k,S,x,1));b<.3||(t.hewn.add(a[v%3],k,x-.3,S,v*1.1,N,b+.3,N),We(t,a[v%3],k,x-.3,S,v*1.1,N))});for(const y of a)y.dispose();const n=[2,6].map(y=>D0(Vs(y,3),new W(3.4,1.05,.2)));[[-60,-1.6,1,.5],[-88,-1.2,.9,1.4],[-30,-2,.8,2.1],[-104,-.7,.7,.2],[-14,-.8,.7,.9]].forEach(([y,M,N,D],v)=>{const[k,S]=e.rim(y,M);t.glow.add(n[v%2],k,.03,S,D,N*1.1,1,N*1.5)});for(const y of n)y.dispose();const o=[on("round"),on("long")],c=ma(3.4,1);for(const[y,M,N]of[[-96,-.3,.3],[-2,.5,2.7]]){const[D,v]=e.rim(y,M),k=Math.min(1,t.room(D,v,0,1)/3.6);if(!(k<.5)){t.paint.add(c.wood,D,0,v,N,k,k,k,0,0,8010800),t.paint.add(c.stone,D,0,v,N,k,k,k,0,0,6970456),We(t,c.wood,D,0,v,N,k);for(const S of c.hooks)t.glow.add(o[0],D+S.x*Math.cos(N)*k,S.y*k,v-S.x*Math.sin(N)*k,0,k*1.15);t.b.circle(D,v,.45),t.b.anchor(D,2.2,v,16742952,22,9,.35)}}for(const y of[c.wood,c.stone])y.dispose();const s=7,u=wt(d0([new $t(.42,.3,.86,6,2,!0)]),(y,M,N,D,v,k,S)=>S.setRGB(2.6-M*1.6,1.15-M*1.1,.3-M*.3)),i=wt(d0([new Ke(.42,6).rotateX(-Math.PI/2).translate(0,.43,0)]),(y,M,N,D,v,k,S)=>S.setRGB(1.5,.5,.12)),r=new Eo(t.b.track(d0([u,i])),t.b.glow({side:nt}),s);r.frustumCulled=!1,t.b.group.add(r);const[l,A]=e.rim(-62,3.2),p=new gt;t.b.updaters.push((y,M,N)=>{if(r.visible=Math.hypot(N.x-e.cx,N.z-e.cz)<26,!!r.visible){for(let D=0;D<s;D++){const v=(M*.035+D/s)%1,k=Math.min(1,v*6,(1-v)*5)*(.75+D%3*.3);r.setMatrixAt(D,p.makeScale(k,k,k).setPosition(l+Math.sin(D*2.4)*4.6+Math.sin(M*.3+D)*.5-v*1.5,-3+v*9.5,A-1+Math.cos(D*1.7)*2.6))}r.instanceMatrix.needsUpdate=!0}});for(const y of o)y.dispose();const[f,d]=e.rim(-80,2),z=Math.min(4.6,t.room(f,d,0));t.put(D0(js(4,z),16777215,1.2),f,t.seat(f,d),d,.6,1,.025),pe(t,e,[[-118,.6,.7],[-64,1,.7],[2,1,.7],[96,.6,.6]],new W(.42,.34,.32))}function Fc(t,e){const a=[],n=e/(t+.8);for(let o=0;o<t;o++){const c=e*(.2-.028*o),s=o*n;a.push(new ot(c*1.25,n*.72,c*1.25).translate(0,s+n*.36,0));const[u,i]=[c*.62,c*1.45],r=[];for(let A=0;A<4;A++){const[p,f]=[Math.cos(A*Math.PI/2),Math.sin(A*Math.PI/2)],d=(v,k,S)=>[v*p+S*f,s+k,-v*f+S*p],[z,y]=[d(-u,n*1.02,u),d(u,n*1.02,u)],[M,N,D]=[d(-i,n*.86,i),d(0,n*.66,i*.95),d(i,n*.86,i)];for(const v of[[z,M,N],[z,N,y],[y,N,D]])r.push(...v[0],...v[1],...v[2]);for(const v of[[z,N,M],[z,y,N],[y,D,N]])r.push(...v[0].map((k,S)=>k-(S===1?.05:0)),...v[1].map((k,S)=>k-(S===1?.05:0)),...v[2].map((k,S)=>k-(S===1?.05:0)))}const l=new at;l.setAttribute("position",new y0(r,3)),l.computeVertexNormals(),a.push(l)}return a.push(new _o(e*.07,n*1.1,4).rotateY(Math.PI/4).translate(0,t*n+n*.5,0)),L0(d0(a),16447210,4,.12,.08)}function $c(t,e){const a=(c,s,u,i,r)=>{const[l,A]=e.rim(c,s),p=t.seat(l,A,1.4),f=Math.min(i,t.room(l,A,p,1));f>1.2&&t.put(Fc(u,f),l,p-.1,A,r,1,.05)};a(-88,1.5,5,6,.35),a(2,2.6,4,3.4,.6),a(-104,.8,3,1.9,.1);const n=(c,s,u,i,r,l,A)=>{const[p,f]=e.rim(c,s),d=D0(Rn(r),16777215,1.12),z=d0([d.clone(),Ce(d)]);d.dispose(),t.put(z,p,Math.max(0,t.height(p,f))+l,f,i,u,0,A)};n(-86,-1.1,2.7,1.05,.38,.5,.05),n(-6,.5,2,.5,.45,.32,0),n(-118,.4,1.2,1.3,.4,.2,0),n(-22,3.6,2.4,1.2,.5,4.4,-.15);const o=D0(Lo(14),new W(.76,.79,.88));[[-70,-.8,.9,.8],[-104,-.8,.8,.7],[0,-.7,.8,.7],[-112,-.6,.6,.5]].forEach(([c,s,u,i],r)=>{const[l,A]=e.rim(c,s);t.paint.add(o,l,Math.max(-.3,t.height(l,A)),A,r*.9,u,i,u*1.3)}),o.dispose()}const Uc="./";function Je(t,e,a=!1){const n=a?"-a.webp":".webp";if(!O0)return t.track(_n(`summit/${e}${n}`,!0));const o=new Tn().load(`${Uc}assets/summit/${e}-m${n}`);return o.colorSpace=Ze,o.wrapS=o.wrapT=Io,o.anisotropy=4,t.track({dispose:()=>o.dispose()}),o}const Jn=`#include <project_vertex>
vec4 clW = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
clW = instanceMatrix * clW;
#endif
clW = modelMatrix * clW;
vClPos = clW.xyz;`;function yo(t,e,a=!1,n=!1){const o="climb-rock-map";let c=t.kit.get(o);c||t.kit.set(o,c=Je(t,"climb-da"));const s=new Ve({vertexColors:!0,roughness:.96,metalness:0,side:Ks}),u={tClRock:{value:c},uClMist:{value:new W(e.mist)}};return s.onBeforeCompile=i=>{Object.assign(i.uniforms,u),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vClPos;
varying vec3 vClNor;`).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
vClNor = inverseTransformDirection( transformedNormal, viewMatrix );`).replace("#include <project_vertex>",Jn),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vClPos;
varying vec3 vClNor;
uniform sampler2D tClRock;
uniform vec3 uClMist;`).replace("#include <map_fragment>",a?"":`
{
vec3 n = normalize( vClNor );
vec3 a = abs( n );
vec3 p = vClPos * vec3( 0.15, 0.13, 0.15 );
vec3 dx = dFdx( p ); vec3 dy = dFdy( p );
vec3 side = a.x > a.z ? textureGrad( tClRock, p.zy, dx.zy, dy.zy ).rgb : textureGrad( tClRock, p.xy + 0.37, dx.xy, dy.xy ).rgb;
vec3 top = textureGrad( tClRock, p.xz * 1.3, dx.xz * 1.3, dy.xz * 1.3 ).rgb;
float up = smoothstep( 0.45, 0.9, n.y );
vec3 paper = vec3( 0.80, 0.71, 0.56 ) * ( 0.72 + 0.5 * smoothstep( 0.12, 0.55, top.g ) );
vec3 c = mix( side * 1.32, paper, up * 0.8 );
float hi = 1.0 - smoothstep( -8.0, 62.0, vClPos.z );
float mid = smoothstep( 74.0, 40.0, vClPos.z ) * ( 1.0 - smoothstep( 14.0, -22.0, vClPos.z ) );
vec3 warm = vec3( 1.22, 0.86, 0.48 );
vec3 cool = vec3( 0.88, 0.95, 1.06 );
float l = dot( c, vec3( 0.3, 0.55, 0.15 ) );
c = mix( c * mix( warm, cool, smoothstep( 78.0, 40.0, vClPos.z ) ), mix( vec3( l ), c, 0.45 ) * vec3( 1.26, 1.24, 1.2 ) + 0.05, hi * 0.85 );
float turned = smoothstep( 0.42, -0.3, dot( n, vec3( -0.86, 0.3, 0.42 ) ) );
float depth = smoothstep( 0.4, -5.5, vClPos.y );
float lean = smoothstep( 0.16, 0.86, sqrt( max( 0.0, 1.0 - n.y * n.y ) ) );
float ink = lean * clamp( 0.32 + 0.5 * smoothstep( 0.1, 0.5, n.z ) + 0.62 * turned + 0.6 * depth + 0.24 * smoothstep( 2.4, 0.2, vClPos.y ), 0.0, 1.0 );
c *= mix( vec3( 1.0 ), mix( vec3( 0.34, 0.31, 0.36 ), vec3( 0.27, 0.34, 0.48 ), smoothstep( 82.0, 52.0, vClPos.z ) ), ink * ( 0.86 + 0.28 * ( l - 0.5 ) ) );
${O0?"":`
vec3 broad = n.y > 0.8 ? textureGrad( tClRock, p.xz * 0.36 + 0.4, dx.xz * 0.36, dy.xz * 0.36 ).rgb : a.x > a.z ? textureGrad( tClRock, p.zy * 0.31 + 0.21, dx.zy * 0.31, dy.zy * 0.31 ).rgb : textureGrad( tClRock, p.xy * 0.31 + 0.63, dx.xy * 0.31, dy.xy * 0.31 ).rgb;
c *= mix( vec3( 1.0 ), vec3( 0.3, 0.34, 0.42 ), ( 1.0 - smoothstep( 0.05, 0.22, broad.g ) ) * ( 0.45 + 0.4 * lean ) );`}
${n?"c = vec3( 0.42 + 1.05 * dot( mix( side * 1.32, paper, up * 0.8 ), vec3( 0.3, 0.55, 0.15 ) ) );":""}
diffuseColor.rgb *= c;
}`).replace("#include <fog_fragment>",`#include <fog_fragment>
float clSea = -3.0 - 10.5 * ( 1.0 - smoothstep( -34.0, 92.0, vClPos.z ) );
if ( fract( 52.9829189 * fract( dot( floor( gl_FragCoord.xy ), vec2( 0.06711056, 0.00583715 ) ) ) ) > smoothstep( clSea - 2.5, clSea - 0.1, vClPos.y ) ) discard;
gl_FragColor.rgb = mix( gl_FragColor.rgb, uClMist, 0.8 * ( 1.0 - smoothstep( clSea - 0.4, 0.44 * clSea - 0.6, vClPos.y ) ) );`)},s.customProgramCacheKey=()=>`climb-rock${a?"-ink":n?"-hewn":""}`,t.track(s)}function Wc(t,e=.42){const a=Je(t,"climb-tranh",!0),n=new Ve({map:a,vertexColors:!0,alphaTest:.5,side:nt,roughness:.9,metalness:0,emissive:16777215,emissiveMap:a,emissiveIntensity:e}),o={value:0};return t.updaters.push((c,s)=>{o.value=s}),n.onBeforeCompile=c=>{c.uniforms.uClTime=o,c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
uniform float uClTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed += normal * color.b * ( sin( uClTime * 1.1 + position.x * 0.9 + position.y * 0.7 ) * 0.22 + sin( uClTime * 2.3 - position.y * 1.9 + position.z ) * 0.08 );`),c.fragmentShader=c.fragmentShader.replace("#include <color_fragment>","diffuseColor.rgb *= vColor.r;").replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance *= vColor.r;`)},n.customProgramCacheKey=()=>"climb-paper",t.track(n)}const X0={W:1536,H:1152,K:384,P:32,N:320};function Yc(t,e,a,n,o){const c=[],s=[],u=[],i=[],[r,l]=[new s0,new s0],A=(D,v)=>{let k=0;return e.forEach((S,x)=>{Math.hypot(S.cx-D,S.cz-v)<Math.hypot(e[k].cx-D,e[k].cz-v)&&(k=x)}),k},p=[];for(const[D,v]of e.entries()){const k=c.length/3,[S,x]=[Math.floor((v.x0-o.x0)/o.sx),Math.ceil((v.x1-o.x0)/o.sx)],[b,h]=[Math.floor((v.z0-o.z0)/o.sz),Math.ceil((v.z1-o.z0)/o.sz)],w=(P,O)=>{const[R,F]=[o.x0+P*o.sx,o.z0+O*o.sz];return[R,o.y(R,F),F]};for(let P=b;P<h;P++)for(let O=S;O<x;O++){const[R,F,$,r0]=[w(O,P),w(O,P+1),w(O+1,P+1),w(O+1,P)];if(!(Math.max(v.reach(R[0],R[2]),v.reach(F[0],F[2]),v.reach($[0],$[2]),v.reach(r0[0],r0[2]))<-2.4))for(const[i0,n0,q]of[[R,F,r0],[F,$,r0]]){r.set(n0[0]-i0[0],n0[1]-i0[1],n0[2]-i0[2]),l.set(q[0]-i0[0],q[1]-i0[1],q[2]-i0[2]);const u0=r.cross(l).normalize(),A0=U=>{c.push(U[0],U[1]+.012,U[2]),s.push(u0.x,u0.y,u0.z),u.push(...v.at(U[0],U[2])),i.push(v.land,v.reach(U[0],U[2]),v.ink,0)};if(Math.min(v.reach(i0[0],i0[2]),v.reach(n0[0],n0[2]),v.reach(q[0],q[2]))>1.8){for(const U of[i0,n0,q])A0(U);continue}const S0=(U,t0)=>[(U[0]+t0[0])/2,(U[1]+t0[1])/2,(U[2]+t0[2])/2],[B,L,G]=[S0(i0,n0),S0(n0,q),S0(q,i0)];for(const U of[i0,B,G,B,n0,L,G,L,q,B,L,G])A0(U)}}for(const P of a)A(P.x,P.z)===D&&f(P);for(const P of n)A(...P.line[P.line.length>>1])===D&&d(P);const g=new Qs;for(let P=k;P<c.length/3;P++)g.expandByPoint(new ie(c[P*3],c[P*3+2]));p.push({from:k,to:c.length/3,box:g})}function f(D){const v=D.k<3?[X0.K+12,2*X0.K+4+D.k*128,740,120]:[3*X0.K+4+(D.k-3)%2*192,2*X0.K+4+(D.k-3>>1)*192,184,184],[k,S]=[Math.cos(D.ry),Math.sin(D.ry)],x=(b,h)=>{const[w,g]=[(b-.5)*D.l,(h-.5)*D.w];c.push(D.x+w*k+g*S,.02,D.z-w*S+g*k),s.push(0,1,0),u.push((v[0]+b*v[2])/X0.W,1-(v[1]+h*v[3])/X0.H),i.push(8,1,D.a,0)};x(0,0),x(0,1),x(1,1),x(0,0),x(1,1),x(1,0)}function d(D){const v=D.line.length-1,k=S=>{const[x,b]=[D.line[Math.max(0,S-1)],D.line[Math.min(v,S+1)]],h=Math.hypot(b[0]-x[0],b[1]-x[1])||1,w=D.w(S/v)/2,[g,P]=[-(b[1]-x[1])/h*w,(b[0]-x[0])/h*w];return[D.line[S][0]-g,D.line[S][1]-P,D.line[S][0]+g,D.line[S][1]+P]};for(let S=0;S<v;S++){const[x,b]=[k(S),k(S+1)];for(const[h,w,g]of[[x,0,S],[x,1,S],[b,1,S+1],[x,0,S],[b,1,S+1],[b,0,S+1]])c.push(h[w*2],.024,h[w*2+1]),s.push(0,1,0),u.push((X0.K+12+g/v*740)/X0.W,1-(2*X0.K+4+D.k*128+w*120)/X0.H),i.push(8,1,D.a,0)}}const z=new at;z.setAttribute("position",new y0(c,3)),z.setAttribute("normal",new y0(s,3)),z.setAttribute("uv",new y0(u,2)),z.setAttribute("aSpill",new y0(i,4));const y=new Ve({roughness:.93,metalness:0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-3}),M=Je(t,"climb-dat");y.onBeforeCompile=D=>{D.uniforms.tClGround={value:M},D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aSpill;
varying vec4 vSpill;
varying vec2 vClUv;
varying vec3 vClPos;`).replace("#include <project_vertex>",`${Jn}
  vSpill = aSpill;
  vClUv = uv;`),D.fragmentShader=D.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vSpill;
varying vec2 vClUv;
varying vec3 vClPos;
uniform sampler2D tClGround;
vec3 clFire = vec3( 0.0 );
const vec2 CL_SIZE = vec2( ${X0.W}.0, ${X0.H}.0 );
vec3 clTile( vec2 cell, vec2 q ) {
vec2 px = cell * ${X0.K}.0 + ${X0.P}.0 + fract( q ) * ${X0.N}.0;
vec2 dx = dFdx( q ) * ${X0.N}.0 / CL_SIZE; vec2 dy = dFdy( q ) * ${X0.N}.0 / CL_SIZE;
return textureGrad( tClGround, vec2( px.x, CL_SIZE.y - px.y ) / CL_SIZE, dx, dy ).rgb;
}`).replace("#include <map_fragment>",`
{
vec3 INK = vec3( 0.022, 0.023, 0.03 );
if ( vSpill.x > 7.5 ) {
float k = 1.0 - dot( texture2D( tClGround, vClUv ).rgb, vec3( 0.3333 ) );
diffuseColor = vec4( INK, smoothstep( 0.3, 0.8, k ) * vSpill.z );
} else {
float land = floor( vSpill.x + 0.5 );
vec2 cell = vec2( mod( land, 4.0 ), floor( land / 4.0 + 0.01 ) );
vec3 g = sqrt( clTile( vec2( 0.0, 2.0 ), vClUv.yx * vec2( 0.11, 0.2 ) ) );
vec3 g2 = sqrt( clTile( vec2( 0.0, 2.0 ), vClPos.xz * 0.31 ) );
float e = vSpill.y + ( g.g - 0.5 ) * 2.2 + ( g.r - 0.5 ) * 1.5 + ( g2.g - 0.5 ) * 0.7;
vec3 c = clTile( cell, vClUv * ( land == 3.0 || land == 5.0 ? 0.105 : 0.19 ) );
if ( land == 3.0 ) c = mix( vec3( 0.72, 0.78, 0.9 ), c, 0.5 );
float cover = smoothstep( -0.03, 0.13, e );
c *= mix( 0.78, 1.0, smoothstep( 0.0, 0.45, e ) );
float wash = smoothstep( -1.5, 0.05, e ) * 0.5 * ( 0.4 + 0.6 * g2.g );
float dry = smoothstep( 0.52, 0.66, g.r * 0.72 + g2.b * 0.28 ) * smoothstep( -1.7, -0.5, e ) * ( 1.0 - smoothstep( 0.15, 1.1, e ) ) * vSpill.z;
float al = max( cover, wash );
c = mix( c, INK, dry );
diffuseColor = vec4( c, max( al, dry * 0.94 ) );
if ( land > 5.5 && land < 6.5 ) clFire = c * vec3( 1.0, 0.62, 0.35 ) * smoothstep( 0.16, 0.75, c.r - c.b * 1.5 ) * cover * 1.25;
}
}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += clFire;`)},y.customProgramCacheKey=()=>"climb-spill",t.track(y);const N=new V0(t.track(z),y);return N.receiveShadow=!0,N.renderOrder=-4,N.name="climb-spill",t.group.add(N),t.updaters.push((D,v,k)=>{let[S,x]=[0,0];for(const b of p)b.box.min.y<k.z+15&&b.box.max.y>k.z-25&&b.box.min.x<k.x+30&&b.box.max.x>k.x-30&&(x||(S=b.from),x=b.to);z.setDrawRange(S,x-S),N.visible=x>S}),N}function Zc(t,e){const[a,n]=[150,84.4],o=new j0(a,n,1,1),c=Je(t,"climb-duoi"),s=new Ye({map:c,fog:!1,color:new W(1,.97,.92)}),u={value:new it(...new W(e).toArray(),.3)};s.onBeforeCompile=p=>{p.uniforms.uClHaze=u,p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
uniform vec4 uClHaze;`).replace("#include <map_fragment>",`#include <map_fragment>
vec2 clE = min( vMapUv, 1.0 - vMapUv );
diffuseColor.rgb = mix( pow( diffuseColor.rgb, vec3( 1.4 ) ), uClHaze.rgb, max( uClHaze.a, 1.0 - smoothstep( 0.0, 0.1, min( clE.x, clE.y ) ) ) );`)},s.customProgramCacheKey=()=>"climb-below",t.track(s);const i=new V0(t.track(o),s);i.name="climb-below",i.renderOrder=-9,i.frustumCulled=!1;const r=new s0(0,-27,-21).normalize();i.quaternion.setFromUnitVectors(new s0(0,0,1),r.clone().negate());const l=62,A=new s0(0,-r.z,r.y);return t.group.add(i),t.updaters.push((p,f,d)=>{const z=Math.min(1,Math.max(0,(92-d.z)/116));i.visible=d.z>-37,i.position.copy(A).multiplyScalar((.5-z)*25).addScaledVector(r,l),i.position.x=d.x*.72+Math.sin(f*.02)*.6,i.position.z+=d.z,u.value.w=.16-.1*z}),i}function ae(t,e){const a=Math.max(Z(11,5,Math.hypot(t-13,(e+11)*1.2)),Z(11,5,Math.hypot(t+29,(e+13)*1.3))),n=G0(t*.045,e*.045,611,3)+.3*a;return Math.min(1,Math.max(0,(n-.27)*6))}function Vc(t){const e=t.material;if(!e.isShaderMaterial)return;const a="float alpha = smoothstep(-0.4, 2.6, vEdge + (h - 0.5) * 5.0);";e.fragmentShader.includes(a)&&(e.fragmentShader=e.fragmentShader.replace(a,`${a}
float bank = fract(-(vP.z + vP.x * 0.24 + sin(vP.x * 0.11) * 2.6) / 17.0 + (c.r - 0.5) * 0.75 + (a.r - 0.5) * 0.3);
float here = smoothstep(-42.0, -29.0, vP.z);
float foot = smoothstep(0.02, 0.5, bank);
float crest = smoothstep(0.55, 0.93, bank) * (1.0 - smoothstep(0.955, 1.0, bank));
float over = smoothstep(0.955, 1.0, bank);
vec3 inkwash = col * vec3(0.6, 0.76, 0.82);
col = mix(col, mix(mix(inkwash, col, foot), inkwash, over) + uLight * vec3(0.15, 0.1, 0.02) * crest, here);
alpha *= 1.0 - here * smoothstep(3.0, 8.0, vEdge) * 0.72 * max(1.0 - foot, over);`))}const T0=(t=0,e=0,a=0)=>new s0(t,e,a);function jc(t,e){Cc(t),Jc(t),t1(t),e1(t),o1(t),n1(t),s1(t),a1(t),Qc(t),c1(t,e),r1(t),i1(t),l1(t),Kc(t)}function Kc(t){const{paper:e,wood:a,line:n,rock:o,leaf:c}=t.high,s=[...e.build(t.b,t.sheets),...a.build(t.b,t.wood),...o.build(t.b,t.stone,{cast:!1}),...c.build(t.b,t.needles,{cast:!1}),...n.build(t.b,t.lines,{cast:!1,receive:!1})];for(const u of s)u.name="climb-high";t.b.updaters.push((u,i,r)=>{const l=Z(-33,-37.5,r.z);for(const A of s)A.position.y=-15*l,A.visible=l<1&&r.z<9})}function Qc(t){const[e,a]=[le.x+3.4,le.z-1],n=d0([new $t(.85,1.12,.42,9).translate(0,.2,0),new ot(1.16,1.75,.36,3,4,1).translate(0,1.2,0),new $t(.58,.58,.36,12).rotateX(Math.PI/2).translate(0,2.08,0)]),o=wt(Hn(n,.6),(s,u,i,r,l,A,p)=>p.setScalar((.5+.5*Z(.2,1.5,u))*(.86+.14*l)*(.9+.2*G0(s*3+i,u*2.4,91,2)))),c=o.getAttribute("position");for(let s=0;s<c.count;s++){const[u,i]=[c.getX(s),c.getY(s)],r=Z(2,2.7,i)*Z(.05,.5,u)*.12;c.setXYZ(s,u*(1+(.1*Lt(Math.round(u*9),Math.round(i*9),5)-.02)*Z(.5,0,i)),i*.86-r,c.getZ(s))}o.computeVertexNormals(),t.put(o,e,0,a,0,1.02,.045,0,0,t.hewn),t.marks.push({k:1,x:e-.4,z:a+1.7,ry:.25,l:2.6,w:.5,a:.8})}function Cc(t){const e=[1,2,3,4].map(u=>Pc(u,.1)),a=[1,2,3].map(u=>Sc(u)),n=t.leaf(qe(71,xt.grass,.42,.8)),o=new W(1.6,1.75,.85),c=new W;let s=0;for(const u of t.L.segments){const i=Math.hypot(u.bx-u.ax,u.bz-u.az),[r,l]=[(u.bx-u.ax)/i,(u.bz-u.az)/i],A=Math.atan2(r,l);for(let p=0;p<i;p+=t.blank(u.az+l*p)<Dn?1.16:1.42){const[f,d]=[u.ax+r*p,u.az+l*p];s++;const z=t.blank(d);if(t.L.clearings.some(D=>Math.hypot(f-D.x,d-D.z)<D.r*.66)||Math.hypot(f-V.x,d-V.z)<V.r+1.6||me(f,d))continue;if(z<Dn){const D=x=>Lt(s*11,x,7),v=2+Math.floor(D(1)*2.6);let k=-2.35-D(2)*.5;const S=2.35+D(3)*.5;for(let x=0;x<v;x++){const b=x===v-1?S-k:(S-k)/(v-x)*(.72+Lt(s*11+x,5,7)*.56),h=$=>Lt(s*11+x,$,13),[w,g]=[k+b/2,h(1)<.16];k+=b+.05;const P=($,r0)=>[f+l*$+r*r0,d-r*$+l*r0];if(h(2)<.09){for(const $ of[-.3,.35])n.add(...(r0=>[r0[0],0,r0[1]])(P(w+$,$)),h(3)*g0,.9,.75,.9,o);continue}const O=D0(e[(x+s)%4].clone(),c.setRGB(.66,.5,.31).multiplyScalar(.72+h(4)*.5));O.scale(g?b*.6:b,2.1,g?.7:1.02);const[R,F]=P(g?w-b*.18:w,(h(5)-.5)*.1);t.put(O,R,.01-h(6)*.07,F,A+(h(7)-.5)*(g?.3:.05),1,.03,.13,(h(8)-.5)*.05,t.hewn),h(9)<.34&&n.add(...($=>[$[0],0,$[1]])(P(w+(h(10)-.5)*b,-.58)),h(3)*g0,.75,.6,.75,o)}continue}const y=Z(.3,.95,z)*.75;let M=-2.1+(Lt(s,3,5)-.5)*.7,N=0;for(;M<1.75;){N++;const D=g=>Lt(s*7+N,g,5),v=D(11)<y,k=v?1.9:1.15+D(1)*1.1,[S,x]=[M+k/2,(D(2)-.5)*.34];if(M+=k+.1+D(4)*.22,D(5)<.08)continue;const[b,h]=[f+l*S+r*x,d-r*S+l*x];if(t.L.sdf(b,h)>-.45)continue;const w=A+(D(6)-.5)*.2;if(v){const g=a[Math.floor(D(7)*3)],P=.94+D(8)*.12;t.paint.add(g.block,b,.02,h,w,P),t.paper.add(g.leaves,b,.02,h,w,P)}else{const g=D0(e[N%4].clone(),new W(.5,.48,.41).multiplyScalar(.8+D(9)*.4));g.scale(k,1.3,.72+D(10)*.3),t.put(g,b,.015,h,w,1,.035,0,0,t.hewn)}}}}for(const u of e)u.dispose();for(const u of a)u.block.dispose(),u.leaves.dispose()}const Dt={x:15.4,z:54.2},Dn=.2;function Go(t,e,a=.5){const n=Math.hypot(e.x-t.x,e.z-t.z),[o,c]=[(e.x-t.x)/n,(e.z-t.z)/n],[s,u]=[t.x+(e.x-t.x)*a,t.z+(e.z-t.z)*a];return{x:s,z:u,ux:o,uz:c,at:(i,r)=>[s-c*i+o*r,u+o*i+c*r]}}function Jc(t){const e=Go(Xn,st[0],.5),a=12036236,[n,o]=e.at(-4.9,-.2),[c,s]=e.at(4.7,.2),u=Math.min(5.4,t.room(n,o,0,1.2)),i=.55,r=t.seat(n,o,1.4);t.put(Ue(5,1.5,u,1.3,.75,.5,()=>!0,a),n,r-.3,o,i,1,.055,0,0,t.hewn);const l=d0([new ot(3.3,.5,1.1).translate(.75,0,0),new ot(2.5,.36,1.5).translate(.35,.43,0),new ot(1.9,.24,1.9).translate(0,.73,0)]);t.put(L0(l,a,6,0,.35),n,r-.1+u,o,i,1,.055,0,0,t.hewn);const A=t.seat(c,s,1.4),p=Math.min(1.5,t.room(c,s,0,.6));t.put(Ue(9,1.5,1.8,1.3,.75,.4,(z,y)=>y<p*(.7+.3*Math.sin(z*4)),a),c,A-.3,s,i,1,.05,0,0,t.hewn);const[f,d]=e.at(6,2.4);t.put(L0(new ot(2.6,.5,1),a,7,.2,.35),f,Math.max(-.4,t.height(f,d))+.1,d,1.2,1,.05,.12,.2,t.hewn)}function t1(t){const[e,a]=[-27.2,-7.8],[n,o]=[-21.6,-12.8],c=Math.min(5.6,t.room(e,a,0,1),t.room(n,o,0,1)),[s,u]=[T0(e,c,a),T0(n,c+.3,o)];for(const r of[s,u]){const l=t.seat(r.x,r.z,1);t.put(Ro(T0(r.x,l-.5,r.z),T0(r.x+.25,r.y+.5,r.z-.2),.16,r===s?3:8),0,0,0,0,1,.045),t.put(qo(T0(r.x+.22,r.y,r.z-.18),.16,3,1),0,0,0,0,1,.02)}t.paint.push(L0(En(s.x+.2,s.y,s.z,u.x+.2,u.y,u.z,.55,.05,10),13081178,2,0),s.z);const i=T0();for(const[r,l]of[[0,.2],[1,.5],[2,.8]]){Cs(s.x+.2,s.y,s.z,u.x+.2,u.y,u.z,.55,l,i);const A=[5,5.6,4.8][r],p=new j0(1.35,A,3,9),f=p.getAttribute("position");for(let y=0;y<f.count;y++)f.setZ(y,.12*Math.sin(f.getY(y)*1.6+r*2)-.1);p.computeVertexNormals();const d=p.getAttribute("uv");for(let y=0;y<d.count;y++)d.setXY(y,1-d.getX(y),d.getY(y));const z=Yt(p,Wt.scroll(r),()=>1,(y,M)=>(1-M)*.8,!0);z.rotateX(-.12).rotateY(.35).translate(i.x,i.y-A/2-.05,i.z),t.paper.push(z,i.z),t.put(ue([T0(-.8,0,0),T0(0,.02,0),T0(.8,0,0)],.06,.06,5),i.x,i.y-.05,i.z,.35,1,.025)}}const Nn=[[[[-.45,.45],[-.2,.46],[.08,.44]],.05],[[[.2,.45],[.34,.44],[.45,.45]],.04],[[[-.45,.42],[-.46,.1],[-.44,-.16]],.05],[[[-.45,-.28],[-.45,-.38],[-.43,-.45]],.04],[[[-.38,-.45],[0,-.44],[.3,-.46]],.05],[[[.45,.38],[.44,.1],[.46,-.22]],.05],[[[-.37,.27],[-.24,.37],[-.08,.29]],.07],[[[-.27,.24],[-.2,.2],[-.11,.19]],.05],[[[-.33,.17],[-.24,.09],[-.31,.02]],.07],[[[-.17,.1],[-.12,.05],[-.06,.08]],.06],[[[.05,.33],[.15,.38],[.23,.29]],.07],[[[.23,.29],[.29,.2],[.36,.25]],.06],[[[.07,.2],[.17,.23],[.19,.11]],.06],[[[.33,.37],[.38,.34],[.36,.3]],.06],[[[.07,.03],[.22,.02],[.36,.11]],.07],[[[-.36,-.08],[-.22,-.03],[-.09,-.1]],.07],[[[-.31,-.15],[-.34,-.28],[-.23,-.37]],.07],[[[-.18,-.1],[-.13,-.23],[-.21,-.29]],.06],[[[-.06,-.17],[-.04,-.29],[-.11,-.38]],.07],[[[.08,-.09],[.05,-.23],[.12,-.37]],.07],[[[.17,-.06],[.27,-.1],[.36,-.05]],.06],[[[.19,-.15],[.26,-.23],[.17,-.31]],.06],[[[.35,-.14],[.37,-.27],[.29,-.37]],.07]];function e1(t){const{x:e,z:a}=Dt,n=t.seat(e,a,2.2),o=Math.min(3.2,t.room(e,a,n,1.8)),c=new ot(o,o*.95,o,6,6,6),s=c.getAttribute("position");for(let v=0;v<s.count;v++){const k=new s0(s.getX(v)/o,s.getY(v)/(o*.95),s.getZ(v)/o),[,S,x]=[Math.abs(k.x),Math.abs(k.y),Math.abs(k.z)].sort((g,P)=>g-P),b=Z(.3,.5,S)*Z(.3,.5,x),h=Z(.5,.72,G0(k.x*5+k.y*3.1+9,k.z*5-k.y*3.7+4,417,2));k.multiplyScalar(1-b*(.035+.2*h));const w=1-.16*Z(.1,-.5,k.z);s.setXYZ(v,k.x*o*w,k.y*o*.95*w,k.z*o)}const u=new W(11020826),i=new W(13208176),r=new W(6034445),l=v=>wt(Hn(v,.7),(k,S,x,b,h,w,g)=>{const[,P,O]=[Math.abs(k),Math.abs(S),Math.abs(x)].sort(($,r0)=>$-r0),R=Z(.4,.5,P/o)*Z(.4,.5,O/o),F=G0(k*1.3+S*.9+3,x*1.3-S*1.1+7,431,3);g.copy(u).lerp(r,.75*Z(.1*o,-.5*o,S)+.3*Z(.55,.35,F)).lerp(i,Math.min(.8,R*.55+Z(.58,.72,F)*.5)),g.multiplyScalar(.85+.25*Math.max(0,h))}),A=new To(o*.2,o*.085,5,9,Math.PI).scale(1.15,1.2,1.5).rotateX(-Math.PI/2).translate(0,0,-o*.46),p=d0([l(c),l(A)]);t.put(p,e,n+o*.16,a,.35,1,.05,-.3,-.16,t.hewn);const f=[];for(const[v,k]of Nn)for(const S of[!0,!1]){const x=Ut(v.map(([h,w])=>[h*o*.84+(S?.03:0),w*o*.8-(S?.035:0)]),k*o*(S?1:1.05));x.translate(0,-.03*o,o/2+(S?.012:.022));const b=x.getAttribute("normal");for(let h=0;h<b.count;h++)b.setXYZ(h,0,0,1);f.push(wt(x,(h,w,g,P,O,R,F)=>F.set(S?14722184:3935240)))}const d=d0(f);t.hewn.add(d,e,n+o*.16,a,.35,1,1,1,-.3,-.16),d.dispose();const[z,y]=[.62,.78];let M=1.5;for(;M<6&&t.L.sdf(e+z*M,a+y*M)>-.8;)M+=.1;const N=Nn.filter((v,k)=>k%7!==4).map(([v,k])=>Ut(v.map(([S,x])=>[-S*o*.8,x*o*.8]),k*o*.9)),D=d0(N).rotateX(-Math.PI/2).rotateY(.5).translate(e+z*M,.035,a+y*M);t.ink.push(wt(D,(v,k,S,x,b,h,w)=>w.set(9322544).lerp(i,.55*Z(.4,.65,G0(v*1.7,S*1.7,433,2)))),a);for(const[v,k,S]of[[1.2,2.6,1.2],[2.4,3.2,.8]])t.marks.push({k:3,x:e+v,z:a+k,ry:1,l:S*1.6,w:S*1.6,a:.8})}function o1(t){const[e,a]=[8.9,-23.6],n=t.seat(e,a,2.4),o=Math.min(10.5,t.room(e,a,0,1)),c=new $t(.34,.42,o*.66,9,4).translate(0,o*.62,0),s=[L0(c,8138530,3,0,.45)];for(const[f,d]of[[.33,.52],[.9,.44],[.94,.36]])s.push(L0(new $t(d,d,o*.035,9).translate(0,o*f,0),13936208,4,0,.3));s.push(L0(new To(.2,.05,4,8).translate(0,o*.98,0),13081178,5,0)),t.put(d0(s),e,n-.4,a,.4,1,.06,-.1,.24);const u=new Js([[.05,-.25],[.95,.02],[.92,.5],[.66,1.3],[.44,2.2],[.4,3]].map(([f,d])=>new ie(f,d*o/9)),11),i=u.getAttribute("position");for(let f=0;f<i.count;f++){const d=Math.atan2(i.getZ(f),i.getX(f)),z=1+.13*Math.sin(d*7)*Z(1.6,.2,i.getY(f));i.setXYZ(f,i.getX(f)*z,i.getY(f),i.getZ(f)*z)}u.computeVertexNormals(),t.put(L0(u,1381916,6,0,.9),e,n-.4,a,.4,1,0,-.1,.24),t.marks.push({k:4,x:e-2.9,z:a+.4,ry:.4,l:4.6,w:4.4,a:1});const r=new St([T0(e-1.6,0,a+.2),T0(5,0,-21.4),T0(1.2,0,-21.7),T0(-.9,0,-25),T0(.5,0,-28.6),T0(-.2,0,-33.4)]);t.sweeps.push({k:2,a:.94,line:r.getPoints(44).map(f=>[f.x,f.z]),w:f=>1.9*(.35+.65*Math.sin(Math.PI*Math.min(1,.12+f*.8)))});const l=[],A=t.seaAt(a)-1;for(let f=0;f<6;f++){const[d,z]=[.62+t.rng()*.3,-1.5+f*.55+t.rng()*.25],y=A*(.45+t.rng()*.55);let M=null;for(let N=0;N<=7;N++){const D=N/7,v=d*(N?1:.3)*(1-.88*Math.sqrt(D))*(.75+.5*t.rng()),k=1.3+.7*Math.abs(Math.sin(f*2.1)),S=[z-v/2,.15+(y-.15)*D*D,k+Math.sqrt(D)*1.9,z+v/2,.15+(y-.15)*D*D,k+Math.sqrt(D)*1.9];M&&l.push(M[0],M[1],M[2],S[0],S[1],S[2],S[3],S[4],S[5],M[0],M[1],M[2],S[3],S[4],S[5],M[3],M[4],M[5]),M=S}}const p=new at;p.setAttribute("position",new y0(l,3)),p.computeVertexNormals(),t.paint.push(L0(d0([p]),1052950,2,0,.6).translate(e,0,a),a)}function n1(t){const e=Go(st[4],st[5],.5),[a,n]=e.at(-6,.4),o=t.seat(a,n,2.6),c=new ta,[s,u]=[2.5,1.7];for(let d=0;d<=24;d++){const z=d/24*g0,y=Math.pow(Math.pow(Math.abs(Math.cos(z)),4)+Math.pow(Math.abs(Math.sin(z)),4),-.25);d?c.lineTo(Math.cos(z)*s*y,Math.sin(z)*u*y):c.moveTo(s*y,0)}const i=new ea;for(let d=0;d<=20;d++){const z=d/20*g0,y=.25+Math.cos(z)*1.75,M=Math.sin(z)*1.12;d?i.lineTo(y,M):i.moveTo(y,M)}c.holes.push(i);const r=new oa(c,{depth:.6,bevelEnabled:!0,bevelSize:.1,bevelThickness:.1,bevelSegments:1,curveSegments:1}).rotateX(-Math.PI/2);t.put(L0(r,5659758,5,.2,.5),a,o-.1,n,.42,1,.06,0,0,t.hewn);const l=new Ke(1,20).rotateX(-Math.PI/2).scale(1.78,1,1.15);t.paint.add(L0(l,460812,2,0,0),a+.25*Math.cos(.42),o+.34,n-.25*Math.sin(.42),.42),l.dispose();const A=Ut([[-1,0],[0,.12],[1,0]],.09);A.rotateX(-Math.PI/2).rotateY(.6).translate(a+.1,o+.37,n-.3),t.inked(A,.75,n);const[p,f]=e.at(-2.2,1.6);t.marks.push({k:5,x:p,z:f,ry:.3,l:3,w:3,a:.95},{k:1,x:p+1,z:f-1.6,ry:.5,l:4.4,w:.9,a:.85})}const E0=Go(st[5],st[6],.52),ts=4.6;function me(t,e,a=0){const[n,o]=[t-E0.x,e-E0.z];return Math.abs(n*E0.ux+o*E0.uz)<ts+a&&Math.abs(n*E0.uz-o*E0.ux)<7}function s1(t){const[e,a]=[9.4,ts*2+3.2];for(let n=0;n<2;n++){const o=new j0(e,a/2+.5,14,8).rotateX(-Math.PI/2),c=o.getAttribute("position");for(let u=0;u<c.count;u++){const[i,r]=[c.getX(u),c.getZ(u)+(n?1:-1)*(a/4)],l=Math.abs(i)/(e/2),[A,p]=[E0.x-E0.uz*i+E0.ux*r,E0.z+E0.ux*i+E0.uz*r],f=Math.max(0,t.L.sdf(A,p));c.setXYZ(u,i,.018+n*.012-Math.min(1.6,.55*f*f)+.05*Math.sin(r*1.3)*Z(.8,1,l),r)}o.computeVertexNormals();const s=Yt(o,Wt.page,(u,i)=>.98-.12*Math.pow(Math.abs(u-.5)*2,4)-.1*Math.pow(Math.abs(i-.5)*2,6),()=>0);s.rotateY(Math.atan2(E0.ux,E0.uz)).translate(E0.x,0,E0.z),t.paper.push(s,E0.z)}for(const n of[-1,1]){const[o,c]=E0.at(0,n*(a/2-.1)),s=T0(-E0.uz,0,E0.ux),[u,i]=[s.clone().multiplyScalar(-e/2+.2),s.clone().multiplyScalar(-e/2+1.5)],[r,l]=[s.clone().multiplyScalar(e/2-1.5),s.clone().multiplyScalar(e/2-.2)];for(const[A,p]of[[u,i],[r,l]])t.put(L0(ue([A,A.clone().lerp(p,.5),p],.2,.2,7),7025702,3,0,.3),o,.1,c,0,1,.045)}}function a1(t){const e=le.z-7.6,[a,n]=[3.6,7.6],{paper:o,wood:c,line:s}=t.high,u=(y,M)=>{s.push(No(y,M),0),c.push(y,0)};for(const y of[-1,1]){const M=new j0(a,n,12,14),N=M.getAttribute("position"),D=M.getAttribute("uv");for(let b=0;b<N.count;b++){const h=N.getY(b)/n+.5,w=(N.getX(b)/a+.5)*(y<0?1:-1)+(y<0?0:1),g=1-(.1+.32*h+.16*(G0(h*5,3.3,77,3)-.5)+.05*Math.sin(h*31))*1,P=w*g*a;N.setXYZ(b,y*(a/2+.05-P),h*n,.35*Math.sin(w*2.6)*Math.sin(h*3)+.6*Math.pow(w,3)*(.4+h)),D.setXY(b,y<0?w*g*.5:1-w*g*.5,h)}if(M.computeVertexNormals(),y>0){const b=M.index;for(let h=0;h<b.count;h+=3){const w=b.getX(h+1);b.setX(h+1,b.getX(h+2)),b.setX(h+2,w)}M.computeVertexNormals()}const v=Yt(M,Wt.page,()=>1,(b,h)=>.25*h),k=y*5.05,S=Math.min(0,t.seat(k+y*1.6,e,1.1));v.rotateX(-.16).rotateY(-y*.3).translate(k,.15,e),o.push(v,0);const x=y*6.65;u(Ro(T0(x,S-.6,e+.35),T0(x+y*.25,n+.9,e-.95),.24,60+y),.055);for(const b of[.35,.86])u(qo(T0(x+y*.25*b,S+n*b+.3,e+.3-1.15*b),.24,3,b>.5?1.6:0),.02)}const i=13,r=Yt(new j0(1.15,1.6,3,4).rotateX(-1.2),Wt.leaf(2),()=>1,(y,M)=>.5*M),l=new Eo(t.b.track(r),t.sheets,i);l.frustumCulled=!1,t.b.group.add(l);const[A,p,f,d,z]=[new gt,new fe,new je,T0(),T0()];t.b.updaters.push((y,M,N)=>{const D=Z(-33,-37.5,N.z);if(l.visible=N.z<-2&&D<1,!!l.visible){for(let v=0;v<i;v++){const k=(M*(.075+v%4*.012)+v*.377)%1,S=v*2.4+k*5,x=(v%2?1:-1)*(3+v%5*1.5);d.set(x*(1-.72*Z(.3,.75,k))+Math.sin(S)*.7,1.2+v*1.7%4+Math.sin(S*1.3)*.6+k*2,-12-k*25),f.set(.5*Math.sin(S*1.7),S*.4,.6*Math.sin(S+1)),z.setScalar(Math.min(1,k*8,(1-k)*7)*(.8+v%3*.25)*(1-D)),l.setMatrixAt(v,A.compose(d,p.setFromEuler(f),z))}l.instanceMatrix.needsUpdate=!0}})}function c1(t,e){for(const[a,n,o]of[[-24.6,84.6,1.5],[-22.5,80.4,1.2],[-13.6,72.4,1.1],[4.6,76.8,.38],[19.6,57.2,1.1],[35.4,53.6,1.2],[36.2,57.4,.9],[14.8,41.6,1.2],[31.6,33.8,1.3],[15.8,26.4,1.2],[-3.4,15.4,1.3],[-9.6,9.4,1.4],[-24.6,13.8,1.1],[-13.2,2.6,1.3],[-10.8,-3.4,1.2],[-30,-9.6,1.2],[-5.6,-9.4,1.1],[-8.6,-26.6,1.1],[11.6,-18.4,1.3]])t.L.sdf(a,n)>.5&&Math.hypot(a-Dt.x,n-Dt.z)>3&&t.tree(a,n,o);e.forEach(([a,n,o,c],s)=>{s%3&&t.tree(a,o,.9+t.rng()*.5,void 0,n,c)});for(let a=0;a<260;a++){const[n,o]=[-44+t.rng()*88,-30+t.rng()*130],c=t.L.sdf(n,o);c<1.4||c>3||t.height(n,o)>-.5||!Ft(n,o)||G0(n*.2,o*.2,401,2)<.6||t.tree(n,o,Math.min(.75,t.room(n,o,0,1)/3+.2),void 0,-.7)}}function r1(t){const e=[31,37].map(Nc);for(let a=-40;a<66;a+=1.55)for(let n=-44;n<46;n+=1.55){const[o,c]=[n+(t.rng()-.5)*1.3,a+(t.rng()-.5)*1.3],s=t.L.sdf(o,c);if(s>2||s<-1.5||t.L.pathDist(o,c)<2.7||!Ft(o,c)||me(o,c,1)||Fo(t,o,c,.2)||G0(o*.16,c*.16,93,2)<.5)continue;const u=t.height(o,c);u<-.3||t.paint.add(e[t.rng()*2|0],o,u,c,t.rng()*g0,.85+t.rng()*.6)}for(const a of e)a.dispose()}function i1(t){const e=(a,n,o,c,s,u,i=.8)=>{t.marks.push({k:a,x:n,z:o,ry:c,l:s,w:u,a:i})};e(1,-18.6,21.6,.7,5,1,.8),e(3,-19.2,17,0,1.8,1.8,.8),e(2,-22.4,6,.9,5.2,1.1,.85),e(5,-20.8,1,0,2.2,2.2,.85),e(0,-11.4,-10.6,.6,5.2,1.1,.9),e(6,-10.2,-14.6,0,2.2,2.2,.9),e(1,2.6,-21.4,.3,5.2,1.1,.9),e(4,3.4,-26,0,2.4,2.4,.9);for(const a of[...st.slice(2),le])for(let n=0;n<7;n++){const o=t.rng()*g0,[c,s]=[a.x+Math.cos(o)*a.r*(.35+t.rng()*.45),a.z+Math.sin(o)*a.r*(.35+t.rng()*.45)],u=.7+t.rng()*1.6;if(t.L.sdf(c,s)>-.6||Fo(t,c,s,-1))continue;const i=Ut([[-u,0],[-u*.5,.18*(t.rng()-.5)],[0,.35*(t.rng()-.5)],[u*.6,.3*(t.rng()-.5)],[u,0]],.05);i.rotateX(-Math.PI/2).rotateY(o+.6).translate(c,.03,s),t.inked(i,.22,s)}}const Fo=(t,e,a,n)=>t.spills.some(o=>e>o.x0&&e<o.x1&&a>o.z0&&a<o.z1&&o.reach(e,a)>n);function l1(t){const e=(n,o)=>{const[c,s]=[t.L.sdf(n+.3,o)-t.L.sdf(n-.3,o),t.L.sdf(n,o+.3)-t.L.sdf(n,o-.3)],u=Math.hypot(c,s)||1;return[c/u,s/u]},a=[];for(let n=-40;n<78;n+=2)for(let o=-44;o<46;o+=2){if(Math.abs(t.L.sdf(o,n))>1.2||t.blank(n)<.1)continue;let[c,s]=[o,n];const u=()=>{for(let p=0;p<3;p++){const[f,d]=e(c,s),z=t.L.sdf(c,s)-.05;[c,s]=[c-f*z,s-d*z]}};if(u(),a.some(([p,f])=>Math.hypot(p-c,f-s)<1.5))continue;const i=[],r=16+t.rng()*16;for(let p=0;p*.55<r&&!(!Ft(c,s)||me(c,s,.4)||Fo(t,c,s,1)||p>6&&a.some(([z,y])=>Math.hypot(z-c,y-s)<.5));p++){i.push([c,s]);const[f,d]=e(c,s);[c,s]=[c-d*.55,s+f*.55],u()}if(i.length<8)continue;a.push(...i);const l=t.blank(i[0][1]),A=(.6+.5*t.rng())*(.45+.6*l);t.sweeps.push({k:Math.floor(t.rng()*3),line:i,a:.55+.42*Z(0,.3,l),w:p=>A*(.55+.45*Math.sin(p*i.length*.21+i[0][0]))})}}const u1=16183008,A1=[[Dt.x,Dt.z,3.8],[9.2,-24.2,2.6],[-7,16.4,3.4],[-27,-8,2.2],[-21.6,-12.8,2.2],[-24.4,-9.6,2.4],[-13.4,78.2,2.2]],In=(t,e)=>A1.some(([a,n,o])=>Math.hypot(a-t,n-e)<o),Ft=(t,e)=>Math.hypot(t-V.x,e-V.z)>31||Math.abs(t)<7&&e>-40;function f1(t,e){const{b:a}=t,{L:n,rng:o,blank:c,height:s,seaAt:u,flank:i,basin:r,firm:l}=e,A={mist:13028815},p=Bc(n),f=(H,E)=>p.some(([T,_])=>Math.hypot(T-H,_-E)<5),d=new W(.72,.79,.9),z=yo(a,A),y=yo(a,A,!0),M=Wc(a),N=On(a,{sway:.22}),D=new So(a.bandSize,e.high.line),v=new lt(a.bandSize),k=new So(a.bandSize,e.high.paper),S=new lt(a.bandSize),x=[0,1,2,3].map(H=>Do(710+H*7)).concat([0,1,2,3].map(H=>bn(810+H*9)),[0,1].map(H=>Do(850+H*7,2,!0,7))),b=x.map(H=>a.batch(H,z)),[h,w]=[[.036,.42],[.024,.2]].map(([H,E])=>x.map((T,_)=>No(_>3&&_<8?bn(810+(_-4)*9,2):T,H,.75,.02,E))),[g,P,O,R,F]=[new gt,new fe,new je,new s0,new s0],$=(H,E,T)=>E<u(T)-.8||E<.3&&E<s(H,T)-.35,r0=(H,E,T,_,K,e0,o0,l0,p0=0,w0=0)=>{const M0=Mc(H,g.compose(R.set(E,T,_),P.setFromEuler(O.set(p0,K,w0,"YXZ")),F.set(e0,o0,l0)),$);M0&&D.push(M0,_)},i0=new W;let n0=!1,q=!1;const u0=(H,E,T,_,K,e0,o0=K,l0,p0=Math.floor(o()*4))=>{const w0=.9+o()*.2;if(n0)return;i0.setRGB(w0,w0,w0),l0&&i0.multiply(l0);const M0=e0>K*1.25?q?8+p0%2:4+p0%4:p0%4;Po(T,E+2.1*e0)?e.high.rock.add(x[M0],H,E,T,_,K,e0,o0,0,0,i0):b[M0].add(H,E,T,_,K,e0,o0,i0),K>.9&&l0!==d&&r0((K>2?w:h)[M0],H,E,T,_,K,e0,o0)},A0=(H,E,T=1,_)=>{const K=s(H,E);if(K>-.25)return K;const e0=u(E)-2;return q=T<1.5,u0(H,e0,E,o()*g0,T*1.35,(.1-e0)/2.05,T*1.35,_,1),q=!1,-.05},S0=(H,E,T)=>{H.getAttribute("position").count?e.ink.push(Re(d0([H]),E),T):H.dispose()},B=[741,745,752,760,771].map((H,E)=>Dc(H,3,E<3?xt.pine:E===3?xt.broadleaf:xt.blossom)),L=B.map(H=>a.batch(H.leaves,N)),G=new W(.34,.4,.42),U=(H,E,T,_,K=A0(H,E,1)-.1,e0=!1)=>{const o0=Math.min(T,dt(n,H,E,K,1.4)/3.1);if(o0<.3||!Ft(H,E))return;const l0=_?_.g>1?4:3:Math.floor(o()*3),p0=o()*g0,w0=.85+o()*.3;if(e0)return;const M0=Z(.35,.9,c(E));e.paint.add(B[l0].wood,H,K,E,p0,o0,o0,o0,0,0,i0.setRGB(1-.6*M0,1-.55*M0,1-.45*M0)),(_?i0.copy(_):i0.setRGB(1,1.05,.82).lerp(G,M0*.85)).multiplyScalar(w0),Po(E,K+3.1*o0)?e.high.leaf.add(B[l0].leaves,H,K,E,p0,o0,o0,o0,0,0,i0):L[l0].add(H,K,E,p0,o0,o0,o0,i0)},t0={ctx:t,b:a,L:n,rng:o,blank:c,height:s,seaAt:u,paint:e.paint,roof:e.roof,glow:v,ink:e.ink,paper:k,hewn:S,line:D,leaves:N,sheets:M,wood:e.mPaint,stone:z,needles:N,high:e.high,lines:y,leaf:H=>a.batch(H,N),water:[],spills:[],marks:[],sweeps:[],rock:u0,tree:U,seat:A0,inked:S0,room:(H,E,T,_=1.2)=>dt(n,H,E,T,_),put:(H,E,T,_,K=0,e0=1,o0=.045,l0=0,p0=0,w0=e.paint)=>{if(w0.add(H,E,T,_,K,e0,e0,e0,l0,p0),o0>0){const M0=No(H,o0/e0);r0(M0,E,T,_,K,e0,e0,e0,l0,p0),M0.dispose()}H.dispose()}},f0=2.1;for(let H=n.bounds.minZ-4;H<=n.bounds.maxZ+6;H+=f0)for(let E=n.bounds.minX-6;E<=n.bounds.maxX+6;E+=f0){const[T,_]=[E+(o()-.5)*1.5,H+(o()-.5)*1.5],K=n.sdf(T,_),e0=Z(.3,.55,c(_));if(o()<.28+e0*.12||K<1.05+e0*.55||K>4.4||r(T,_)>0||In(T,_)||!Ft(T,_))continue;const o0=i(T,_),l0=(1.25+o()*.95)*(1+e0*.62);if(o0>.5){if(f(T,_)||o()<.4+e0*.35)continue;const F0=s(T,_),Q0=Math.min(.8+o()*1.3,dt(n,T,_,F0,1));Q0>.35&&u0(T,F0-.5,_,o()*g0,l0*.66,(Q0+.5)/2.1);continue}const p0=u(_)-2.6,w0=o()<.2?.5+o()*1.1:0,M0=(me(T,_,1.2)?-3.2:0)-(G0(T*.11,_*.11,207,2)<.5?e0*(2.6+o()*3.6):0)+Math.min(-.1-(K-1)*(.45+o()*.75)+w0,dt(n,T,_,0,1)*.6);u0(T,p0,_,o()*g0,l0,(M0-p0)/2.15)}for(const[H,E,T,_]of[[-30.4,11.2,2.1,-.7],[-27.2,13,1.9,-2.2],[-33.4,8.4,1.8,-1.6],[-24.6,13.6,1.5,-3.8]])u0(H,u(E)-2.6,E,H*1.7,T,(_-u(E)+2.6)/2.15);for(let H=n.bounds.minZ;H<=n.bounds.maxZ;H+=4)for(let E=n.bounds.minX;E<=n.bounds.maxX;E+=4){const[T,_]=[E+(o()-.5)*3.6,H+(o()-.5)*3.6],K=n.sdf(T,_),e0=Z(.3,.55,c(_));if(o()<.35+e0*.24||K<3.6+e0*.8||i(T,_)<.6||Math.hypot(T-1.6,_-59.6)<6.4||In(T,_)||f(T,_)||!Ft(T,_))continue;const o0=s(T,_),l0=Math.min(1.8+o()*4+e0*2,dt(n,T,_,o0,1.6)*.9,Math.hypot(T+28,_-28)<7?1.6:99);if(l0<.8)continue;const p0=(1.35+o()*1.2)*(1+e0*.4);u0(T,o0-.6,_,o()*g0,p0,(l0+.6)/2.1),q=!0,o()<.4-e0*.2&&u0(T+p0,o0-.6,_+.5,o()*g0,p0*.7,(l0*.5+.6)/2.1),q=!1}const h0=[];q=!0;for(let H=-76;H<=n.bounds.maxZ;H+=11.5)for(let E=n.bounds.minX-20;E<=n.bounds.maxX+20;E+=11.5){const[T,_]=[E+(o()-.5)*9,H+(o()-.5)*9],K=l(T,_);if(K<7||o()<.42||Math.hypot(T-V.x,_-V.z)<46)continue;const e0=dt(n,T,_,0,3),o0=u(_)-3,l0=o()<.7*Z(.3,.6,c(_)),p0=l0?Math.max(o0+7.5,-3.5-o()*6):Math.min(K<10?-1.6:-.5+o()*5,e0*.7-1.6),w0=p0-o0;if(w0<2)continue;const M0=_<-25&&Math.hypot(T-V.x,_-V.z)<85||Math.max(ae(T,_),ae(T,_+3),ae(T-3,_),ae(T+3,_))*Z(2.8,7,K)>.3,F0=(1.5+w0*.1+o()*1.2)*(l0?1.35:1);for(let Q0=0;Q0<(l0?3:4);Q0++){const Nt=Q0*1.9+o(),C0=Q0===0?1:.35+o()*.45,It=F0*(.55+.45*C0);n0=M0||o0+w0*C0<u(_)+1.6,u0(T+(Q0?Math.cos(Nt)*F0*.95:0),o0,_+(Q0?Math.sin(Nt)*F0*.95:0),o()*g0,It,w0*C0/2.1,It,l0?d:void 0)}e0>p0+2&&p0>u(_)+1.8&&h0.push([T,p0-.35,_,M0])}n0=q=!1,_c(t0),jc(t0,h0);for(let H=0;H<70;H++){const[E,T]=[-34+o()*74,-20+o()*104];if(i(E,T)<.75||n.sdf(E,T)<1.4||o()>.3+c(T))continue;const _=1+o()*1.6,K=Ut([[-_,0],[-_*.3,.12],[_*.4,-.1],[_,.05]],.09+o()*.12);K.rotateX(-.9),K.translate(E,s(E,T)+.3,T),S0(K,.05,T)}Yc(a,t0.spills,t0.marks,t0.sweeps,{...e.grid,y:(H,E)=>{const T=s(H,E);return Math.abs(T)>.04?T+(G0(H*.55,E*.55,733,2)-.5)*.44*Math.min(1,Math.abs(T)/.5):T}}),Zc(a,u1),v.build(a,a.glow({side:nt}),{cast:!1,receive:!1});for(const H of B)H.wood.dispose();for(const H of[...h,...w])H.dispose();return D.build(a,y,{cast:!1,receive:!1}),k.build(a,M),S.build(a,yo(a,A,!1,!0)),t0}function p1(t,e,a){return(n,o)=>{const c=t(n,o);if(c<2||Math.hypot(n-V.x,o-V.z)<34||o<-40)return c;const s=Math.max(...[[0,0],[5,0],[-5,0],[0,5],[0,-5]].map(([i,r])=>a(n+i,o+r))),u=(1-Z(0,.08,s))*ae(n,o)*Z(2.8,7,c)*(.8+.2*e(o))*Math.max(Z(34,44,Math.hypot(n-V.x,o-V.z)),Z(-20,-17,o));return c*(1-u)-1.6*u}}const Bn=[-.7,.6,.2],Mo=new W(3.4,.62,.34),bo=new W(3.6,1.3,1.75),m1=18,d1=[[2.2,66.4],[16.6,58.8],[20.4,46.4],[19.6,28.4],[0,19],[-16.8,11],[-24.2,-4.6],[-11.6,-20.4]],q0={x:1.6,z:63.6,rx:3.6,rz:1.9};na("summit",{hdri:"kloofendal_misty_morning_puresky",envIntensity:.4,envYaw:2,envTint:15789311,envSaturation:.7,hemiScale:.6,fillColor:11583472,fillIntensity:.42,kickColor:16763e3,kickIntensity:.7,rimColor:16770224,rimStrength:.4,mistColor:16050388,mistDensity:.014,mistFalloff:.5,mistNoise:.75,mistClear:16,scatterColor:16767120,scatter:.6,gobo:.14,goboSize:48,goboSpeed:1.2,goboSoft:.6,sunSize:.03,shadowStrength:.84,skyTop:12109020,skyHorizon:16311484,discColor:16769184,discSize:.045,discGlow:1,stars:0,clouds:.7,cloudColor:16445660,ridges:.6,windDir:[.6,-.8],wind:.55,sheetColor:16577248,sheetOpacity:.28,shaftColor:16769192,shaftOpacity:.08,shaftDensity:.14,weather:[],look:{aoColor:2366492,aoIntensity:1,backgroundSaturation:1,exposureScale:1,lift:[.006,.005,.008],gain:[1.03,1,.97]}});const v1={layers:[{id:"Paper001",tile:6,tint:new W(.98,.95,.88),roughness:.95,rise:-1.1},{id:"rock_ground_02",tile:5,tint:new W(3.3,2.62,1.6),roughness:.95},{id:"rock_ground_02",tile:7,tint:new W(3.1,2.25,1.16),roughness:.95},{id:"aerial_grass_rock",tile:5,tint:new W(1.5,1.75,.8),roughness:.95}],macro:[16777215,15261648],macroStrength:.35,puddleTint:7372942,puddle:0};function b1(t){const{b:e}=t,[a,n,o]=[Xn,V,le],c=sa(7999955,{bounds:{minX:-50,maxX:50,minZ:-88,maxZ:104},plan:{main:[[a.x,a.z,a.r],...st.map(B=>[B.x,B.z,B.r]),[o.x,o.z,o.r],[n.x,n.z,n.r]],hw:3.3},packs:[0,0],elites:[0,0],eliteFill:[]}),s=K0(c.seed^13233),u=new W,i=B=>Z(66,-4,B),r=B=>-3-10.5*Z(92,-34,B),l=[[3,47,21,14],[-26,38,13,13]],A=(B,L)=>{let G=0;for(const[U,t0,f0,h0]of l)G=Math.max(G,Z(1.15,.72,Math.hypot((B-U)/f0,(L-t0)/h0)));return G},p=(B,L)=>{let G=0;for(const U of[-4,-2,0,2,4])G+=dt(c,B+U,L,0,1.2);return Math.min(G/5,dt(c,B,L,0,1.2)*1.25)*.76},f=(B,L)=>Z(1.3,.95,Math.hypot((B-q0.x)/q0.rx,(L-q0.z)/q0.rz)),d=(B,L)=>{if(me(B,L))return-4;const G=c.sdf(B,L);if(G<=.7)return 0;const U=Z(4.6,2.8,Math.hypot(B-Dt.x,L-Dt.z));if(U>0)return z(B,L,G)*(1-U);const t0=f(B,L);return t0>0?z(B,L,G)*(1-t0)-.75*t0:z(B,L,G)},z=(B,L,G)=>{const U=A(B,L),t0=Math.min(p(B,L),(G-.7)*.72*(.7+.6*G0(B*.16,L*.16,31,3))),f0=r(L)*1.5*Z(.7,4,G)-Math.min(4,G*.2);return t0*U+f0*(1-U)},y=(B,L)=>{const G=c.sdf(B,L);return G<0?G:Math.min(G,(.5-Math.max(A(B,L),f(B,L)))*14)},M=aa(e,{minX:c.bounds.minX-6,maxX:c.bounds.maxX+6,minZ:c.bounds.minZ-6,maxZ:c.bounds.maxZ+6,step:1.5,height:d,map:ca("snow",737),tile:9,theme:v1,layout:c,color:(B,L,G)=>G.setRGB(1,1,1),splat:(B,L,G)=>{const U=c.sdf(B,L),t0=Math.hypot(B-n.x,L-n.z),f0=G0(B*.13,L*.13,53,3),h0=G0(B*.05,L*.05,57,2),H=1-Z(.12,.36,i(L)+(f0-.5)*.7*Z(.02,.14,i(L))),E=H*Z(.52,.1,i(L))*Z(-3.1,-.5,U+(f0-.5)*4.5)*Z(9,4,U)*Z(.34,.5,h0+(f0-.5)*.5+.12);G.w1=H,G.w2=H*Z(-1.4,.9,U+(f0-.5)*2)*(1-E),G.w3=E,G.ao=1-.18*Z(-2.4,.4,U);const T=1-Z(m1,n.r,t0),_=(.98+(1-T)*h0*.08)*(1-T*.5),K=(1-T)*(Z(-3.4+f0*2.2,.2,U)*.5*(1-H*.7)+(t0>n.r+2&&U<.5?Z(.55,.72,G0(B*.08,L*.08,67,3))*.18:0));G.tint.setRGB(_*(1-K*.9),_*(1-K*.82)*(1-T*.02),_*(1-K*.68)*(1-T*.08))}});h1(M,(B,L,G)=>Math.hypot(B-n.x,G-n.z)>34&&L<r(G)-1,(B,L,G)=>c.sdf(B,G)>7&&L<r(G)-3);const N=ua(e,{y:0,step:4.5,minX:c.bounds.minX-48,maxX:c.bounds.maxX+48,minZ:c.bounds.minZ-60,maxZ:c.bounds.maxZ+20,land:p1(y,i,A),sun:Bn,light:new W(1.3,1.2,1.02),shade:13422816});Vc(N);const D=N.geometry?.getAttribute?.("position");if(D?.count){N.updateMatrixWorld();const B=new s0;for(let L=0;L<D.count;L++)B.fromBufferAttribute(D,L).applyMatrix4(N.matrixWorld),B.y=r(B.z),N.worldToLocal(B),D.setXYZ(L,B.x,B.y,B.z);N.geometry.computeBoundingSphere(),N.geometry.computeBoundingBox()}const v=fo(e,"Paper001",{tile:1.6,color:16777215,macro:.14,roughness:.9}),k=fo(e,"marble_01",{tile:3.2,color:new W(2.3,2.4,2.5),macro:.25,macroTint:12626052,roughness:1.1}),S=fo(e,"grey_roof_tiles_02",{uv:!0,tile:1,color:new W(1.15,.86,.5),macro:.3,macroTint:11047024,side:nt}),x=e.track(new Ye({vertexColors:!0,color:15789802,side:nt,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4})),b=xa(e),h=new lt(e.bandSize),w=wc(),g=new So(e.bandSize,w.wood),P=new lt(e.bandSize),O=new lt(e.bandSize),R=f1(t,{L:c,rng:s,blank:i,height:d,seaAt:r,flank:A,basin:f,firm:y,roof:P,paint:g,ink:O,high:w,mPaint:v,grid:{x0:c.bounds.minX-6,z0:c.bounds.minZ-6,sx:(c.bounds.maxX-c.bounds.minX+12)/Math.round((c.bounds.maxX-c.bounds.minX+12)/1.5),sz:(c.bounds.maxZ-c.bounds.minZ+12)/Math.round((c.bounds.maxZ-c.bounds.minZ+12)/1.5)}}),{rock:F,tree:$}=R,r0=(B,L,G,U,t0,f0=0,h0=1,H=0,E=0)=>{B.add(L,G,U,t0,f0,h0,h0,h0,H,E),L.dispose()};for(const[B,L,G,U]of[[-24.4,85.6,1.2,bo],[-23.2,82.6,.9,bo],[-19.6,81.4,1.1,Mo],[-12.2,73.6,1.2,Mo],[21.6,55.4,1.1,bo]])c.sdf(B,L)>.4&&$(B,L,G,U);const i0=e.batch(ra([qe(70,xt.grass,.6,1),qe(72,xt.flower,.55,.65).translate(-.3,0,.3)]),On(e,{sway:.22}),{cast:!1}),n0=new W(1.75,1.9,.95),q=new W(2.8,1.8,.75);ia(c.bounds.minX,c.bounds.maxX,34,c.bounds.maxZ,O0?1.3:1.08,s,(B,L)=>{const G=c.sdf(B,L),U=i(L);if(G>3||G<-2.6||c.pathDist(B,L)<2.75||Math.hypot(B-(a.x-.6),L-a.z-4.4)<2.4)return;const t0=d(B,L);if(t0<-.35||f(B,L)>.3||G0(B*.2,L*.2,93,2)<.4+.5*Z(.05,.55,U)+Z(-.6,-2.6,G)*.22)return;const f0=.75+s()*.55;i0.add(B,t0,L,s()*g0,f0,f0*(.8+s()*.5),f0,u.copy(n0).lerp(q,Z(.04,.42,U+(s()-.5)*.2)))});{const B=en({deep:3108984,shallow:9225400,glint:16774364,glintGain:.8,opacity:.88,flow:[-.35,.12],scale:2.2,bed:.6,kind:"water"}),L=en({deep:11062484,shallow:16186367,glint:16777215,glintGain:1,opacity:.94,flow:[0,1.5],scale:1,vertical:!0});for(const E of[B,L])e.track(E.material),e.updaters.push((T,_)=>E.update(_));const G=new Ke(1,28);G.rotateX(-Math.PI/2),G.scale(q0.rx*1.06,1,q0.rz*1.06),G.translate(q0.x,-.3,q0.z);const U=new V0(e.track(Re(d0([G,...R.water]),1)),B.material);U.receiveShadow=!1,e.group.add(U);const t0=[],f0=(E,T,_,K,e0,o0)=>{const l0=new j0(_,K-e0,6,6),p0=l0.getAttribute("position");for(let w0=0;w0<p0.count;w0++)p0.setZ(w0,.45*Z(.5,-.5,p0.getY(w0)/(K-e0))+.12*Math.sin(p0.getX(w0)*3));l0.rotateY(o0),l0.translate(E,(K+e0)/2,T),t0.push(Re(d0([l0]),1))},[h0,H]=[q0.x,q0.z-q0.rz];f0(h0+.5,H-1.5,1.9,6.6,3.1,.08),f0(h0+.2,H-.2,2.5,3.2,-.35,-.05),f0(h0-q0.rx-.1,q0.z+.7,1.9,-.28,-6.5,-.9),e.group.add(new V0(e.track(d0(t0)),L.material));for(const[E,T,_,K]of[[-2.1,-1.1,1.5,4.6],[2.7,-.9,1.55,5],[.4,-1.9,1.7,3],[-1.5,-3,1.7,7],[2.3,-3,1.7,7.6],[.5,-3.9,1.6,6.3],[-4.4,-2.4,1.7,5.4],[5.2,-2.2,1.8,6.2],[4.6,.3,1.2,2.4],[-3.9,.4,1,1.9]])F(h0+E,-1.4,H+T,s()*g0,_,(K+1.4)/2.1,_*.85);for(let E=0;E<9;E++){const T=.05+E/8*2.7;F(h0+Math.cos(T)*q0.rx*1.12,-.9,q0.z+Math.sin(T)*q0.rz*1.16,s()*g0,.42+s()*.3,.42+s()*.12)}for(const[E,T,_,K]of[[-3.4,-2.6,1.2,void 0],[4.4,-3,1.3,void 0],[3.6,.6,.9,Mo]])$(h0+E,H+T,_,K,T>0?.6:4.8)}{const B=Aa(19),[L,G]=[a.x-4.4,a.z-5];r0(h,B.stone,L,0,G,-.25,1.25),B.seal.dispose(),e.circle(L,G,1.35),e.label("Đỉnh Vô Danh",L,4.4,G,"#fff0c8",.55)}{const[B,L]=o.stone;F(B,-.35,L,.7,.72,.62,.66,void 0,1),e.circle(B,L,.75)}{const B=[];st.forEach((G,U)=>{const[t0,f0,h0=2.4]=d1[U],H=wa(U,5.6,1.2);H.rotateY(Math.max(-.35,Math.min(.35,(G.x-t0)*.1))),H.translate(t0,Math.max(h0,d(t0,f0)+1.4),f0),B.push(H)});const L=new V0(e.track(d0(B)),b);L.renderOrder=2,e.group.add(L),e.updaters.push((G,U)=>{L.position.y=Math.sin(U*.7)*.12})}Fa(t,b),xc(t),h.build(e,k),g.build(e,v),P.build(e,S),O.build(e,x,{cast:!1,receive:!1});const u0=po({count:46,box:[48,8,40],yMin:.2,vel:[.9,.55,-1],sway:1.1,size:.11,sizeVar:.5,color:16777215,alpha:.95,shape:"leaf",windage:.6,seed:981}),A0=po({count:80,box:[46,5,38],yMin:.1,vel:[.5,.3,-.5],sway:.6,size:.045,sizeVar:.5,color:16765040,alpha:.6,softness:.8,windage:.6,seed:983}),S0=po({count:22,box:[70,4,56],yMin:-7,vel:[1.1,0,-.7],sway:.6,size:13,sizeVar:.4,color:16446698,alpha:.15,seed:985});S0.mesh.name="cloud-rags";for(const B of[S0,A0,u0])e.group.add(B.mesh),e.updaters.push((L,G,U)=>B.update(G,U));{const B=u0.mesh.material.uniforms,[L,G,U]=[new W(15764128),new W(14172972),new W(16777215)];e.updaters.push((t0,f0,h0)=>{const H=Z(58,34,h0.z);B.uColor.value.lerpColors(L,U,H),B.uColor2.value.lerpColors(G,U,H)})}{const L=new Eo(e.track(Rn(.42)),v,9);L.frustumCulled=!1,e.group.add(L);const G=new gt,U=new fe,t0=new je,f0=new s0,h0=new s0;e.updaters.push((H,E,T)=>{for(let _=0;_<9;_++){const K=E*(.07+_%3*.012)+_*1.9,e0=_<3?Z(20,48,T.z):0,o0=24+_*2.3%8-e0*(13-_*1.6);f0.set(T.x+Math.cos(K)*o0,-1.8+Math.sin(E*.5+_)*.8+_%3*.7+e0*5.2,T.z-4+Math.sin(K)*o0*.8),t0.set(Math.sin(E*.9+_)*.12,-K,-.3+e0*.2),h0.setScalar(.9+_%3*.25+e0*.15),L.setMatrixAt(_,G.compose(f0,U.setFromEuler(t0),h0))}L.instanceMatrix.needsUpdate=!0})}return la(t,a.x-.6,a.z+4.4,"summit-return"),e.colliders.push(...c.wallColliders),{bounds:c.bounds,playerStart:c.start.clone(),spawns:c.spawns.filter(B=>B.kind==="boss"),field:c.field,noChests:[[o.x,o.z,o.r+3],[n.x,n.z,n.r+3]],atmosphere:{fog:15787734,fogDensity:.0072,hemiSky:14213370,hemiGround:11050160,hemiIntensity:1.1,sunColor:16765066,sunIntensity:5.4,sunDir:Bn,heroLight:1.3,heroLightColor:16773336,grade:{tint:16777215,shadow:13686015,saturation:1.12,contrast:1.18,vignette:.2,bloom:.34,bloomThreshold:1.25,bloomRadius:.65,exposure:1}}}}function h1(t,e,a){const n=t.geometry,o=n.getAttribute("position");if(!n.index)return;t.updateMatrixWorld();const c=new s0,s=Array.from({length:o.count},(l,A)=>e(...c.fromBufferAttribute(o,A).applyMatrix4(t.matrixWorld).toArray())),u=s.map((l,A)=>l&&a(...c.fromBufferAttribute(o,A).applyMatrix4(t.matrixWorld).toArray())),i=[],r=n.index.array;for(let l=0;l+2<r.length;l+=3)!(s[r[l]]&&s[r[l+1]]&&s[r[l+2]])&&!u[r[l]]&&!u[r[l+1]]&&!u[r[l+2]]&&i.push(r[l],r[l+1],r[l+2]);n.setIndex(i)}export{b1 as buildSummit};
