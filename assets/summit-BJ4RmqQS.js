import{J as Y0,C as W,D as ne,u as jt,s as Kt,a3 as se,E as ys,S as Z0,a4 as Ms,a5 as bs,a6 as ks,a7 as No,a8 as zs,L as Ot,a9 as _n,aa as Tn,ab as ko,ac as ie,ad as Ps,M as V0,ae as V,af as Vt,ag as X0,ah as ae,ai as yt,aj as i0,ak as Co,al as uo,am as O0,an as Bo,ao as Jo,ap as tn,aq as rt,ar as fo,V as st,as as Ss,at as Be,m as dt,A as f0,au as Ds,av as Is,aw as Ns,_ as ge,a2 as Se,ax as Bs,ay as _s,a0 as j0,$ as A0,az as Ts,aA as Ls,aB as Es,aC as Hs,B as le,w as R0,a1 as Ln,aD as _o,aE as To,l as $e,q as oe,X as we,aF as Xs,aG as En,c as Z,f as Gt,aH as Os,T as gt,aI as Rs,aJ as qs,aK as Gs,aL as xe,aM as Fs,W as q0,aN as $s,R as K0,aO as Us,aP as Ws,aQ as Ys,k as Lo,aR as Zs,aS as Vs,Z as Eo,aT as js,aU as Ks,aV as Qs,aW as l0,aX as Hn,n as Le,aY as Xn,aZ as Cs,a_ as Js,a$ as ta,b0 as ea,b1 as oa,Y as On,h as de,a as na,g as sa,e as aa,i as ra,j as Ao,U as ca,p as ia,N as en,y as ho,z as la}from"./start-Ae7Gassk.js";import{e as Lt,A as Rn,c as ua,w as fa}from"./props_paper-B8zMiP_5.js";import{g as Aa,b as ha,s as on,l as pa}from"./props_lantern-DnOqCGVQ.js";import{spearGeo as da,standardGeo as ma,thornGeo as va}from"./props_pass-C71TSLfK.js";import"./index-BmQA_ftI.js";function wa(t){const e=t.track(ga());return t.track(new Y0({map:e,transparent:!0,depthWrite:!1,side:ne,color:new W(1.25,1.2,1.1)}))}function xa(t,e,a){const n=new jt(e,a,22,1),o=n.getAttribute("position"),r=n.getAttribute("uv");for(let s=0;s<o.count;s++){const u=o.getX(s)/e,i=Math.pow(Math.abs(u)*2,3);o.setXYZ(s,o.getX(s)*(1-i*.06),o.getY(s)*(1-i*.35)+i*(u>0?.55:-.4)+Math.sin(u*5+t)*.07,Math.sin(u*7+t*1.7)*.22-i*.7),r.setXY(s,r.getX(s),1-(t+1-r.getY(s))/8)}return n.computeVertexNormals(),n}function ga(){const[t,e]=[1024,1024],a=document.createElement("canvas");a.width=t,a.height=e;const n=a.getContext("2d"),o=Kt(4471),r=e/8;se.forEach((u,i)=>{const c=i*r,l=n.createLinearGradient(0,c,0,c+r);l.addColorStop(0,"#fff0b8"),l.addColorStop(.45,"#f6c858"),l.addColorStop(1,"#d89a30"),n.fillStyle=l,n.fillRect(0,c+8,t,r-16),n.fillStyle="rgba(120, 66, 14, 0.55)",n.fillRect(0,c+15,t,2),n.fillRect(0,c+r-17,t,2),n.globalCompositeOperation="destination-out";for(let f=0;f<60;f++){const h=20+o()*150,[A,d]=[c+o()*r,1+o()*5];n.fillStyle="#000",f%2?n.fillRect(0,A,h,d):n.fillRect(t-h,A,h,d)}n.globalCompositeOperation="source-over",n.font='700 84px "Playfair Display", "Be Vietnam Pro", serif',n.textAlign="center",n.textBaseline="middle",n.fillStyle="#2a1206",n.fillText(u.says,t/2,c+r/2+2,t*.62)});const s=new ys(a);return s.colorSpace=Z0,s.anisotropy=4,s}const pe=289;let te=null;const P0=t=>t-Math.floor(t);function Q0(){if(te)return te;const t=new Uint8Array(pe*pe*2);for(let e=0;e<pe;e++)for(let a=0;a<pe;a++){const n=(e*pe+a)*2;t[n]=Math.round(P0(Math.sin(a*12.9898+e*78.233)*43758.5453)*255);const[o,r]=[P0(a*.1031),P0(e*.1031)],s=o*(r+33.33)+r*(o+33.33)+o*(o+33.33);t[n+1]=Math.round(P0((o+s+r+s)*(o+s))*255)}return te=new Ms(t,pe,pe,bs,ks),te.wrapS=te.wrapT=No,te.minFilter=te.magFilter=zs,te.generateMipmaps=!1,te.unpackAlignment=1,te.name="summit-noise",te.needsUpdate=!0,te}const qn=(t,e)=>`
float ${t}(vec2 p) {
  vec2 i = floor(p), f = p - i;
  f = f * f * (3.0 - 2.0 * f);
  return textureLod(tNoise, (i + f + 0.5) / ${pe}.0, 0.0).${e}; // (one size only: may stand behind any discard or branch)
}`,po=23.6,Me=20.75,nn=.015,ya="3b605e67676666665c60646a686c385b6d6c6c6e6e6864616163686e6f6e6d6d2d5f6d696c6d6d6e68656263656d6c6d4e6c6b6e6c6c696369666b6864636567696c6d6e68666d6d6c6a576d6a696c6d6e6e69636362646e716f6d6c6c6d651035707070635e6970706d686c6e6b65626c6b65596566686a6b6969665c5f5f60565d5f6465655e5c65666540186565646767615d5c5c606a6a6b62616a6c6b551a4f6a6968686a69636160626668666664473464686a666160606365605f605a555c646565676664645f60666659676666645f5d5d5e636b6b6b646a6a6969103a6d6c6c655f646b6b68696b6a6562616165536665616166676260605f636463",Nt=256,ye=8;function Re(t,e=!1){if(!Ot)return _n(`summit/${t}.webp`,!0);const a=new Tn().load(`./assets/summit/${t}${e?ko:""}.webp`);return a.wrapS=a.wrapT=No,a.colorSpace=Z0,a.anisotropy=4,a}const Ho=`
uniform sampler2D tNoise;
${qn("cN","g")}
float cF(vec2 p) { return cN(p) * 0.62 + cN(p * 2.7 + 9.1) * 0.${Ot?"38":"26 + cN(p * 7.3 + 3.7) * 0.12"}; }
`,qe=6,Ma=()=>({uPage:{value:new ie},uTear:{value:Array.from({length:qe},()=>new ie)},uSun:{value:new ie}});function ba(t,e){const a=t.track(Re("san-muc",!0)),n=t.track(Re("san-mau")),o=t.kit.get("climb-rock-map")??a,r=t.track(Ot?new Ps({map:a,side:ne}):new V0({map:a,roughness:.95,metalness:0,side:ne}));r.onBeforeCompile=u=>{Object.assign(u.uniforms,e,{tMau:{value:n},tRock:{value:o},tNoise:{value:Q0()}}),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aSide;
uniform vec4 uTear[${qe}];
varying vec4 vP;
varying float vKind;
varying float vSide;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP = vec4(position.x - ${V.x.toFixed(1)}, position.z - (${V.z.toFixed(1)}), aSide.y, position.y);
vKind = aSide.x;
vSide = aSide.y; // (on the crag: how far this place stands out)
if (aSide.z > 0.5) {
  // a piece that goes lifts its outer end first
  float a = atan(vP.x, -vP.y);
  for (int i = 0; i < ${qe}; i++) {
    vec4 t = uTear[i];
    float d = abs(mod(a - t.x + 3.14159265, 6.2831853) - 3.14159265);
    transformed.y += t.w * smoothstep(t.y, t.y * 0.5, d) * t.z * max(0.0, length(vP.xy) - ${Me}) * 0.25;
  }
}`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tMau;
uniform sampler2D tRock;
varying float vSide;
uniform vec4 uPage;
uniform vec4 uSun;
uniform vec4 uTear[${qe}];
varying vec4 vP;
varying float vKind;
float cWet = 0.0;
${Ho}`).replace("#include <normal_fragment_begin>",`vec3 cFace = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition)));
#include <normal_fragment_begin>
if (vKind > 1.5) normal = cFace; // broken rock, not a polished one`).replace("#include <map_fragment>",ka).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.34, cWet);`)};const s=new Vt(t.track(za()),r);return s.name="court-page",s.renderOrder=-1,s.receiveShadow=!0,s.castShadow=!1,t.group.add(s),s}const ka=`
{
  float r = length(vP.xy);
  float a = atan(vP.x, -vP.y); // 0 = north
  float n = cF(vP.xy * 0.42);
  float f = cF(vP.xy * 2.3 + 7.0);
  vec4 drawn = texture2D(map, vMapUv); // (before anything is thrown away)
  // no drawing yet, or its file never came: clean paper. An empty picture reads as nothing but ink, and on black the warnings
  // of the fight, which soak into the paper, cannot be seen
  vec3 ink = drawn.a > 0.0 ? drawn.rgb : vec3(0.86, 0.765, 0.59);
  if (r > 20.3 && vKind < 1.5) {
    for (int i = 0; i < ${qe}; i++) {
      vec4 t = uTear[i];
      if (t.w < 0.5) continue;
      float d = abs(mod(a - t.x + 3.14159265, 6.2831853) - 3.14159265);
      // the bite is deep in its middle and runs out to nothing at its two ends
      if (r > mix(28.0, 20.9, t.z * smoothstep(t.y, t.y * 0.5, d)) + (f - 0.5) * 1.1 + (n - 0.5) * 0.8) discard;
    }
  }
  vec3 col;
  if (vKind < 0.5) {
    vec3 paper = mix(vec3(0.79, 0.735, 0.60), vec3(0.585, 0.53, 0.40), smoothstep(13.0, 22.0, r + (n - 0.5) * 7.0));
    paper *= 0.9 + 0.2 * f;
    vec3 blank = mix(vec3(0.83, 0.84, 0.80), vec3(0.63, 0.59, 0.505), smoothstep(14.0, 22.0, r + (n - 0.5) * 6.0)) * (0.92 + 0.16 * f);
    vec3 d = clamp(ink / vec3(0.86, 0.765, 0.59), 0.0, 1.1);
    // (far in the north the fine lines would melt into the paper: more ink there)
    d = pow(max(d, vec3(0.0)), vec3(1.0 + 0.9 * smoothstep(2.0, 17.0, -vP.y)));
    // the drawing leaves the sheet in patches, the last of it at the rim
    float gone = smoothstep(0.0, 0.34, uPage.y * 1.5 - n * 0.7 - 0.45 * (r / 22.0) * (1.0 - uPage.y));
    col = mix(paper, blank, gone) * mix(vec3(1.0), d, mix(mix(0.99, 0.8, smoothstep(0.08, 0.5, d.g)), 0.05, gone));
    // ink from the north rim, in tongues, a grey wash running ahead of it
    float no = 0.5 + 0.5 * cos(a);
    float lim = 25.2 - uPage.x * (2.2 + 5.2 * no * no) + (n - 0.5) * 8.0 * min(1.0, uPage.x * 2.0);
    float rr = r + (f - 0.5) * 1.3;
    float wash = smoothstep(lim - 3.4, lim, rr) * step(0.002, uPage.x);
    float pool = smoothstep(lim - 0.12, lim + 0.14, rr) * step(0.002, uPage.x);
    col *= 1.0 - 0.42 * wash * wash;
    col = mix(col, vec3(0.017, 0.012, 0.008) * (0.6 + f), pool * 0.97);
    cWet = pool * 0.9;
    if (uPage.z > 0.001) {
      // the colours: small picture, the sharp lines of the ink drawing laid over it
      vec4 mau = texture2D(tMau, vMapUv);
      vec3 c = mau.a > 0.0 ? mau.rgb : vec3(0.86, 0.765, 0.59);
      vec3 soft = drawn.a > 0.0 ? texture2D(map, vMapUv, 1.8).rgb : ink;
      // deeper than the picture: seen flat from afar the washes would be lost
      c = pow(clamp(c / vec3(0.86, 0.765, 0.59), 0.0, 1.15), vec3(1.85)) * clamp(ink / max(soft, vec3(0.015)), 0.2, 1.5);
      c = max(mix(vec3(dot(c, vec3(0.3, 0.55, 0.15))), c, 1.3), 0.0) * vec3(0.80, 0.735, 0.60) * (0.95 + 0.1 * f);
      // the stroke round it all is drawn once more, black and whole this time, with a brush that runs dry at its edges
      float lane = smoothstep(17.7, 18.0, r) * smoothstep(20.6, 20.3, r);
      c = mix(c, vec3(0.74, 0.68, 0.54) * (0.9 + 0.2 * f), lane);
      float deep = 1.0 - abs(r - 19.15 + (n - 0.5) * 0.3) / (0.74 + (cN(vec2(a * 5.0 + 30.0, 3.0)) - 0.5) * 0.4);
      // hairs of the brush: long along the stroke, fine across it
      float px = fwidth(r); // (what is finer than the picture can show goes even)
      float hair = mix(0.45, cN(vec2(a * 7.0 + 50.0, r * 7.0)), clamp(2.0 - 10.0 * px, 0.0, 1.0)) * 0.6 + mix(0.45, cN(vec2(a * 17.0 + 11.0, r * 19.0)), clamp(1.6 - 26.0 * px, 0.0, 1.0)) * 0.4;
      float dry = 0.75 + 1.25 * smoothstep(0.25, 0.7, cN(vec2(a * 2.3 + 9.0, 1.0)));
      c = mix(c, vec3(0.0085, 0.0085, 0.009) * (0.6 + f), smoothstep(-0.02, 0.14, deep - max(0.0, hair - 0.3) * dry) * 0.985);
      // laid on in strokes of a broad dry brush, from the middle outward
      vec2 sd = vP.xy / (r + 0.001);
      float st = cN(sd * 5.0 + 30.0 + r * 0.06) * 0.6 + cN(sd * 26.0 + 70.0 + r * 0.10) * 0.4;
      float e = uPage.z * 36.0 - r - (st - 0.5) * 9.0 - (n - 0.5) * 7.0 - (f - 0.5) * 1.8;
      float on = smoothstep(-0.05, 0.3, e);
      float wet = smoothstep(2.6, 0.1, e) * on * uPage.w;
      float lip = smoothstep(0.5, 0.0, abs(e - 0.1)) * uPage.w;
      col = mix(col * (1.0 - 0.25 * uPage.w * smoothstep(-1.8, 0.0, e) * smoothstep(7.0, 12.0, r)), c * (1.0 - 0.3 * wet * smoothstep(7.0, 12.0, r)), on) * (1.0 - 0.45 * lip * smoothstep(7.0, 12.0, r)); // (in the empty middle the colours have nothing to lay down yet)
      cWet = mix(cWet, wet * 0.8, on);
    }
    if (uSun.w > 0.001) {
      // an ink sun: a small black pool that runs out in the hairs of a brush; it dries away hair by hair, never as a grey veil
      vec2 q = vP.xy - uSun.xy;
      float qr = length(q) + 0.001;
      float turn = qr * 0.10;
      vec2 qd = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * q / qr; // the brush was turned as it was lifted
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
    // the torn edge: scorched, then the pale lip of torn fibre
    if (vP.z < 1.7) { // (farther in there is nothing of it)
      float ed = vP.z + (f - 0.5) * 0.7;
      col *= mix(vec3(0.42, 0.29, 0.18), vec3(1.0), smoothstep(-0.2, 1.25, ed));
      col *= 1.0 - 0.75 * smoothstep(0.17, 0.05, vP.z + (cN(vP.xy * 5.0) - 0.5) * 0.22);
    }
    // fibres and old folds of the rim, where the picture has ended
    if (r > 20.0) col *= 1.0 - smoothstep(20.0, 21.5, r) * 0.34 * smoothstep(0.35, 0.85, cN(vec2(a * 60.0, r * 1.1)) * 0.5 + cN(vP.xy * vec2(1.3, 1.3)) * 0.6);
    if (!gl_FrontFacing) { col = mix(vec3(0.40, 0.30, 0.185), vec3(0.42, 0.335, 0.235), max(uPage.y, uPage.z * 0.4)) * (0.75 + 0.5 * f); cWet = 0.0; }
  } else if (vKind < 1.5) {
    // the board: many sheets on top of each other
    float s = cN(vec2(a * 26.0, vP.z * 9.0 + n * 3.0));
    float l = smoothstep(0.32, 0.68, s);
    col = mix(vec3(0.17, 0.105, 0.055), vec3(0.52, 0.385, 0.235), l) * mix(1.15, 0.35, smoothstep(0.0, 1.0, vP.z));
  } else {
    // the crag: the painted rock of the last ledge (summit_climb_look.ts), round the whole sheet; deep ink in its clefts
    a = atan(vP.x, vP.y); // 0 = south, where one looks up at it
    vec2 k = vec2(a * 22.5 * 0.15, vP.w * 0.13);
    vec3 side = texture2D(tRock, k + 0.37).rgb * 1.32;
    float l = dot(side, vec3(0.3, 0.55, 0.15));
    col = mix(vec3(l), side, 0.45) * vec3(1.26, 1.24, 1.20) + 0.03;
    col *= mix(0.30, 1.0, smoothstep(-0.5, 0.35, vSide)) * mix(0.5, 1.0, smoothstep(-13.0, -3.0, vP.w));
    // under the rim old sheets still stick to it, torn off one below the other
    float low = -vP.w - 0.15 + (cN(vec2(a * 9.0, 2.0)) - 0.5) * 1.5 + (cN(vec2(a * 41.0, 5.0)) - 0.5) * 0.35;
    float sheet = low * 2.1;
    float torn = smoothstep(4.2, 3.6, sheet + 2.0 * cN(vec2(a * 5.0, 9.0)));
    vec3 old = mix(vec3(0.60, 0.52, 0.38), vec3(0.34, 0.27, 0.175), fract(sheet)) * (0.8 + 0.4 * f) * (1.0 - 0.7 * smoothstep(0.86, 1.0, fract(sheet)));
    col = mix(col, old, torn * step(0.0, low));
  }
  diffuseColor.rgb = vKind > 0.5 ? col : diffuseColor.rgb * col; // (the tone of the hour over all of the sheet: summit_court.ts)
}
`;function za(){const t=Kt(5813),e=Array.from({length:Nt},(m,z)=>880+parseInt(ya.slice(z*2,z*2+2),16)),a=[];for(let m=0;m<Nt;m++)e[m]<962&&e[m]<=e[(m+1)%Nt]&&e[m]<e[(m+Nt-1)%Nt]&&(!a.length||m-a[a.length-1]>5)&&a.push(m);for(let m=a.length-1;m>=0;m--){const z=m+1<a.length?a[m+1]:a[0]+Nt,S=Math.round((z-a[m])/15),w=Array.from({length:Math.max(0,S-1)},(b,v)=>a[m]+Math.round((v+1)*(z-a[m])/S+(t()-.5)*6));a.splice(m+1,0,...w)}const n=[];a.sort((m,z)=>m%Nt-z%Nt),a.forEach((m,z)=>a[z]=m%Nt),a.sort((m,z)=>m-z),a.forEach((m,z)=>{const S=z+1<a.length?a[z+1]:a[0]+Nt,w=(m+S)/2%Nt/Nt,b=Math.abs(w-.25)<.075,v=Math.min(Math.abs(w-.5),w,1-w)<.07,x=t(),g=b?{up:0,more:0,lean:0}:v?{up:5.2,more:3.4,lean:t()-.5}:x<.42?{up:-.35-t()*.9,more:.1+t()*.7,lean:t()-.5}:{up:.25+t()*(Math.abs(w-.75)<.12?1.1:2.2),more:.2+t()*1.3,lean:t()-.5};for(let P=m;P<S;P++){const O=(P-m+.5)/(S-m),R=Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(0,O+g.lean*O*(1-O)))),.55);n[P%Nt]={up:g.up*R,more:g.more*R-(b?0:.95*Math.exp(-((Math.min(O,1-O)*(S-m)/1.1)**2))),lean:0}}});const o=[],r=[],s=[],u=[],i=(m,z,S,w,b,v,x,g)=>(o.push(V.x+S*m,z,V.z+w*m),r.push(.5+S*b/(2*po),.5-w*b/(2*po)),s.push(v,x,g),o.length/3-1),c=(m,z)=>{for(let S=0;S<Nt;S++){const w=(S+1)%Nt;u.push(m[S],m[w],z[S],m[w],z[w],z[S])}},l=m=>[Math.cos(m/Nt*Math.PI*2+.006),Math.sin(m/Nt*Math.PI*2+.006)],f=i(0,nn,1,0,0,0,20,0),h=Array.from({length:ye},()=>[]),A=[];for(let m=0;m<Nt;m++){const[z,S]=l(m),w=n[m]??{up:0,more:0,lean:0},b=Math.max(.05,e[m]/1024*po-Me),v=Math.max(.35,b+w.more*(.86+.14*Math.sin(m*2.3)*Math.sin(m*.71))+(t()-.5)*.36);let[x,g,P]=[Me,nn,0];for(let O=0;O<ye;O++){const R=O/(ye-1);O&&(P=w.up*Math.pow(R-.5/(ye-1),1.4),x+=Math.cos(P)*v/(ye-1),g+=Math.sin(P)*v/(ye-1));const F=.05*Math.sin(m*.9)*R;h[O].push(i(x,g+Math.max(0,F),z,S,Me+b*R,0,(1-R)*v,O?1:0))}A.push([x,g,Math.min(1,Math.abs(w.up)/1.6)])}for(let m=0;m<Nt;m++)u.push(f,h[0][(m+1)%Nt],h[0][m]);for(let m=0;m+1<ye;m++)c(h[m],h[m+1]);const d=[[],[]];for(let m=0;m<Nt;m++){const[z,S]=l(m),[w,b,v]=A[m],x=.62*(1-v)+.07*v+.12*(1-v)*Math.sin(m*1.7)*Math.sin(m*.37);d[0].push(i(w,b,z,S,Me,1,0,1)),d[1].push(i(w-.3*(1-v),b-x,z,S,Me,1,1,1))}c(d[0],d[1]);const k=[[21.1,-.06],[21.9,-.7],[22.5,-2.4],[23.3,-5],[24.3,-8.6],[25,-13]],y=k.map(()=>[]);let[M,I]=[k.map(()=>0),0];for(let m=0;m<Nt;m++){const[z,S]=l(m);if(I--<=0){I=2+Math.floor(t()*5);const x=(t()-.45)*1.7;M=k.map((g,P)=>P?x*Math.min(1,.35+P*.25)+(t()-.5)*.8:0)}const w=I===0?-.75:0,b=Math.abs(z),v=S>0?1.7*X0.smoothstep(b,.17,.3)*(1-X0.smoothstep(b,.75,.95)):0;k.forEach(([x,g],P)=>{const O=M[P]+(P?w:0),R=x+O+(P>1?v:P*v*.5);y[P].push(i(R,g+(P?Math.sin(m*1.9+P*2.1)*.3:0),z,S,Me,2,O,0))})}for(let m=0;m+1<k.length;m++)c(y[m],y[m+1]);const D=new ae;return D.setAttribute("position",new yt(o,3)),D.setAttribute("uv",new yt(r,2)),D.setAttribute("aSide",new yt(s,3)),D.setIndex(u),D.computeVertexNormals(),D}const Je=Ot?22:46,Pa=9,_e=12;function Sa(t){const e={value:t.track(Re("court-manh"))},a={value:new i0(0,1)},n=Kt(3391);{const h=new jt(1,1,1,6),A=new Co;A.setIndex(h.index),A.setAttribute("position",h.getAttribute("position")),A.setAttribute("uv",h.getAttribute("uv"));const d=new Float32Array(Je*4);for(let M=0;M<Je;M++)d.set([n(),n(),n(),M/Je],M*4);A.setAttribute("aSeed",new uo(d,4)),A.instanceCount=Je;const k=t.track(new O0({uniforms:{uMvWind:Bo.uMvWind,uFly:a,tNoise:{value:Q0()}},side:ne,vertexShader:`
uniform vec4 uMvWind;
uniform vec2 uFly;
attribute vec4 aSeed;
varying vec3 vUv;
varying float vL;
vec3 turn(vec3 v, vec3 k, float a) { float c = cos(a), s = sin(a); return v * c + cross(k, v) * s + k * dot(k, v) * (1.0 - c); }
void main() {
  float t = uMvWind.w;
  float calm = step(aSeed.w, ${(Pa/Je).toFixed(3)});
  float life = fract(t * (0.035 + 0.03 * aSeed.y) * mix(1.0, 0.45, calm * (1.0 - uFly.x)) + aSeed.x);
  float on = max(calm * 0.85, smoothstep(aSeed.w, aSeed.w + 0.12, uFly.x * 1.12));
  float a = aSeed.z * 6.2831853 + t * (0.05 + 0.07 * aSeed.x) + life * 2.2;
  float r = 23.0 + 11.0 * aSeed.y + life * 5.0;
  // north they may go up into the sky, south of the page they stay under the eye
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
varying vec3 vUv; // place on the sheet, its number
varying float vL;
${Ho}
void main() {
  vec2 p = vUv.xy;
  vec2 e = min(p, 1.0 - p) * vec2(0.72, 1.0);
  // torn a little all round, one corner missing
  float rag = min(e.x, e.y) - 0.035 * cN(p * 9.0 + vUv.z * 31.0) - 0.02 * cN(p * 31.0 + vUv.z * 17.0);
  rag = min(rag, (p.x * 0.72 + p.y) - 0.10 - 0.25 * fract(vUv.z * 7.3) + 0.05 * cN(p * 14.0));
  if (rag < 0.0) discard;
  vec3 c = mix(vec3(0.86, 0.79, 0.65), vec3(0.72, 0.60, 0.43), 0.75 * cN(p * 3.0 + vUv.z * 9.0));
  c *= mix(0.55, 1.0, smoothstep(0.0, 0.045, rag));
  // some still carry their columns of writing
  vec2 col = vec2(p.x * 7.0, p.y * 17.0);
  float ink = step(0.45, fract(vUv.z * 5.7)) * smoothstep(0.32, 0.2, abs(fract(col.x) - 0.5)) * smoothstep(0.42, 0.62, cN(vec2(col.x * 3.0, col.y * 1.6) + vUv.z * 40.0)) * step(0.13, min(p.x, 1.0 - p.x)) * step(0.1, min(p.y, 1.0 - p.y));
  gl_FragColor = vec4(mix(c, vec3(0.03, 0.026, 0.022), ink * 0.85) * vL * uFly.y, 1.0);
}`})),y=new Vt(t.track(A),k);y.name="court-sheets",y.frustumCulled=!1,t.group.add(y)}const o=new Co,r=new jt(2,2).rotateX(-Math.PI/2);o.setIndex(r.index),o.setAttribute("position",r.getAttribute("position")),o.setAttribute("uv",r.getAttribute("uv"));const s=new uo(new Float32Array(_e*4),4),u=new uo(new Float32Array(_e*2).fill(99),2);o.setAttribute("aAt",s),o.setAttribute("aAge",u),o.instanceCount=_e;const i=t.track(new O0({uniforms:{tAtlas:e},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,vertexShader:`
attribute vec4 aAt;
attribute vec2 aAge;
varying vec2 vUv;
varying float vAge;
void main() {
  vAge = aAge.x;
  float s = aAt.z * (0.55 + 0.45 * smoothstep(0.0, 0.16, aAge.x)) * step(aAge.x, ${mo.toFixed(1)});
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
  // the thin threads go first, the pool stays longest
  float soft = texture2D(tAtlas, vUv, 3.0).r;
  float a = smoothstep(0.25, 0.6, k) * mix(0.988, 0.6 * smoothstep(0.2, 0.9, soft), dry) * (1.0 - smoothstep(9.0, ${mo.toFixed(1)}, vAge));
  if (a < 0.01) discard;
  gl_FragColor = vec4(mix(vec3(0.010, 0.010, 0.014), vec3(0.07, 0.062, 0.055), dry), a);
}`})),c=new Vt(t.track(o),i);c.name="court-splash",c.frustumCulled=!1,c.renderOrder=-5,t.group.add(c);let l=0,f=1;return t.updaters.push(h=>{if(!(f<=0)){f=0;for(let A=0;A<_e;A++){const d=u.getX(A);d>mo||(u.setX(A,d+h),f++)}u.needsUpdate=!0,c.visible=f>0}}),{uFly:a,splash(h,A,d){s.setXYZW(l,h,A,d,n()*6.28),u.setXY(l,0,l%4),s.needsUpdate=!0,l=(l+1)%_e,f=1},wipe(){for(let h=0;h<_e;h++)u.getX(h)<8.5&&u.setX(h,8.5)}}}const mo=14,Da=()=>({uSky:{value:new ie},uSeen:{value:1}}),Gn=-125,Ia=57,Na=45.6,Fn=.44,Ba=.34,S0=`
uniform vec4 uMvWind;
uniform vec4 uSky;
uniform float uSeen;
/** Height of the painted horizon on the card for the lens of this frame. */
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
/** Painted cloud without an end: the middle of the picture's sea, turned over at its borders. Its blue shadows are taken back to ink. */
vec3 cloud(vec2 p) {
  vec3 c = texture2D(tNen, vec2(0.25, 0.03) + fold(p) * vec2(0.48, 0.25)).rgb;
  float l = luma(c);
  // near and below, cloud is mist: its shadows are never deep
  c = mix(l * mix(vec3(1.5, 1.0, 0.56), vec3(1.08, 1.0, 0.88), smoothstep(0.05, 0.55, l)), c, 0.1);
  return mix(c, vec3(0.54, 0.47, 0.37), 0.42 - 0.14 * uSky.x);
}
/** The lands far below, in metres on the card from its middle and from the horizon down. */
vec3 lands(vec2 m) {
  vec2 q = vec2(0.5 + m.x / 132.0, 1.0 + m.y / 60.0);
  return texture2D(tDoi, vec2(1.0 - abs(1.0 - abs(q.x)), 1.0 - abs(1.0 - abs(q.y)))).rgb;
}
/** Evening, storm and ink over one painted colour. up: height over the horizon. */
vec3 mood(vec3 c, float up) {
  float l = luma(c);
  vec3 day = mix(c, vec3(1.0, 0.86, 0.6) * (0.25 + l), 0.12) * 1.22;
  vec3 dark = mix(vec3(l), c, 0.75) * (0.28 + 0.5 * l);
  vec3 col = mix(day, dark, uSky.x);
  float slit = exp(-up * up * 420.0);
  vec3 ink = vec3(1.3, 1.0, 0.70) * (0.003 + 0.10 * l * l) + vec3(0.115, 0.104, 0.086) * slit;
  return mix(col, ink, uSky.y);
}
/** Clouds of the open sky: white with a breath of rose. */
vec3 rosy(vec3 c) {
  float l = luma(c);
  return mix(vec3(1.02, 0.56, 0.46), vec3(1.42, 1.22, 1.06), smoothstep(0.26, 0.72, l));
}
/** The sea of ink at a place of the world: a few long black swells rolling towards the page, each with a thin crest of silver, its back a little paler. */
vec3 inkSea(vec2 q, float back, float far) {
  float t = uMvWind.w;
  vec2 w = q + vec2(cN(q * 0.05 + t * 0.02), cN(q * vec2(0.045, 0.07) + 5.0 - t * 0.03)) * vec2(10.0, 17.0);
  float u = w.y * 0.07 + 0.5 * sin(w.x * 0.033 + 1.0) - t * 0.03;
  float id = floor(u), p = u - id;
  float du = fwidth(u);
  // it swells and sinks along its length
  float high = smoothstep(0.24, 0.56, cN(vec2(w.x * 0.055 + id * 7.31, id * 3.17 + t * 0.03)));
  // a stroke is never thinner than the picture can show: farther away it grows wider and fainter
  float wide = max(0.016, 1.3 * du);
  float line = smoothstep(wide, 0.0, min(p, 1.0 - p)) * mix(1.0, 0.016 / wide, 0.75);
  // spray torn off the crest: a hair or two behind it
  float hair = cN(vec2(w.x * 0.5 + id * 5.0, p * 26.0 - t * 0.1));
  float torn = smoothstep(0.62, 0.80, hair) * smoothstep(0.20, 0.03, p) * smoothstep(0.05, 0.02, du);
  vec3 c = vec3(0.0064, 0.0052, 0.0040);
  c += vec3(0.125, 0.105, 0.082) * (1.0 - 0.8 * far) * (0.35 + 0.65 * smoothstep(0.35, 0.08, du)) * high * exp(-p * 4.2) * (0.7 + 0.5 * cN(vec2(w.x * 0.22, p * 9.0 + id)));
  c += vec3(0.014, 0.012, 0.0095) * smoothstep(0.4, 0.9, cN(vec2(w.x * 0.09, w.y * 0.3))) * (0.4 + 0.6 * back);
  return c + vec3(0.78, 0.72, 0.62) * (line * high * smoothstep(0.17, 0.05, du) + 0.16 * torn * high) * (1.0 - 0.9 * far);
}`;function an(t,e,a,n,o){return t.track(new O0({uniforms:{uMvWind:Bo.uMvWind,tNoise:{value:Q0()},...e,...a},vertexShader:n,fragmentShader:o,transparent:!0,depthWrite:!1,fog:!1,side:ne}))}function _a(t,e){const a={tNen:{value:t.track(Re("court-nen",!0))},tDoi:{value:t.track(Re("court-doi"))},tSang:{value:t.track(Re("court-sang",!0))}},n=new Vt(t.track(Ta()),an(t,e,a,`
${S0}
attribute vec3 aCard;  // 0 the picture / 1.. a bank, seed, -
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
${S0.replace("float horizonY","float unused")}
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
    // sky and sea drift, the mountains stand: two samples that take turns
    float run = smoothstep(0.17, 0.42, up) + 0.45 * smoothstep(-0.12, -0.34, up);
    p.y = abs(p.y);
    vec2 dir = vec2(1.0, 0.45 * sin(p.x * 11.0 + p.y * 9.0)) * run * (0.045 + 0.05 * uSky.x);
    float k = t * (0.022 + 0.03 * uSky.x);
    vec2 q0 = p + dir * (fract(k) - 0.5);
    ${Ot?"vec3 c = texture2D(tNen, vec2(1.0 - abs(1.0 - abs(p.x)), 1.0 - abs(1.0 - p.y))).rgb;":`vec2 q1 = p + dir * (fract(k + 0.5) - 0.5);
    vec3 c = mix(texture2D(tNen, vec2(1.0 - abs(1.0 - abs(q0.x)), 1.0 - abs(1.0 - abs(q0.y)))).rgb, texture2D(tNen, vec2(1.0 - abs(1.0 - abs(q1.x)), 1.0 - abs(1.0 - abs(q1.y)))).rgb, abs(fract(k) * 2.0 - 1.0));`}
    vec3 below = cloud(vec2(vC.x / 25.0 + t * 0.006, vC.y / 12.0));
    c = mix(c, below, smoothstep(0.07, 0.0, p.y));
    col = mood(c, up);
    if (uSky.w > 0.001) {
      // the sea of ink out to the horizon, seen as it lies
      float far = 260.0 / max(1.2, 1.5 - vC.y * 1.6);
      col = mix(col, inkSea(vec2(vC.x * far * 0.012, far), 0.4, clamp(far / 90.0, 0.0, 1.0)) + vec3(0.05, 0.048, 0.044) * exp(vC.y * 0.6), smoothstep(0.0, -0.15, vC.y) * smoothstep(0.35, 1.0, uSky.w));
    }
    if (uSky.z > 0.001) {
      // the sky tears open from the line of the horizon, first where the sun stands
      float rag = (cF(vec2(vC.x * 0.13, 4.0 + step(vC.y, 1.5) * 9.0)) - 0.52) * 9.0 + (cN(vec2(vC.x * 0.7, vC.y * 0.35)) - 0.5) * 2.2 + (cN(vec2(vC.x * 2.6, vC.y * 1.1)) - 0.5) * 0.9;
      float sun = exp(-vC.x * vC.x / 130.0);
      float w = uSky.z * uSky.z * 46.0 + uSky.z * 7.0;
      float d = w * (1.0 + 0.5 * sun) + min(rag * min(1.0, w * 0.35), w * 0.8 + sun) - abs(vC.y - 1.5);
      if (uSky.z > 0.999) d = 9.0;
      vec2 q = vec2(0.5 + vC.x / 114.0, ${Ba.toFixed(2)} + vC.y / 33.5);
      vec3 s = texture2D(tSang, vec2(1.0 - abs(1.0 - abs(q.x)), clamp(1.0 - abs(1.0 - q.y), 0.01, 0.99))).rgb;
      s = max(mix(vec3(luma(s)), s, 1.3), 0.0) * 1.5;
      s = mix(s, rosy(below), smoothstep(0.17, 0.02, q.y));
      // the sun of the new day over the far mountains, straight ahead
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
}`));n.name="court-sky",n.renderOrder=-1.9;const o=new Vt(t.track(La()),an(t,e,a,`
${S0}
attribute vec3 aSea; // distance from the rim, 0..1 to the outer border, height of the bowl
varying vec3 vW;
varying vec2 vS;
varying float vH;
varying float vInk;
${rn}
void main() {
  vec3 p = position;
  // the clouds turn from the page outward, and turn back towards it
  vInk = clamp((uSky.w * 1.35 - aSea.y) / 0.35, 0.0, 1.0);
  if (uSky.z > 0.0005) vInk = uSky.w; // (at the end they come back everywhere at once)
  vInk *= vInk * (3.0 - 2.0 * vInk);
  float ink = -1.35 - 0.02 * aSea.x - aSea.y * aSea.y * 17.0 + wave(p.xz, uMvWind.w).z * 0.62 * smoothstep(0.0, 5.0, aSea.x);
  p.y = mix(aSea.z, ink, vInk);
  vW = p;
  vS = aSea.xy;
  vH = horizonY();
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,`
${S0.replace("float horizonY","float unused")}
${sn}
varying vec3 vW;
varying vec2 vS;
varying float vH;
varying float vInk;
${rn}
void main() {
  float t = uMvWind.w;
  vec2 q = vW.xz;
  vec3 w = wave(q, t);
  // two layers of the painted cloud at different sizes, sliding over each other
  vec2 d = vec2(t * 0.011, t * 0.004);
  vec3 c0 = cloud(q / vec2(24.0, 9.0) + d + w.xy * 0.05);
  vec3 c1 = cloud(q / vec2(43.0, 17.0) - d * 0.6 + 0.37);
  float mixer = 0.5 + 0.5 * sin(q.x * 0.11 + 1.7 * sin(q.y * 0.07) + t * 0.02);
  vec3 c = mix(c0, c1, 0.2 + 0.6 * mixer);
  float l = luma(c);
  vec3 col = mood(c, -0.25);
  if (uSky.z > 0.001) {
    // a window: the lands far below as they lie on the card behind it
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
    // foam licks at the crag
    float lick = cN(q * 0.55 + t * 0.12) - 0.5;
    float slope = fwidth(lick);
    ink += vec3(0.16, 0.152, 0.14) * smoothstep(1.3, 0.2, abs(vS.x - 1.6 - w.z * 0.9)) * smoothstep(0.045, 0.0, abs(lick)) * smoothstep(0.10, 0.24, slope / max(fwidth(q.x) + fwidth(q.y), 0.0001)) * smoothstep(0.3, 0.6, cN(q * 0.3 + 8.0));
    float turned = smoothstep(0.25, 0.6, vInk + (1.0 - l) * 0.35 - 0.2);
    col = mix(col, ink, turned);
  }
  float a = uSeen * (1.0 - smoothstep(0.62, 1.0, vS.y)) * mix(smoothstep(-25.0, -36.0, vW.z), smoothstep(-16.0, -26.0, vW.z), uSky.w);
  gl_FragColor = vec4(col, a);
}`));o.name="court-sea",o.renderOrder=-1.8;for(const r of[n,o])r.frustumCulled=!1,t.group.add(r);return[n,o]}const rn=`
vec3 wave(vec2 p, float t) {
  vec3 s = vec3(0.0);
  vec4 a;
  a = vec4(0.21, 0.13, 0.50, 0.55); s += vec3(a.xy * cos(dot(p, a.xy) + t * a.z), sin(dot(p, a.xy) + t * a.z)) * a.w;
  a = vec4(-0.17, 0.31, 0.62, 0.42); s += vec3(a.xy * cos(dot(p, a.xy) + t * a.z), sin(dot(p, a.xy) + t * a.z)) * a.w;
  a = vec4(0.52, 0.27, 0.95, 0.22); s += vec3(a.xy * cos(dot(p, a.xy) + t * a.z), sin(dot(p, a.xy) + t * a.z)) * a.w;
  a = vec4(-0.63, 0.71, 1.2, 0.13); s += vec3(a.xy * cos(dot(p, a.xy) + t * a.z), sin(dot(p, a.xy) + t * a.z)) * a.w;
  return s;
}`;function Ta(){const t=[],e=[],a=[],n=[],o=(s,u,i,c,l,f)=>{const h=t.length/3;for(let A=0;A<=u;A++)for(let d=0;d<=s;d++){const[k,y]=[d/s,A/u];t.push(...i(k,y)),e.push(c(k),l?y:y*1.8-.5),a.push(l,f,0)}for(let A=0;A<u;A++)for(let d=0;d<s;d++){const k=h+A*(s+1)+d;n.push(k,k+1,k+s+1,k+1,k+s+2,k+s+1)}};o(24,2,(s,u)=>{const i=(s*2-1)*Ia*1.9;return[V.x+i,(u*1.8-.5-Fn)*Na,Gn+.0022*i*i]},s=>.5+(s*2-1)*.95,0,0);for(const[s,u,i,c]of[[1,-110,-17.2,6.4],[2,-101,-17.4,7.2],[3,-93.5,-17.6,7.4]])o(16,1,(l,f)=>[V.x+(l*2-1)*74,i+(f-.5)*c,u+9*(l*2-1)**2],l=>l,s,s*.31);const r=new ae;return r.setAttribute("position",new yt(t,3)),r.setAttribute("uv",new yt(e,2)),r.setAttribute("aCard",new yt(a,3)),r.setIndex(n),r}function La(){const t=Ot?56:88,e=Ot?9:14,a=[],n=[],o=[];for(let s=0;s<=e;s++)for(let u=0;u<t;u++){const i=u/t*Math.PI*2,[c,l]=[Math.cos(i),Math.sin(i)],f=1/Math.hypot(c/84,l/(l<0?60:46)),h=Math.pow(s/e,1.35),A=20.5+(f-20.5)*h;a.push(V.x+c*A,0,V.z+l*A),n.push(A-22,h,-6.2-15*Math.pow(h,1.3))}for(let s=0;s<e;s++)for(let u=0;u<t;u++){const[i,c]=[s*t+u,s*t+(u+1)%t];o.push(i,c,i+t,c,c+t,i+t)}const r=new ae;return r.setAttribute("position",new yt(a,3)),r.setAttribute("aSea",new yt(n,3)),r.setIndex(o),r}const Ee={storm:0,creep:0,sea:0,fly:0,blank:0,black:0,paint:0,clear:0},cn={...Ee,paint:1,clear:1},vo={0:Ee,1:{...Ee,storm:.8,creep:.62,fly:.12},2:{...Ee,storm:1,creep:1,sea:1,fly:1,black:.3},3:{...Ee,storm:1,creep:.5,sea:1,fly:.75,black:1,blank:1},4:cn,5:cn},Ea={storm:2.6,creep:3.2,sea:2.8,fly:3,blank:2.6,black:2.4,paint:3.4,clear:3.2},Ha={paint:3.6,blank:6.4,clear:2.5,black:6.4,storm:6.4,sea:2.6,fly:4},[Xa,Oa,Ra]=[new W(1.3,1.48,1.5),new W(1.65,2.05,2.4),new W(1.65,1.95,2.1)],qa=Object.keys(Ee),Ga=t=>t*t*(3-2*t),ln=[[-.72,.17],[.6,.14],[-1.15,.12],[1.06,.19],[-.33,.1]];function Fa(t,e){const{b:a,game:n}=t,o=Ma(),r=Da(),s=ba(a,o).material.color,u=_a(a,r),i=Sa(a);a.track({dispose:()=>{Jo.value=1,tn.more=0}});const c={...vo[rt.phase]},l={...c};$a(t,e,()=>l.storm);let f=rt.turn,h=rt.phase,A=99,d=0,k=0;const y=(v,x)=>{d>=qe||o.uTear.value[d++].set(v,x,0,1)};let M=null,I=null,D=null;const m=()=>{const v=[],x=(R,F)=>{R instanceof W&&v.push({c:R,base:R.clone(),light:F})},g=R=>R?.material?.uniforms;x(g(fo.quad)?.uColor?.value,!1),x(g(fo.quad)?.uShaftColor?.value,!0);const P=g(fo.quad)?.uOpacity?.value;P instanceof st&&(D={v:P,base:P.clone()});for(const R of["mist-sheet-0","mist-sheet-1","mist-sheet-2"])x(g(n.scene.getObjectByName(R))?.uColor?.value,!1);x(g(n.scene.getObjectByName("light-shafts"))?.uColor?.value,!0);const O=g(a.group.getObjectByName("cloud-rags"));return x(O?.uColor?.value,!1),x(O?.uColor2?.value,!1),v},z=new W,[S,w,b]=[new W(9275006),new W(1447194),new W(16180932)];a.updaters.push((v,x,g)=>{f!==rt.turn&&(f=rt.turn,h!==rt.phase&&(A=0),(h===0&&rt.phase===5||h===5&&rt.phase===0)&&Object.assign(c,vo[rt.phase]),h=rt.phase,(h===0||h===1)&&i.wipe(),h>=4&&i.wipe(),h===4&&o.uSun.value.set(rt.core.x-V.x,rt.core.z-V.z,0,1)),A+=v;const P=vo[h];for(const q of qa){const ut=P[q];if(h===4&&A<(Ha[q]??0))continue;const ft=h===0?1.7:h===4?q==="creep"?1.6:q==="sea"?2:1:1;c[q]+=Math.max(-1,Math.min(1,(ut-c[q])*1e6))*Math.min(Math.abs(ut-c[q]),v*ft/Ea[q]),l[q]=Ga(c[q])}for(const q of rt.marks.splice(0))q.kind==="splash"?i.splash(q.x,q.z,q.size):y(Math.atan2(q.x-V.x,V.z-q.z),Math.min(.3,q.size/21));if((h===2||h===3)&&d<ln.length&&A>1.2+d*1.1&&y(...ln[d]),h<2&&c.fly<.2&&d){for(const q of o.uTear.value)q.set(0,0,0,0);d=0}for(const q of o.uTear.value)q.w&&(q.z=h>=4?c.paint>.6?Math.max(0,q.z-v/1.6):q.z:Math.min(1,q.z+v/1.3));k=h===4&&A>1.6?Math.min(1,k+v/.9):h>=4?k:0,o.uSun.value.z=1-(1-k)**3,o.uSun.value.w=k>0&&h===4?1-X0.smoothstep(A,2.9,3.9):0,o.uPage.value.set(l.creep,l.blank,l.paint,h===4&&c.paint<1?1:Math.max(0,o.uPage.value.w-v*.35)),r.uSky.value.set(l.storm,l.black,l.clear,l.sea),s.copy(Xa).lerp(Oa,l.blank).lerp(Ra,l.paint),i.uFly.value.set(l.fly,1.3-.25*l.storm),r.uSeen.value=X0.smoothstep(-g.z,24,33),Jo.value=1+(s.g*(1+.14*l.blank)-1)*r.uSeen.value,tn.more=.95*r.uSeen.value;for(const q of u)q.visible=r.uSeen.value>.002;const O=n.scene.fog;if(!O?.color)return;const R=Ss;M??={fog:O.color.clone(),mist:[Be.fogB[0],Be.fogB[1],Be.fogB[2]],ambient:R.uMvAmbient.value.clone(),mistC:R.uMvMistColor.value.clone(),density:O.density,low:Be.fogA[0]};const[F,$,ct]=[l.storm,Math.max(l.black,l.sea*.6),l.clear*r.uSeen.value];z.copy(M.fog).lerp(S,F).lerp(w,$).lerp(b,ct);for(const q of I??=m())q.c.copy(q.base).multiplyScalar(q.light?(1-.35*F)*(1-.75*$):(1-.45*F)*(1-.92*Math.max(l.black,l.sea)));const it=Math.max(ct,.8*r.uSeen.value);D&&D.v.copy(D.base).multiplyScalar(1-.85*it),O.color.copy(z),O.density=M.density*(1-.35*$)*(1-.6*it),Be.fogA[0]=M.low*(1-.8*it),R.uMvFogColor.value.copy(z);const nt=(1-.4*F)*(1-.94*$);for(let q=0;q<3;q++)Be.fogB[q]=M.mist[q]*nt;R.uMvMistColor.value.copy(M.mistC).multiplyScalar(nt),R.uMvAmbient.value.copy(M.ambient).multiplyScalar((1-.25*F)*(1-.55*$))})}function $a({b:t},e,a){const n=se.map((s,u)=>{const i=u<4,c=i?u:7-u,l=Math.PI*(i?1:0)+(i?1:-1)*(-.34+c*.33),f=V.r+5.2+c%2*1.3,h=Ua(u,7.4,1.5);return h.rotateX(-.5),h.rotateY(Math.cos(l)*-.62),h.translate(V.x+Math.cos(l)*f,-1.7-c%2*.9,V.z+Math.sin(l)*f),h}),o=t.track(e.clone());o.vertexColors=!0,o.forceSinglePass=!0,o.color.setRGB(1,1,1);const r=new Vt(t.track(dt(n)),o);r.renderOrder=2,r.name="court-ribbons",t.group.add(r),t.updaters.push((s,u)=>{r.position.y=Math.sin(u*.7+1)*.12-a()*9,r.visible=a()<.98})}function Ua(t,e,a){const n=new jt(e,a,40,3),o=n.getAttribute("position"),r=n.getAttribute("uv");for(let i=0;i<o.count;i++){const[c,l]=[o.getX(i)/e,o.getY(i)/a],f=Math.pow(Math.abs(c)*2,2.2),h=c*21+l*2.4+t*1.9,A=.17+.36*f,d=Math.max(0,Math.abs(c)-.36)*9;o.setXYZ(i,c*e*(1-.1*f)+l*.25*Math.sin(t+c*4),l*a*(1-.42*f)*Math.cos(d*.8)-.95*(1-4*c*c)+.35*Math.sin(c*6+t)+(c>0?.5:-.5)*f,Math.sin(h)*A+Math.sin(h*.47+1)*.22-.9*f+l*a*.55*Math.sin(d*.8)),r.setXY(i,r.getX(i),1-(t+1-r.getY(i))/8)}n.computeVertexNormals();const s=n.getAttribute("normal"),u=new Float32Array(o.count*3);for(let i=0;i<o.count;i++){const c=Math.max(0,s.getX(i)*-.62+s.getY(i)*.5+s.getZ(i)*.6),l=Math.pow(Math.abs(i%41/40-.5)*2,6),f=(.07+.95*c*c)*(1-.55*l);u.set([f,f*(.7+.2*c),f*(.46+.32*c)],i*3)}return n.setAttribute("color",new f0(u,3)),n}const He=2048,D0={hood:[10,10,737,730,30,30,970,960],scroll0:[770,10,121,694],scroll1:[914,10,121,694],scroll2:[1058,10,121,694],trunk:[770,724,869,662,310,130,1010,770],sleeve:[10,760,632,655,25,38,810,840],claw:[1662,10,365,416,1118,30,424,484],flat:[662,1406,397,392,622,34,462,456],face:[1662,446,278,384,364,322,296,408],point:[1082,1406,478,335,884,484,556,390],mane:[1662,850,308,238,560,30,440,340],sheet4:[1662,1108,188,190],sheet2:[1662,1318,174,184],sheet5:[1858,1318,178,182],sheet1:[10,1435,174,180],splash:[206,1435,178,180],sheet0:[406,1435,192,176],sheet3:[1582,1522,186,168],blot:[1858,1520,160,160],shade:[406,1631,120,119],stroke:[1082,1761,467,114],wash:[10,1635,99,99]},ve=[2048,1312],Wa={crown0:[1130,6,276,336],crown1:[1422,6,276,336],crown2:[1714,6,276,336],crown3:[1130,350,276,336],crown4:[1422,350,276,336],crown5:[1714,350,276,336],raised:[8,656,607,622,1590,50,820,840],hoodWhite:[640,700,443,397,1080,84,540,484],trunkWhite:[1110,700,905,460,776,240,1160,590]},I0=[280,320],Ya=["Trúc Lâm","Thạch Động","Lôi Trì","Tuyết Sơn","Hắc Thành","Đại Mạc","Hỏa Sơn","Vân Hải"],un=16,Za=["AAAAAAAA5MzFAwAAAAAAAAAAAABwAP/+/QMAAADwAwAAAMA5fAD//v0DAAAA+AcAAADg/x4A//79AwAAAPwPAAAA8D8PHP/+/QMAAAD+DwAAAP7/Dz///v0DAAAA/h8AAAD///8///79AwAAAPw/AACA////If/+/QMAAAD4PwAAgP///wD//v0DAAAA/n8AAMD///8G//79AwAAAP//AIDA////D//+/QMAAAD1/wGA2P///zH//v0DAAAA+P8D+Nj///84//79AwAAAPj/Bzji////PP/+/QMAAAD4/x8c/P//vzf//v0DAAAA/P8/vv////9z//79AwAAAP7/P/7/////f//+/QMAAAA+/j/8/////3///v0DAAAAHv4//P///v8///79AwAAABy8P/z/P/z/H//+/QMAAAAcvD/+/w/4/x///v0DAAAAHLw//v8H8P8f//79AwAAAAy8D/z/A/D/H//+/QMAAAAIvA/8/wPg/x///v0DAAAAAJwP/P8BwP8f//79AwAAAACcAfj/AMD/D//+/QMAAAAAjAD4/wCA/w///v0DAAAAAAAA8H8AgP8H//79AwAAAAAAAPB/AAD/A//+/QMAAADADwD4fwAA/wf//v0DAAAA8B8A8H8AAP8H//79AwAAAPg/APD/AID/A//+/QMAAAD8fwDA/wHA/wP//v0DAAAA/P8AgP8H8P8D//79AwAAAP7/AAD/D/j/AP/+/QMAAAD+/wEA////HwD//v0DAAAA//8BAP///x8A//79AwAAAP//AQD///8fAP/+/QMAAAD//wEA/v//DwD//v0DAAAA//8BAPz//w8A//79AwAAAP//AQD4//8PAP/+/AMAAAD//wEAgP8/BgD//PgDAAAA//8BAID/PwAAy7zwAwAAAP7/AQAA9x8AAIkYwAIAAAD+/wAAAP4BAAAAAAAAAAAA/v8AAAA4AAAAAADAcAAAAPx/AAAAAAAAAAAA4P8AAAD8fwAAAAAAAAAAAPz/BwAA+D8AAPgDAAAAABj//58DAPAfAAD8BwAAAAD4////AwDgHwAA/gcAAACA/////38AwA8AAP9/AAAAwP////9/AIADAAD/fwAAAMj/////fxwAAACA/38AAAD4/////38eAAAAAP9/AAAA+P//////BwAPAID/fwAAAPD//////wOYBwCA//8BAAD+//////8f8AEAgP//AQAA/v//////H/zhA8D//wEAAP7//////x/8/wOA//8BAAD8//////8H/j8CgP//BwAA8P//////A/4fAID//wcAAOD//////wH+/wCA//8DAADA/////38A/v8BgP//AQAAwP////8/AP8/A8D//w8AAMD/////fwD/nwPA//8fAADg//////8A/98G4P//GwAAwP////9/AP8/Bvj//38AAMD/////fwD//wf8//93AADA/////38AAAAAPv//RwAAwP////9/ADAAAB73/4cBAMD/////fwDwAQCev//vAwCA/////wcA+A8Anvv//wcAAP////8PAPgPAIbz/38AAAD8////BwD4BwDC4/+/BwAA8P///wAA/gcAwIP//x8AALj//38AAP4HAMDD//8/AAC4//8/AAD/AQDA4///PwAA+P//fwCA/wEAgOP//y8AAPD//38AAP4BAADD//8fAADg/f9/BAD4AAAAwv//PwAAwP3/fwQA8AAAAOD//z8AAAD/f3wAAAAAAADA//9/AAAAM38AAABgAAcAgP//fwAAADBzAAAAfgA+AAD///8AAAAgQwAAAP8AfwAA/v/gAAAAAAEAAAD/AH8AAAD/wAAAAAABAAAA/wD/AAAAfkAAAAAAAACYAf+A/wAAAAAAAPgAgAcAmAD/wX8wABCAAAD/AcA/AAAA/uF/8MMY4AEA/wHg/wAAAP7zP/DHH/wBAP8B4P8HAAD+9z/4z3/+AQD/A/D/fwAA/MMf+O9//gMA/wPw//8DAPiAB/jv//4HwP8D4P//AwAAAAD85//8D+D/A/D//wOAA8AP/Od//D+A/gfw//8HgA/gH/7Hf/gfAP8PgP//D4B/8D//Q7/wDwD/H8D3/x/Af/A//oMd4AeA/z/A8f8f4H/wP/AAFMADwP//YOH/P/A/8D8AAAAAAOD//wDA/z/8P/A/fwAAeADw//cBAP9/+B/wP38AAHgA+P/nAwD+efAf4B9/AAB8APj/xwMA/PDgD8APfwAA/AD8Pw8AAPDwwAMAAH8AAPwB3D8PAAAA4AEAAAB/AAB+AOw9DwAAAMABAAAAfwAAfgDgPQ8AAAAAAAAAAAAAAAAA4DwOAAAAAAAAAAAAAAAAAGAcDvD/PwAAAAAAAAAAAAAAHAD4////AAAAAAAAAAAAAAAA+P///wAAAAAAAAAAAAAAAPj///8BAAAAAAAAAAAAAAD4////AQAAAAAAAAAAAAAA8P//PwAAAAAAAAAAAAAAAPAHAAAAAAAAAAAAAAAAAACAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=","f/79+f/z788/gAAAAAAAAP///f///+//P8AAAAIAGAD///3////v/z/AAAACABgA///9////7/8/wAAAAwAIAP///f///+//P8ABAAMADAD///3////v/z/AAQAHABwA///9////7/8/wAAABwAcAP///f///+//P+ABAAcAHAD///3////v/z/gAQAHAB4A///9////7/8/4AGABwAeAP///f///+//P+ABgAcAHgD///3////v/3/gAYMHGB4M////////7///4AOPBzg+B////f///+//v+AHin94/Af///3////v/z/4Afh/+P8H///9////7/8/+Af4f/D/A////f///+//P/8P/v/4/wf///3////v/z//H/h/4P8D2H/w/8D+g/8H+Ef8//D/AwAMABgAYACAAKBgsILAHgZ83Pk45+POxz8AgIACABoA///9////7/8/AAAAAAAAAP///f///+//PwAAAAAAAAD///3////v/z8AAAAAAAAA///9////7/8/gAAAAAAAAP///f///+//P4AAAAIAAAD///3////v/z8AAAACAAAA///9////7/8/4AAAAAAYAP///f///+//P+AAAAEAAAD///3////v/z+AAIADAAAA///9////7/8/4ACAAgAGAP///f///+//P+ABgAcAFgD///3////v///ggYMHCh4A///9////7///4GGDhwMeDP///f///+//v+P9h/cD/gf///3////v/7/vv53/efgf///9////7////z/8//H6D////f///+//H///9P/B/wbcf/D/4P6D/9/+P/7/mf8PAAwAGABgAMAA/z/4//j+BwAAAAAAAAAAAP0/8P/A+wYAAAAAAAAAAACwAIATgH8AAAAOAAAAAAAAAAAAAAAGAAAA7gAAAAAAAAAAAAAAAAAAAP4AAAD4AAAADwAAgAMAAAD+AQAA/gMAAI8/f4ADAAAA/wMAAP8HAPD///+PfwAA4P8DAAD/BwD4/////38AAPD/AwCA/w8A/v////9/AADw/wMAgP8PAP///////wAAsP8DAPD//wH+//////8H4Ob/AwD+//8D/v//////B+D/vwMA/v//7////////x/g/78BAP6P/+////////8/4P//wQf/h//P////////P+D//+AP/wP+z////////x/g///5Hf8D/g/+//////8B4P//fxD+AfwH/P//////AeD//x8A/gD8A/z/////fwD4//8BAPwA+AH4/////38A+P//BwD4AfgA+P////9/APj///8A+AN+APj/////fwD4////AfgHfwBw9///P34A+P///wPgjx8AcPv//392APj///8HgP8HAHD7////dgDw////BwD8AQBw/////38AsP///wMA+AAA8P////9/ALD///8DAHAAAPD/////PQDw4//vBwAwAADw/////wcA4PH//w8AAAAA8P////8PAABwhD8PAAAAAMD/////DwAAeAAPDAAAAAAAvv//PwMAADgADwwAAAAAAA7//w8AAAA4AAcMAAAAAAAAAAAAAAAAeAAHDAAAAAAAAAAAAAAAADgABwYAAAAAAAAAAAAAAAAYgAcCAAAAAAAAAAAAAAAAAIADAAAAAAAAAAAAAAAAAADAAQAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=="],Bt=0,me=1,$n=2,ze=3,Xe=4,Un=5,Wn=6,Yn=7,Xo=8,Oo=9,Zn=10,Vn=11,ce=14,Pe=10,Ae=0,Va=1,N0=2,ja=3,Ka=4,B0=5,Qa=6,Ca=7,Ja=8,tr=9,er=10,or=11;const fn=1,An=2,nr=3,sr=4,ar=`
float gHash(vec2 p) { return fract(sin(dot(mod(p, 289.0), vec2(12.9898, 78.233))) * 43758.5453); }
float gNoise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(gHash(i), gHash(i + vec2(1.0, 0.0)), f.x), mix(gHash(i + vec2(0.0, 1.0)), gHash(i + vec2(1.0, 1.0)), f.x), f.y);
}`,rr=`
#include <common>
${ar}
attribute vec4 aMeta; // bone, kind, how loose the cloth is, a number of its own
attribute vec4 aMore; // by kind, see summit_giant_mesh.ts
uniform mat4 uBone[${Vn}];
uniform vec4 uArm[${ce*2}]; // xyz, how far the sleeve is drawn out there
uniform vec3 uX, uU, uN;
uniform vec4 uClock;  // time, breath, shiver of the paper, wall z
uniform vec4 uPoseOf; // west hand, east hand (0 flat, 1 claw, 2 point), sleeve shown, body shown
uniform vec4 uLag[4]; // how the cloth trails: body, head, west arm, east arm
uniform vec4 uMany;   // sheets in the air 0..1, their whirl (an angle), wings 0..1, page 0..1
uniform vec4 uBurst;  // seconds since sheets came loose (-1 none), wind x, wind y, share of the sheets
uniform vec4 uDripT;  // seconds since ink fell off it (-1 none), strips 0..1, 1 = the strips stand up out of the cloud, how high their foot is then; else how far the long scrolls have come apart
uniform vec3 uCore;
uniform vec2 uFront;   // west arm, east arm: 1 = it reaches across the breast, so its sleeve lies over the robe
uniform vec4 uThread; // how far the threads reach 0..1, slack, -, -
uniform vec4 uTop;    // centre of the face, metres from there to the foot
uniform vec4 uRaise;  // west arm raised 0..1, east arm, how far the face is out of the shade, how far the ink has run over it
uniform vec4 uInk;    // (see the fragments)
uniform vec4 uCrown[2]; // the ink that stands up under a blow: x, z, seconds since (-1 none), metres across
varying vec2 vUv;
varying vec4 vData;   // kind, height below the face 0..1, across the part, loose / own number
varying vec3 vWorld;
varying vec4 vAux;
varying vec4 vRole;   // sheet of pictures, PLAIN.., share of it that is there, 1 = hand or sleeve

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
  // (pictures of the second sheet are written two further to the right)
  vRole = vec4(step(1.5, uv.x), kind < 0.5 ? aMore.w : 0.0, 1.0, 0.0);
  vUv = vec2(uv.x - 2.0 * vRole.x, uv.y);
  vAux = vec4(0.0);
  float shown = 1.0;
  vec2 across = p.xy;
  if ((kind < 0.5 && (bone == ${ze} || bone == ${Xe} || bone > 7)) || (kind > 0.5 && kind < 1.5)) vRole.w = 1.0;

  if (kind < 0.5 || (kind > 4.5 && kind < 7.5) || (kind > 9.5 && kind < 10.5)) {
    // ── a card on a bone ──
    if (kind > 4.5 && kind < 5.5) {
      w = (uBone[bone] * vec4(p, 1.0)).xyz;
    } else {
      if (bone == ${Bt}) {
        // it breathes: the breast widens, the shoulders go up
        p.xy *= 1.0 + uClock.y * vec2(0.014, 0.02) * smoothstep(-5.0, 0.0, p.y);
        p.xy += uLag[0].xy * aMeta.z;
      } else if (bone < 3) p.xy += uLag[1].xy * aMeta.z;
      p.xy += flap(p.xy, aMeta.z, aMeta.w) * 0.34;
      p.z += sin(t * 1.1 + p.x * 0.7 + p.y * 0.5) * aMeta.z * 0.6;
      if (bone == ${ze}) shown = step(abs(aMore.x - uPoseOf.x), 0.3);
      if (bone == ${Xe}) shown = step(abs(aMore.x - uPoseOf.y), 0.3);
      if (bone == ${ze}) vRole.z = 1.0 - uRaise.x;
      if (bone == ${Xe}) vRole.z = 1.0 - uRaise.y;
      if (bone == ${Xo}) vRole.z = uRaise.x;
      if (bone == ${Oo}) vRole.z = uRaise.y;
      if (bone > 7) p.xy += uLag[bone - 6].xy * aMeta.z * 1.3;
      if (vRole.z < 0.02) shown = 0.0;
      if (kind > 5.5 && kind < 6.5) {
        // the picture of a land, let down from the collar like a scroll: what is still rolled up lies in a roll at its lower end
        float open = uMany.w * aMore.y;
        float over = max(0.0, aMore.x - open);
        float r = 0.2 + 0.12 * (1.0 - uMany.w);
        p.y += over - (over > 0.0 ? sin(min(over / r, 6.0)) * r : 0.0);
        p.z += (over > 0.0 ? (1.0 - cos(min(over / r, 6.0))) * r : 0.0) + 0.25 * sin(aMore.x * 1.4 - t * 1.2) * aMore.x / aMore.y;
        vAux.x = clamp(over / 0.5, 0.0, 1.0);
        shown = step(0.01, uMany.w);
      }
      if (kind < 0.5 && (bone == ${ze} || bone == ${Xe})) vAux.y = aMore.y;
      w = (uBone[bone] * vec4(p, 1.0)).xyz;
      if (kind > 6.5 && kind < 7.5) {
        // mist: slow banks that come and go
        if (aMeta.w > 0.4) w += uU * 7.5 * uDripT.z;
        w += uX * (sin(t * 0.13 + aMeta.w * 40.0) * 1.8) + uU * sin(t * 0.17 + aMeta.w * 23.0) * 0.5;
        vAux.x = 0.72 + 0.28 * sin(t * 0.21 + aMeta.w * 31.0);
      }
    }
  } else if (kind < 1.5) {
    // ── a sleeve along its arm: x across, y metres up from its mouth ──
    int base = bone * ${ce};
    float step1 = aMore.x;
    float k = clamp(p.y / step1, 0.0, ${(ce-1).toFixed(1)});
    int i = int(min(floor(k), ${(ce-2).toFixed(1)}));
    float f = k - float(i);
    vec3 a = uArm[base + i].xyz, b = uArm[base + i + 1].xyz;
    vec3 a0 = i > 0 ? uArm[base + i - 1].xyz : a - (b - a);
    vec3 b1 = i < ${ce-2} ? uArm[base + i + 2].xyz : b + (b - a);
    vec3 tan1 = mix(b - a0, b1 - a, f) * 0.5;
    float len = length(tan1);
    tan1 = len > 1e-3 ? tan1 / len : uU;
    w = mix(a, b, f);
    if (p.y < 0.0) w += normalize(uArm[base + 1].xyz - uArm[base].xyz) * p.y;
    // near the arm the cloth goes with every bend of it, its far edge only with the arm as a whole
    vec3 side = normalize(mix(normalize(cross(tan1, uN)), normalize(uX - uU * (bone == 0 ? -0.34 : 0.34)), smoothstep(0.8, 3.0, abs(p.x)) * 0.9));
    float s = bone == 0 ? -1.0 : 1.0;
    float front = bone == 0 ? uFront.x : uFront.y;
    // (an arm that reaches across draws its train in: it must not lie over what is written before the hero)
    if (p.x > 0.0) p.x *= 1.0 - 0.42 * front * smoothstep(0.6, 3.0, p.x);
    vec2 fl = flap(vec2(p.x * 0.6, p.y * 0.55), aMeta.z, fract(aMeta.w) + float(bone) * 0.37);
    // heavy cloth: a fold runs down it, its lower edge trails behind the hand
    w += side * s * (p.x * (1.0 + 0.05 * sin(p.y * 1.3 - t * 1.4)) + fl.x * 0.4) + uU * fl.y * 0.42;
    w -= uU * smoothstep(1.4, 5.0, p.x) * 0.5;
    w += (uX * uLag[2 + bone].x + uU * uLag[2 + bone].y) * aMeta.z;
    across = p.xy;
    vRole.z = 1.0 - (bone == 0 ? uRaise.x : uRaise.y);
    // every sleeve is there twice, behind the trunk and before it: which one is seen depends on where the hand is
    shown = uPoseOf.z * step(0.02, vRole.z) * step(0.5, aMeta.w > 1.0 ? front : 1.0 - front);
    if (aMeta.w > 1.0) vRole.z *= 1.0 - smoothstep(0.5, 0.84, p.y / (step1 * ${(ce-1).toFixed(1)}) + 0.07 * abs(p.x));
  } else if (kind < 2.5) {
    // ── a scroll or a strip that hangs or rises from the body in an arc: aMore = root x, root y, angle, bend a metre ──
    float len = p.y;
    float open = (aMeta.w < 1.0 ? clamp(uMany.z * 1.5 - aMeta.w * 0.5, 0.0, 1.0) : uDripT.y) * p.z;
    float over = max(0.0, len - open);
    float s = min(len, open);
    float swing = aMeta.w < 1.0 ? 0.035 : 0.05;
    float kb = aMore.w + 0.012 * sin(t * 0.5 + aMeta.w * 19.0) + (aMore.w < 0.0 ? 1.0 : -1.0) * uLag[0].x * 0.006;
    // standing up out of the cloud they curl like smoke
    kb = mix(kb, (fract(aMeta.w * 7.3) > 0.5 ? 1.0 : -1.0) * (0.05 + 0.17 * sin(t * 0.55 + aMeta.w * 9.0 - s * 0.75)), aMeta.w < 1.0 ? 0.0 : uDripT.z);
    kb = abs(kb) < 0.004 ? 0.004 : kb;
    float th = (aMeta.w < 1.0 ? aMore.z : mix(aMore.z, -aMore.z, uDripT.z)) + swing * sin(t * 0.7 + aMeta.w * 11.0);
    vec2 q = vec2(sin(th + kb * s) - sin(th), cos(th) - cos(th + kb * s)) / kb;
    vec2 d = vec2(cos(th + kb * s), sin(th + kb * s));
    vec2 n = vec2(-d.y, d.x);
    float r = 0.42;
    float roll = min(over / r, 6.2);
    // a wing that is let go shrinks to nothing; the strips run out in a point
    float slim = aMeta.w < 1.0 ? smoothstep(0.0, 3.0, open) : sqrt(max(0.0, 1.0 - s / max(0.1, open))) * (0.75 + 0.25 * sin(len * 1.7 + aMeta.w * 23.0));
    if (over > 0.0 && aMeta.w < 1.0) q += d * sin(roll) * r;
    float wave = (sin(len * 0.85 - t * 1.7 + aMeta.w * 13.0) + 0.45 * sin(len * 1.9 - t * 2.6)) * 0.05 * len * (aMeta.w < 1.0 ? 1.0 : 0.6);
    q += n * (p.x * slim * (1.0 + (aMeta.w < 1.0 ? 0.0 : 1.6 * uDripT.z * (1.0 - 0.6 * s / max(0.1, open)))) * (1.0 + (over > 0.0 ? 0.1 : 0.0)) + wave * (aMeta.w < 1.0 ? 0.6 : 1.5));
    if (aMeta.w >= 1.0) q += vec2(aMore.x * 1.3, uDripT.w - 4.5 - aMore.y) * uDripT.z;
    vec3 l = vec3(aMore.xy + q, -1.2 + wave + (over > 0.0 ? (1.0 - cos(roll)) * r : 0.0));
    w = (uBone[${Bt}] * vec4(l, 1.0)).xyz;
    vAux = vec4(clamp(over / 1.2, 0.0, 1.0), 0.5 + 0.5 * cos(len * 0.85 - t * 1.7 + aMeta.w * 13.0), 0.0, 0.0);
    shown = step(0.02, open);
  } else if (kind < 3.5) {
    // ── sheets that ride on the wind round it: aMore = angle, radius, height, size ──
    float a = aMore.x + uMany.y * (0.6 + 0.8 * fract(aMeta.w * 7.7));
    float h = aMore.z + sin(t * 0.5 + aMeta.w * 30.0) * 0.9;
    vec3 c = uTop.xyz + uX * cos(a) * aMore.y + uU * h - uN * (sin(a) * aMore.y * 0.45);
    vec3 e = vec3(sin(t * 0.8 + aMeta.w * 50.0) * 0.9, t * (0.5 + fract(aMeta.w * 5.3)) + aMeta.w * 40.0, sin(t * 0.6 + aMeta.w * 70.0) * 0.8);
    p.z += (p.x * p.x - p.y * p.y * 0.5) * 0.5 * sin(t * 1.9 + aMeta.w * 20.0);
    // (none of them flies across the face)
    vec3 l = turn(e) * p * aMore.w * smoothstep(aMeta.w, aMeta.w + 0.08, uMany.x) * smoothstep(2.0, 3.6, length(vec2(cos(a) * aMore.y, h)));
    w = c + uX * l.x + uU * l.y + uN * l.z;
    vAux.y = 0.5 + 0.5 * normalize(turn(e) * vec3(0.0, 0.0, 1.0)).z;
    shown = step(aMeta.w, uMany.x);
  } else if (kind < 4.5) {
    // ── threads of ink from its breast to the small figure: x across, y 0..1 along, aMore = start, first bow ──
    float u = p.y * uThread.x;
    vec3 a = (uBone[${Bt}] * vec4(aMore.xy, 0.6, 1.0)).xyz;
    vec3 c3 = uCore;
    vec3 c1 = a + uX * aMore.z + uU * aMore.w;
    // (never lower in the frame than the figure they end in: no loop round whoever stands before it)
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
    // ── sheets that come off it: aMore = place on the body, when, size ──
    // (uBurst.w < 0: the other way round, they come in from both sides and become its shoulders)
    bool home = uBurst.w < 0.0;
    float since = home ? 0.9 - uBurst.w * aMore.z - uBurst.x : uBurst.x - aMore.z * uBurst.w;
    float g = max(0.0, since);
    vec3 c = (uBone[${Bt}] * vec4(aMore.xy, 1.0, 1.0)).xyz;
    vec2 off = uBurst.yz * g * g * (0.6 + aMeta.w) + vec2(sin(g * 3.1 + aMeta.w * 40.0), 0.35 * sin(g * 4.4 + aMeta.w * 9.0)) * min(1.0, g) * 0.9;
    if (home) off = vec2((aMore.x > 0.0 ? 1.0 : -1.0) * g * (3.0 + 6.0 * g) + sin(g * 4.0 + aMeta.w * 40.0) * g, g * (2.4 * sin(aMeta.w * 50.0) + 1.0));
    vec3 e = vec3(g * (1.5 + 3.0 * aMeta.w), g * (2.0 + 2.0 * fract(aMeta.w * 5.1)), aMeta.w * 6.3 + g);
    p.z += (p.x * p.x - 0.4 * p.y * p.y) * 0.6 * sin(g * 4.0 + aMeta.w * 9.0);
    vec3 l = turn(e * min(1.0, g * 2.0)) * p * aMore.w * smoothstep(0.0, 0.12, since) * (1.0 - smoothstep(2.2, 3.4, g));
    w = c + uX * (off.x + l.x) + uU * (off.y + l.y) + uN * l.z;
    vAux.y = 0.5 + 0.5 * normalize(turn(e) * vec3(0.0, 0.0, 1.0)).z;
    shown = step(0.0, since) * step(g, 3.4);
  } else if (kind > 10.5) {
    // ── the crown of ink a blow throws up: six moments, one card each: aMore = which hand, which moment ──
    vec4 q = aMore.x < 0.5 ? uCrown[0] : uCrown[1];
    float g = q.z;
    float m = g < 0.05 ? 0.0 : g < 0.12 ? 1.0 : g < 0.21 ? 2.0 : g < 0.32 ? 3.0 : g < 0.45 ? 4.0 : 5.0;
    shown = step(0.0, g) * step(g, 0.6) * step(abs(aMore.y - m), 0.3);
    float up = p.y > 0.0 ? 0.62 + 0.5 * smoothstep(0.0, 0.1, g) - 0.25 * smoothstep(0.2, 0.6, g) : 1.0;
    w = vec3(q.x, 0.05, q.y) + uX * p.x * q.w * (0.8 + 0.25 * smoothstep(0.0, 0.2, g)) + uU * p.y * q.w * up;
    vRole.z = 1.0 - smoothstep(0.48, 0.6, g);
  } else {
    // ── ink that runs off it: aMore = place, when, length ──
    float g = uDripT.x - aMore.z;
    float fall = max(0.0, g);
    vec3 c = (uBone[${Bt}] * vec4(aMore.xy, 1.2, 1.0)).xyz;
    float long1 = aMore.w * (0.2 + min(0.75, fall * 0.9));
    // a drop with a thin tail, never a rod
    w = c + uX * (p.x * (0.18 + 0.82 * smoothstep(0.35, 0.92, -p.y)) + 0.12 * sin(p.y * 5.0 + aMeta.w * 40.0)) + uU * (p.y * long1 - 5.0 * fall * fall);
    shown = step(0.0, g) * step(g, 1.9);
  }

  if (kind < 0.5 || (kind > 9.5 && kind < 10.5) || (kind > 5.5 && kind < 6.5)) shown *= uPoseOf.w;
  if (kind > 9.5 && kind < 10.5 && uMany.w < 0.01) shown = 0.0; // (no page, no light of it)
  // the white hood and trunk are not there before the ink runs out, the black hood no more when it has
  if (vRole.y > 1.5 && vRole.y < 2.5 && uInk.x <= 0.0) shown = 0.0;
  if (bone == ${me} && vRole.y > 0.5 && vRole.y < 1.5 && uInk.x >= 1.0) shown = 0.0;
  vWorld = w;
  if (shown < 0.5) w = cameraPosition - uN * -60.0; // (behind the lens)
  vData = vec4(kind, clamp(dot(uTop.xyz - w, uU) / uTop.w, -0.6, 1.4), across.x, aMeta.w);
  vAux.zw = bone == ${Bt} ? position.xy : across;
  vec4 clip = projectionMatrix * (viewMatrix * vec4(w, 1.0));
  vec3 ray = w - cameraPosition;
  float far = ray.y < -1e-3 ? (0.24 - cameraPosition.y) / ray.y : 1e4;
  if (ray.z < -1e-3) far = min(far, (uClock.w - cameraPosition.z) / ray.z);
  if (shown > 0.5 && far < 9e3) {
    vec4 g = projectionMatrix * (viewMatrix * vec4(cameraPosition + ray * far, 1.0));
    clip.z = g.z / g.w * clip.w;
  }
  gl_Position = clip;
}`,cr=`
#include <common>
uniform sampler2D tNoise;
float gHash(vec2 p) { return textureLod(tNoise, (floor(p) + 0.5) / 289.0, 0.0).r; }
${qn("gNoise","r")}
uniform sampler2D tPaint;
uniform sampler2D tLand;
uniform vec4 uClock;
uniform vec4 uPage;    // colour of the page, how strong
uniform vec4 uCell;    // the land's cell on its sheet
uniform vec4 uTone;    // tint of the light, gain
uniform vec4 uInk;     // how far it has drained 0..1, how far it is gone 0..1, blackness of the shadows, mist
uniform vec3 uMistCol;
uniform vec4 uShadeK;  // strength of the shadow under the west hand, the east hand, the body, the last stroke
uniform vec4 uMany;
uniform float uSunk;   // 1: it comes up from behind the page (or goes back there)
uniform vec4 uRaise;
uniform vec4 uDripT;
uniform vec3 uX, uU, uN, uHero;
uniform vec4 uClear;   // the middle of the small figure, how pale it is behind him
uniform vec3 uMask;    // the middle of the face
uniform vec4 uSmall[${Pe}];  // the small warnings on the paper: x, z, half their length as a vector
uniform vec2 uSmallR[${Pe}]; // how wide they are, how much they are there 0..1
// SOLID: the mesh that writes nothing but how near the body is. A program of its own: with its early way out in the painted one as well, Firefox on a Mac drew no giant
varying vec2 vUv;
varying vec4 vData;
varying vec3 vWorld;
varying vec4 vAux;
varying vec4 vRole;
void main() {
  float kind = vData.x;
  vec4 c;
  vec4 l = vec4(0.0);
  float rimA = 0.0; // (the soft edge, only the shadows need it)
  if (vRole.x > 0.5) {
    c = texture2D(tLand, vUv);
    if (kind > 4.5 && kind < 5.5) rimA = texture2D(tLand, vUv, 2.5).a;
  } else {
    c = texture2D(tPaint, vUv);
    if (kind > 4.5 && kind < 5.5) rimA = texture2D(tPaint, vUv, 4.0).a;
  }
  if (kind > 5.5 && kind < 6.5) l = texture2D(tLand, uCell.xy + vUv * uCell.zw);
  // most of a card is empty round its drawing: nothing below ever makes more of the paint than there is
#ifdef SOLID
  if ((kind < 3.5 || kind > 6.5) && c.a < 0.5) discard;
#else
  if ((kind < 3.5 || kind > 6.5) && c.a < 0.012) discard;
#endif
  // (of the black trunk only its rags are left under the white one)
  if (uInk.x >= 1.0 && vRole.y > 0.5 && vRole.y < 1.5 && vAux.w > -6.2) discard;
  // while the ink runs out both of them are there: what the front has long passed on the black one, or not reached on the white one, is left out
  if (uInk.x > 0.0 && uInk.x < 1.0 && vRole.y > 0.5 && vRole.y < 2.5) {
    float f = uInk.x * 1.12 - clamp((max(vData.y, -0.37) + 0.6) / 2.0, 0.0, 1.0) * 0.8;
    if (vRole.y > 1.5 ? f <= 0.0 : f > 0.236 && vAux.w > -6.2) discard;
  }
#ifdef SOLID
  if (uSunk < 0.5 && uInk.y <= 0.0 && uDripT.w <= 0.0) {
    // how near the body is, while it stands there whole: only its outline counts, none of the painting below
    if (kind < 0.5 && vData.w > 0.9 && vData.w < 1.6 && vAux.w < -4.6) discard;
    if (vRole.y > 3.5 && uInk.x >= 1.0 && length((vAux.zw - vec2(0.0, 1.5)) / vec2(1.75, 1.7)) > 1.0) discard;
    gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);
    return;
  }
#endif
  float n = ${Ot?"gNoise(vAux.zw * vec2(3.4, 1.4))":"gNoise(vAux.zw * vec2(2.6, 1.1)) * 0.65 + gNoise(vAux.zw * vec2(7.5, 2.4) + 9.0) * 0.35"};
  vec3 col = c.rgb;
  float a = c.a;
  bool paint = true;

  if (kind > 4.5 && kind < 5.5) { // a shadow on the paper
    float k = vData.w < 0.5 ? (vData.w < 0.2 ? uShadeK.x : vData.w < 0.35 ? uShadeK.y : uShadeK.w) : uShadeK.z;
    a = smoothstep(0.0, 0.9, rimA) * k;
    // the stroke a hand has drawn: dry brush, not a soft shade
    if (vData.w > 0.35 && vData.w < 0.5) a = c.a * k;
    // the pool of ink under the body is not a disc: it runs out in tongues
    if (vData.w > 0.5) a = smoothstep(0.12, 0.62, c.a * (0.55 + n * 0.9)) * k;
    gl_FragColor = vec4(vec3(0.03, 0.026, 0.026) * uInk.z, a * (1.0 - uInk.y));
    return;
  }
  if (kind > 6.5 && kind < 7.5) { // mist
    if (c.a * uInk.w < 0.02) discard;
    float m = ${Ot?"gNoise(vWorld.xz * 0.45 + uClock.x * vec2(0.12, 0.05) + vData.w * 9.0)":"gNoise(vWorld.xz * 0.35 + uClock.x * vec2(0.12, 0.05) + vData.w * 9.0) * 0.6 + gNoise(vWorld.xy * 0.9 - uClock.x * 0.09) * 0.4"};
    // it ends north of the hero and keeps away from him: nothing of the colossus lies over him
    vec3 ray = vWorld - cameraPosition, to = uHero - cameraPosition;
    vec3 q = ray * (dot(to, uN) / dot(ray, uN)) - to;
    vec2 g = cameraPosition.xz - ray.xz * (cameraPosition.y / min(-0.01, ray.y));
    float veil = smoothstep(1.8, 4.2, length(vec2(dot(q, uX), dot(q, uU)))) * (ray.y < -0.01 ? 1.0 - smoothstep(uHero.z - 5.5, uHero.z - 3.0, g.y) : 1.0);
    // while the body is behind the page its mist is there as well, not on the paper
    if (uSunk > 0.5 && ray.y < -0.01) veil *= max(smoothstep(-4.5, -2.0, vWorld.y), smoothstep(21.0, 23.0, length(g - vec2(0.0, -58.0))));
    // beside the paper lies cloud at first, black sea when the wings are out: there the mist is ink
    float sea = uMany.z * (ray.y < -0.01 ? smoothstep(17.0, 20.0, length(g - vec2(0.0, -58.0))) : 1.0);
    vec3 grey = mix(uMistCol, vec3(0.05, 0.048, 0.055), vData.w < 0.4 ? 0.0 : 0.82);
    gl_FragColor = vec4(mix(grey, vec3(0.012, 0.011, 0.014), sea), veil * c.a * smoothstep(0.1, 0.75, m) * uInk.w * vAux.x * (vData.w < 0.4 ? 0.34 : 1.0));
    return;
  }
  if (kind > 10.5) { gl_FragColor = vec4(vec3(0.012, 0.011, 0.012), c.a * smoothstep(0.0, 0.3, vRole.z * 1.3 - n)); return; }
  if (kind > 9.5) { // the page throws its light on the robe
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
    // the inside of the roll
    col = mix(col, vec3(0.5, 0.44, 0.34) * (0.6 + 0.4 * n), vAux.x);
    paint = false;
  }
  if ((kind > 1.5 && kind < 3.5) || (kind > 7.5 && kind < 8.5)) col *= 0.58 + 0.52 * vAux.y;
  // the long scrolls are fresh paper: less stained than what it wears
  if (kind > 1.5 && kind < 2.5 && vData.w < 1.0) col = mix(col, vec3(0.74, 0.67, 0.54) * (0.55 + 0.5 * vAux.y), 0.42);
  if (kind > 1.5 && kind < 2.5) { col = mix(col, vec3(0.62, 0.54, 0.42), vAux.x * 0.8); }

  // sleeve and hand change into the raised arm (and back) through torn ink
  if (vRole.z < 0.99) { float g = vRole.z * 1.42 - n - 0.12; a *= smoothstep(0.0, 0.16, g); col *= smoothstep(-0.05, 0.4, g); }
  // the blank face stays in the shade of the hood until it comes out of it, its middle first
  if (vRole.y > 2.5 && vRole.y < 3.5) {
    vec2 e = vAux.zw * vec2(0.62, 0.42) - vec2(0.0, 0.62);
    float k = smoothstep(0.0, 1.0, uRaise.z * 1.55 - length(e) * 0.36 - max(0.0, e.y) * 0.25);
    col *= k * k;
  }
  // the wrist comes out of the dark of the sleeve
  if (kind < 0.5) { col *= 1.0 - 0.94 * smoothstep(0.1, 0.8, vAux.y); a *= 1.0 - smoothstep(0.82, 1.0, vAux.y); }
  // ── the trunk has no foot: below the belt it goes to rags and ink ──
  if (kind < 0.5 && vData.w > 0.9 && vData.w < 1.1) a *= smoothstep(-0.1, 0.35, vAux.w + 6.6 + (n - 0.5) * 3.4);
  if (kind < 0.5 && vData.w > 1.4 && vData.w < 1.6) a *= smoothstep(-0.1, 0.4, vAux.w + 6.1 + (n - 0.5) * 2.0);
  // ── the ink runs out of it, from the hood down ──
  float L = dot(col, vec3(0.3, 0.59, 0.11));
  // (the scrolls behind it stand higher than the hood, but the hood is the first)
  float down = max(vData.y, -0.37) + (kind > 1.5 && kind < 2.5 ? 0.14 : 0.0);
  float seal = kind < 0.5 ? smoothstep(0.08, 0.2, c.r - max(c.g, c.b) * 1.25) : 0.0;
#ifndef SOLID
  if (uRaise.w > 0.0) {
    // first it runs over with black, in long drips
    float x = vWorld.x + (n - 0.5) * 0.9;
    float run = uRaise.w < 1.0 ? gNoise(vec2(x * 1.3, 21.0)) * 0.6 + gNoise(vec2(x * 3.1, 6.0)) * 0.4 : 1.0; // (all of it is black then)
    if (kind > 1.5 && kind < 2.5) run = n; // (no bars across a scroll that lies level)
    float f = uRaise.w * 1.34 - clamp((down + 0.6) / 2.0, 0.0, 1.0) - (1.0 - run) * 0.17 - (1.0 - n) * 0.13;
    col = mix(col, vec3(0.009) + col * 0.055, smoothstep(0.0, 0.03, f) * (1.0 - seal * 0.6));
  }
#endif
  if (vRole.y > 1.5 && vRole.y < 2.5 && uInk.x <= 0.0) discard;
  if (uInk.x > 0.0 && (paint || kind > 8.5)) {
    float run = uInk.x < 1.0 ? gNoise(vec2(vWorld.x * 1.7, 3.0)) * 0.6 + gNoise(vec2(vWorld.x * 5.0, 8.0)) * 0.4 : 0.5; // (all of it has run out: the front is past everything)
    if (kind > 1.5 && kind < 2.5) run = n;
    float th = clamp((down + 0.6) / 2.0, 0.0, 1.0) * 0.8 + run * 0.2;
    float f = uInk.x * 1.12 - th;
    float done = smoothstep(0.0, 0.035, f);
    // the same drawing with its stain washed out: white paper, soft grey folds, the thin black line of the brush
    float lc = sqrt(L);
    float s = pow(clamp((lc - 0.04) / (vRole.x > 0.5 ? 0.43 : kind > 1.5 && kind < 2.5 ? 0.72 : 0.78), 0.0, 1.0), 0.62);
    vec3 blank = mix(vec3(0.94, 0.87, 0.74), vec3(1.1, 1.06, 0.97), s) * s * s + vec3(0.014, 0.013, 0.011);
    if (vRole.y > 1.5 && vRole.y < 2.5) a *= done;
    // where the front stands the ink gathers before it falls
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
  // a hand over a small warning, or close to the hero, is only the drawing of a hand: its lines stay, the paper shows between them
  if (vRole.w > 0.5) {
    vec3 ray = vWorld - cameraPosition, to = uHero - cameraPosition;
    vec3 q = ray * (dot(to, uN) / dot(ray, uN)) - to;
    float k = 1.0 - smoothstep(2.3, 4.1, length(vec2(dot(q, uX), dot(q, uU))) + (n - 0.5) * 0.7);
    if (ray.y < -0.01) {
      vec2 g = cameraPosition.xz - ray.xz * (cameraPosition.y / ray.y);
      for (int i = 0; i < ${Pe}; i++) {
        if (uSmallR[i].y <= 0.0) continue;
        vec4 s = uSmall[i];
        vec2 d = g - s.xy;
        d -= s.zw * clamp(dot(d, s.zw) / max(1e-4, dot(s.zw, s.zw)), -1.0, 1.0);
        k = max(k, uSmallR[i].y * (1.0 - smoothstep(0.1, 1.1, length(d) - uSmallR[i].x + (n - 0.5) * 0.5)));
      }
    }
    a *= mix(1.0, mix(0.46, 0.2, smoothstep(0.03, 0.22, L)), k);
  }
  // the painter leaves the paper bare round the small figure: black on black nobody would see where he stands
#ifndef SOLID
  if (uClear.w > 0.0) {
    vec3 ray = vWorld - cameraPosition, to = uClear.xyz - cameraPosition;
    vec3 q = ray * (dot(to, uN) / dot(ray, uN)) - to;
    vec2 o = vec2(dot(q, uX), dot(q, uU));
    if (dot(o, o) < 9.5) { // (nothing of it reaches farther)
    // a dry brush went round him: hairs of the robe reach in from above and below, no fog
    float hair = gNoise(vec2(o.x * 6.5 + o.y * 1.3, o.y * 0.8)) * 0.65 + gNoise(vec2(o.x * 15.0 + o.y * 3.0, o.y * 1.7 + 5.0)) * 0.35;
    float d = length(vec2(o.x / 1.75, (o.y + 0.1) / 2.15)) + (hair - 0.5) * 0.62;
    float k = smoothstep(1.07, 0.95, d) * uClear.w * (kind > 3.5 && kind < 4.5 ? 0.35 : 1.0);
    // (never over the face and the dark round it, nor over the seal)
    vec3 f3 = uMask - cameraPosition;
    vec3 f = ray * (dot(f3, uN) / dot(ray, uN)) - f3;
    k *= smoothstep(0.95, 1.2, length(vec2(dot(f, uX) / 2.6, dot(f, uU) / 3.1))) * (1.0 - 0.8 * seal) * (1.0 - uRaise.w * (1.0 - uInk.x));
    col = mix(col, mix(vec3(0.99, 0.81, 0.58), vec3(1.06, 1.02, 0.93), uInk.x) * uTone.a * (0.74 + 0.26 * smoothstep(0.12, 0.5, sqrt(L))), k * 0.9);
    }
  }
#endif
  if (kind < 5.5 || kind > 6.5) col = mix(col, uMistCol, uInk.w * 0.16 * smoothstep(0.35, 1.0, vData.y));

  // ── behind the page: what is lower than the paper is hidden by it, beside it the cloud takes it ──
  if (uSunk > 0.5) {
    vec3 ray = vWorld - cameraPosition;
    float h = vWorld.y + (n - 0.5) * 1.4;
    vec2 g = cameraPosition.xz - ray.xz * (cameraPosition.y / min(-0.01, ray.y)) - vec2(0.0, -58.0);
    float over = ray.y < -0.01 ? smoothstep(22.0, 21.4, length(g) + (n - 0.5) * 0.5) : 0.0;
    a *= mix(smoothstep(-9.5, -3.5, h), smoothstep(-0.05, 0.35, h), over);
    col = mix(col, mix(uMistCol * 0.8, vec3(0.012), over), smoothstep(mix(-0.5, 1.6, over), mix(-7.0, 0.1, over), h) * 0.9);
  }
  // ── gone: it comes off in sheets ──
  // (the long scrolls are the first to go: no stumps of them are left standing)
  float away = kind > 1.5 && kind < 2.5 && vData.w < 1.0 && uDripT.z < 0.5 ? uDripT.w : uInk.y;
  if (away > 0.0 && kind != 8.0) {
    vec2 q = mat2(0.8, 0.6, -0.6, 0.8) * vec2(vWorld.x, dot(vWorld, vec3(0.0, 0.8, -0.6)));
    q.x += gNoise(q * 1.7) * 0.35; q.y += gNoise(q * 1.9 + 4.0) * 0.35;
    float own = gHash(floor(q / vec2(1.0, 1.25)) + 3.0) * 0.5 + clamp(1.0 - vData.y, 0.0, 1.0) * 0.36 + gNoise(vWorld.xz * 0.4) * 0.14;
    float g = away * 1.12 - own;
    col = mix(col, vec3(1.0, 0.97, 0.9) * uTone.a, smoothstep(-0.09, 0.0, g) * 0.6);
    a *= 1.0 - smoothstep(0.0, 0.012, g);
  }
  // what lies on the paper behind it (warnings, the hero's own fields) does not shine through the body; below the breast it does
#ifdef SOLID
  if (a < 0.5 || (kind < 0.5 && vData.w > 0.9 && vData.w < 1.6 && vAux.w + (n - 0.5) * 1.6 < -4.6)) discard;
#endif
  if (a < 0.012) discard;
  gl_FragColor = vec4(col, a);
}`,hn=new Map;function pn(t){const e=hn.get(t);if(e)return e;const a=document.createElement("canvas");a.width=a.height=1;const n=new Ds(a);n.colorSpace=Z0,n.anisotropy=ko?1:2,n.needsUpdate=!0,hn.set(t,n);const o=`./assets/summit/${t}${ko}-a.webp`,r=Is;r.itemStart(o);const s=u=>{const i=new Image;i.src=o,i.decode().then(()=>{n.dispose(),n.image=i,n.needsUpdate=!0,Ns(n),r.itemEnd(o)},()=>{u<3?window.setTimeout(()=>s(u+1),900*(u+1)*(u+1)):r.itemEnd(o)})};return s(0),n}const Zt=(t=0,e=0,a=0,n=0)=>({value:new ie(t,e,a,n)}),Te=()=>({value:new st});function ir(){return{...Bo,tNoise:{value:Q0()},tPaint:{value:pn("giant")},tLand:{value:pn("giant-b")},uBone:{value:Array.from({length:Vn},()=>new ge)},uArm:{value:Array.from({length:ce*2},()=>new ie)},uX:Te(),uU:Te(),uN:Te(),uClock:Zt(),uPoseOf:Zt(),uLag:{value:Array.from({length:4},()=>new ie)},uMany:Zt(),uBurst:Zt(-1),uDripT:Zt(-1),uCore:Te(),uClear:Zt(),uMask:Te(),uHero:Te(),uSmall:{value:Array.from({length:Pe},()=>new ie)},uSmallR:{value:Array.from({length:Pe},()=>new i0)},uFront:{value:new i0},uThread:Zt(),uTop:Zt(0,0,0,1),uPage:Zt(1,1,1,0),uCell:Zt(0,0,.1,.2),uTone:Zt(1,.975,.93,1),uInk:Zt(0,0,1,1),uMistCol:{value:new W(.8,.7,.56)},uShadeK:Zt(),uRaise:Zt(),uCrown:{value:[new ie(0,0,-1,1),new ie(0,0,-1,1)]},uSunk:{value:0}}}function dn(t,e=!1){return new O0({defines:e?{SOLID:""}:{},uniforms:{...t},vertexShader:rr,fragmentShader:cr,transparent:!0,depthWrite:e,colorWrite:!e,polygonOffset:e,polygonOffsetFactor:-4,polygonOffsetUnits:-4,side:ne,forceSinglePass:!0,toneMapped:!1})}const lr=.0174,mn=.0165,be=.0092,H0=.0142,G0=.0122,wo=[800,300],s0=[512,716],zo=(s0[1]-548)*be,vn=655*H0,jn=[{part:"flat",tip:[828,432],wrist:[838,78],side:-1},{part:"claw",tip:[1318,466],wrist:[1240,82],side:1},{part:"point",tip:[1405,846],wrist:[936,580],side:1}],ur=(t,e)=>{const a=jn[t];return[(a.wrist[0]-a.tip[0])*G0*a.side*e,(a.tip[1]-a.wrist[1])*G0]},Oe=.01515,F0=[1712,388],he=[(2025-F0[0])*Oe,(F0[1]-215)*Oe],fr=[[428,712],[424,640],[430,560],[424,480],[396,400],[362,310],[326,220],[292,130],[268,50]],Pt=(t,e,a)=>{const n=Math.min(1,Math.max(0,(a-t)/(e-t)));return n*n*(3-2*n)},Ar=Za.map((t,e)=>{const a=Uint8Array.from(atob(t),r=>r.charCodeAt(0)),[n,o]=(e?ve:[He,He]).map(r=>Math.ceil(r/un));return(r,s,u,i)=>{const c=(l,f,h)=>Math.min(h-1,Math.max(0,Math.floor(l/un)+f));for(let l=c(s,-1,o);l<=c(i,1,o);l++)for(let f=c(r,-1,n);f<=c(u,1,n);f++){const h=l*n+f;if(a[h>>3]&1<<(h&7))return!0}return!1}});function hr(){const t=[],e=[],a=[],n=[],o=[],r=[],s=Kt(90871),u=Ot?.6:1,i=(w,b,v,x,g,P,O,R=!0,F=!1)=>{const[$,ct]=R?[Math.max(1,Math.round(w*u)),Math.max(1,Math.round(b*u))]:[w,b],it=t.length/3;for(let q=0;q<=ct;q++)for(let ut=0;ut<=$;ut++){const[ft,St]=[ut/$,q/ct],B=O(ft,St),[L,G]=B.t??[ft,St];if(t.push(...B.p),P){const tt=P[0]-3+Math.min(1,Math.max(0,L))*(P[2]+6),At=P[1]-3+Math.min(1,Math.max(0,G))*(P[3]+6);F?e.push(2+tt/ve[0],1-At/ve[1]):e.push(tt/He,1-At/He)}else e.push(L,1-G);a.push(x,v,B.loose??0,g);const U=B.more??[];n.push(U[0]??0,U[1]??0,U[2]??0,U[3]??0)}const nt=$+1;for(let q=0;q<ct;q++)for(let ut=0;ut<$;ut++){const ft=it+q*nt+ut;if(P&&v!==B0){const[St,B]=[0,1].map(U=>[ft,ft+1,ft+nt,ft+nt+1].map(tt=>e[tt*2+U])),L=St[0]>1.5?1:0,G=L?ve:[He,He];if(!Ar[L]((Math.min(...St)-L*2)*G[0],(1-Math.max(...B))*G[1],(Math.max(...St)-L*2)*G[0],(1-Math.min(...B))*G[1]))continue}o.push(ft,ft+nt,ft+1,ft+1,ft+nt,ft+nt+1),(v===Ae&&x<ze||v===N0&&g<1)&&r.push(ft,ft+nt,ft+1,ft+1,ft+nt,ft+nt+1)}},c=w=>D0[w],l=(w,b,v)=>{const x=D0[w];return[x[4]+b*x[6],x[5]+v*x[7]]};i(1,1,B0,Yn,.8,c("blot"),(w,b)=>({p:[w-.5,0,b-.5]}),!1),i(1,1,B0,Zn,.4,c("stroke"),(w,b)=>({p:[w,0,b-.5]}),!1);for(const[w,b,v]of[[Un,.1,1],[Wn,.3,-1]])i(1,1,B0,w,b,c("flat"),(x,g)=>({p:[(x-.5)*v,0,g-.5]}),!1);const f=Ot?4:6;for(let w=f-1;w>=0;w--)for(const b of[-1,1]){const v=w/(f-1),x=[b*(3.4+v*1.5),1.9-v*1.7],g=1.18-v*.98+(b>0?.05:0),P=13.8-v*2.6+(b>0?-.7:.4),O=-(.115+.03*v),R=[x[0],x[1],b>0?g:Math.PI-g,b>0?O:-O];i(2,22,N0,Bt,v*.9+(b>0?.05:0),c(`scroll${(w+(b>0?1:0))%3}`),(F,$)=>({p:[(F-.5)*1.85*(b>0?1:-1),$*P,P],more:R}))}const h=Ot?18:40,A=(w,b,v)=>{for(let x=w;x<b;x++){const g=x*.618034%1*.9,O=[s()*6.283,8.5+s()*9.5,-4.5+s()*8.5,v?.8+s()*.5:.95+s()*.75];i(2,2,ja,Bt,g,c(`sheet${x%6}`),(R,F)=>({p:[R-.5,.5-F,0],more:O}),!1)}};A(0,Math.round(h*.7),!1);const d=(w,b,v,x)=>{for(let g=0;g<w;g++){const P=((g+.5)/w-.5)*v,O=6.5+s()*3.5,[R,F]=[b+(s()-.5)*1.6,.5];i(2,6,Ca,Bt,(x?.45:.02)+.33*s(),c("blot"),($,ct)=>({p:[P+($-.5)*O*1.6,R+(.5-ct)*O*.62,F]}),!1)}};d(4,-4.6,15,!0);for(const[w,b,v,x,g,P]of[[-5.6,-2.6,7.2,.62,1,-.12],[-3.4,-4.2,5.4,.5,0,-.05],[-1.5,-4.7,4.8,.55,1,.03],[1.3,-4.6,5.2,.5,1,-.04],[3.1,-4.3,5.6,.62,0,.06],[5.5,-2.7,7.4,.62,1,.12]]){const O=c(g?"stroke":"scroll1"),R=[w,b,-Math.PI/2+P,w>0?.03:-.03];g?i(1,10,N0,Bt,1.1+s()*.8,O,(F,$)=>({p:[(F-.5)*x*(1-$*.35),$*v,v],t:[$,F],more:R})):i(1,10,N0,Bt,1.1+s()*.8,O,(F,$)=>({p:[(F-.5)*x*(1-$*.3),$*v,v],t:[.12+F*.36,.35+$*.65],more:R}))}const k=w=>{const b=new Se(fr.map(([$,ct])=>new st($,ct,0))),v=b.getLength(),x=new st,g=new st,[P,O,R,F]=D0.sleeve.slice(4);for(const $ of[0,1])i(14,24,Va,$,w+.3+$*.4,c("sleeve"),(ct,it)=>{const nt=-175+(1-it)*(v+175),q=-258+ct*663;b.getPointAt(Math.max(0,nt)/v,x),b.getTangentAt(Math.max(0,Math.min(.999,nt/v)),g);const ut=x.x+Math.min(0,nt)*g.x-g.y*q,ft=x.y+Math.min(0,nt)*g.y+g.x*q,St=Math.min(1,Pt(120,400,q)*Pt(420,40,nt)+Pt(-130,-258,q)*.9*Pt(560,200,nt)+Pt(60,-175,nt)*.45)*.95+.04;return{p:[q*H0,nt*H0,0],t:[(ut-P)/R,(ft-O)/F],loose:St,more:[v*H0/(ce-1)]}})};k(0);const y=w=>{const b=Wa[w];return{r:[b[0],b[1],b[2],b[3]],x:v=>b[4]+v*b[6],y:v=>b[5]+v*b[7]}};for(const[w,b]of[[Xo,-1],[Oo,1]]){const v=y("raised");i(12,13,Ae,w,.35+b*.1,v.r,(x,g)=>{const[P,O]=[v.x(x),v.y(g)],R=Math.min(1,Pt(400,830,O)*Pt(1660,1950,P)+Pt(2110,2380,P)*Pt(250,420,O)*.5)*1.1+.02,F=(F0[1]-O)*Oe;return{p:[(P-F0[0])*Oe*b,F<-2?-2+(F+2)*.62:F,.5+.6*Pt(0,1,x)],loose:R}},!0,!0)}i(22,18,Ae,Bt,1,c("trunk"),(w,b)=>{const[v,x]=l("trunk",w,b),g=(v-wo[0])*lr,P=Math.abs(v-800)/480,O=Pt(560,860,x)*.95+Pt(.72,1,P)*Pt(420,240,x)*.22+Pt(420,640,x)*Pt(.45,.8,P)*.4+.015;return{p:[g,(wo[1]-x)*mn,1.5*(1-P*P)-.6],loose:O,more:[0,0,0,fn]}});{const w=y("trunkWhite");i(18,10,Ae,Bt,1.5,w.r,(b,v)=>{const[x,g]=[w.x(b),w.y(v)],P=Math.abs(x-1343)/590;return{p:[(x-1343)*Oe,(wo[1]-537)*mn+(657-g)*Oe,1.5*(1-P*P)-.6],loose:Pt(560,830,g)*.8+Pt(.72,1,P)*.2+.015,more:[0,0,0,An]}},!0,!0)}i(1,1,er,Bt,0,c("blot"),(w,b)=>({p:[(w-.5)*9,-3.6+(.5-b)*9,1]}),!1);{const[w,b]=[4.5,4.9];i(6,12,Qa,Bt,0,null,(v,x)=>({p:[(v-.5)*w*(1-.06*x),-1.7-x*b,1.5-(v-.5)**2*2.4],loose:.05+x*.35,more:[x*b,b]}))}for(const[w,b,v,x,g]of[[-3.2,-1.2,-2.6,-2.2,.16],[-2.5,-2,-.9,-2.4,.1],[3.2,-1.2,2.6,-2.2,.16],[2.5,-2,.9,-2.4,.1]])i(1,30,Ka,Bt,s(),null,(P,O)=>({p:[(P-.5)*g*2,O,0],t:[P*2-1,O],more:[w,b,v,x]}));k(1);const M=(w,b)=>1.7*Math.max(0,1-((w-512)/500)**2)*Pt(990,560,b)*Pt(-60,330,b)-.2,I=(w,b,v,x,g,P,O,R=($,ct)=>[$,ct],F=fn)=>i(b,v,Ae,x,g,c(w),($,ct)=>{const[it,nt]=l(w,$,ct),[q,ut]=R(it,nt);return{p:[(q-s0[0])*be,(s0[1]-ut)*be,P(it,nt)],loose:O(it,nt),more:[0,0,0,F]}}),D=(w,b)=>Pt(600,1e3,w+(300-b)*.4)*1.25;I("mane",9,6,me,.21,()=>-1.4,D,(w,b)=>[w+34,b-26+(w-600)*-.1]),I("mane",9,6,me,.47,()=>-1,D,(w,b)=>[1024-(w-40)*.94,b+30+(w-600)*.12]),I("mane",9,6,me,.83,()=>-.7,D,(w,b)=>[w-60+(300-b)*.35,b-10-(w-600)*.42]),i(3,3,Ae,me,.5,c("wash"),(w,b)=>({p:[(275+w*470-s0[0])*be,(s0[1]-(350+b*450))*be,-.8],t:[.08+w*.84,.08+b*.84],more:[0,0,0,sr]})),I("face",6,8,$n,.5,(w,b)=>.95*Math.sqrt(Math.max(0,1-((w-512)/150)**2-((b-530)/215)**2))-.5,()=>0,void 0,nr),I("hood",20,20,me,.6,M,(w,b)=>{const v=Math.hypot((w-512)/470,(b-560)/500);return Pt(.72,1.12,v)*.42+D(w,b)*Pt(400,200,b)*.75+.02});{const w=y("hoodWhite"),b=.0138;i(14,13,Ae,me,.6,w.r,(v,x)=>{const[g,P]=[w.x(v),w.y(x)],[O,R]=[(g-1344)*b/be+512,(P-367)*b/be+548];return{p:[(g-1344)*b,zo+(367-P)*b,M(O,R)],loose:.02+Pt(.8,1.1,Math.hypot((g-1344)/270,(P-350)/260))*.25,more:[0,0,0,An]}},!0,!0)}d(4,-7.6,11,!1);for(const w of[0,1])for(let b=0;b<6;b++)i(1,1,or,Bt,0,y(`crown${b}`).r,(v,x)=>({p:[(v-.448)*(w?1:-1),(.8-x)*1.217,0],more:[w,b]}),!1,!0);jn.forEach((w,b)=>{for(const v of[-1,1]){const x=w.side*v,g=D0[w.part],P=Math.hypot(w.wrist[0]-w.tip[0],w.wrist[1]-w.tip[1]);i(8,8,Ae,v<0?ze:Xe,.1,c(w.part),(O,R)=>{const[F,$]=[g[4]+O*g[6],g[5]+R*g[7]],ct=((F-w.tip[0])*(w.wrist[0]-w.tip[0])+($-w.tip[1])*(w.wrist[1]-w.tip[1]))/(P*P);return{p:[(F-w.tip[0])*G0*x,(w.tip[1]-$)*G0,.8*Math.sin(Math.min(1,Math.max(0,ct))*3.1)],more:[b,Pt(.86,1.1,ct)]}})}});const m=Ot?26:56;for(let w=0;w<m;w++){const b=[(s()-.5)*15,3.6-s()*9,w/m,.9+s()*.9];i(2,2,Ja,Bt,s(),c(`sheet${w%6}`),(v,x)=>({p:[v-.5,.5-x,0],more:b}),!1)}for(let w=0;w<22;w++){const b=[(w&1?1:-1)*(2.7+s()*4.2),1.6-s()*4.8,s()*2.3,1.6+s()*2.8];i(1,4,tr,Bt,s(),c("stroke"),(v,x)=>({p:[(v-.5)*.4,-x,0],t:[1-x,v],more:b}),!1)}A(Math.round(h*.7),h,!0);const z=new ae;z.setAttribute("position",new yt(t,3)),z.setAttribute("uv",new yt(e,2)),z.setAttribute("aMeta",new yt(a,4)),z.setAttribute("aMore",new yt(n,4)),z.setIndex(o),z.boundingSphere=new Bs(new st(0,0,-58),80);const S=new ae;for(const w of["position","uv","aMeta","aMore"])S.setAttribute(w,z.getAttribute(w));return S.setIndex(r),S.boundingSphere=z.boundingSphere,{all:z,solid:S}}const ke=0,_0=1,T0=2,wn=6.7,xo=1.5,xn=5.4,t0=.18,pr=3,dr=1.4,gn=1.7,e0=3.7,o0=1.12,yn=13,mr=6,vr=_s?.24:.29,L0=17,fe=20.2,n0=.3,go=23.5,mt=(t,e,a)=>Math.min(a,Math.max(e,t)),C=(t,e,a)=>{const n=mt((a-t)/(e-t),0,1);return n*n*(3-2*n)},ee=(t,e,a)=>t+(e-t)*a;class _t{constructor(e=0,a=40,n=9){this.x=e,this.k=a,this.d=n}v=0;step(e,a){for(let n=Math.min(a,.1);n>0;n-=1/90){const o=Math.min(n,.011111111111111112);this.v+=((e-this.x)*this.k-this.v*this.d)*o,this.x+=this.v*o}return this.x}set(e){this.x=e,this.v=0}}const Mn=t=>({side:t,at:new st,from:new st,to:new st,end:new st,mode:"rest",t:0,long:1,cue:null,next:[],pose:ke,flip:1,roll:new _t(0,60,9),squash:new _t(1,420,17),wrist:new st,was:new st,vel:new st,lagX:new _t(0,30,5),lagY:new _t(0,30,5),shoulder:new st,lifted:new _t(0,50,11),raise:0,angle:new _t(-1,90,13),palm:new st,aim:new st,near:0,crown:-1,force:1});function wr(t){const{b:e,game:a}=t,n=ir(),o=e.track(dn(n)),{all:r,solid:s}=hr(),u=new Vt(e.track(r),o),i=new Vt(e.track(s),e.track(dn(n,!0)));i.frustumCulled=!1,i.renderOrder=-1.4,i.name="giant-near",u.add(i),u.frustumCulled=!1,u.renderOrder=-1.5,u.name="giant",e.group.add(u);const c=n.uX.value,l=n.uU.value,f=n.uN.value,h=new ge,A=new ge,d=new j0(0,0,0,"YXZ"),[k,y,M,I]=[new st,new st,new st,new st],D=new st(1,1,1),m=new A0,z=n.uBone.value,S=[Mn(-1),Mn(1)],w=[ze,Xe],b=[Un,Wn],v=[Xo,Oo],x=new st(0,0,-50);let g=rt.phase===5?"gone":"none",P=0,O=0,R=0;const F=new _t(0,9,6),$=new _t(-66,16,8),ct=new _t(6,14,7.5),it=new _t(0,14,6),nt=new _t(0,70,9),q=new _t(0,10,5.5),ut=new _t(0,12,5.5),ft=new _t(.05,14,5.8),St=new _t(0,9,5),B=[new _t(0,22,4.4),new _t(0,22,4.4),new _t(0,26,4.2),new _t(0,26,4.2)],L=new _t(0,5,4.4),G=new _t(0,2.6,3.2);let U=1,tt=0,At=0,vt=0,H=0,E=-1,T=0,_=0,K=0,et=0,ot=-1,lt=-1,ht=0,xt=0,Mt="",Ft=!0;const[Qt,Ie,Ct]=[new st,new st,new st],Ne=[0,0],d0=[0,0],$t={from:new st,to:new st,wide:1,ink:0},Ut=(p,X)=>1-Math.exp(-p*X),Ve=(p,X,j,J,Y,Q,at)=>(d.set(J,j,Y),A.compose(k.set(0,0,0),m.setFromEuler(d),D.set(Q,at,1)),z[p].copy(h).multiply(A).setPosition(X)),$o=(p,X)=>{const j=rt.worn>0;let J=mt(x.x+p.side*(j?10.8:9.9),-L0,L0),Y=x.z-(j?5.6:4.4);const Q=Math.hypot(J-V.x,Y-V.z);Q>fe&&(J=V.x+(J-V.x)*fe/Q,Y=V.z+(Y-V.z)*fe/Q);let at=0;return Math.abs(J-x.x)<5.4&&Y>x.z-6.5&&(J=x.x+p.side*8.2,Y=x.z-6.6,at=1.3),X.set(J,0,Y),at},Uo=(p,X)=>{const j=Math.hypot(X.x-V.x,X.z-V.z);if(j>fe&&X.set(V.x+(X.x-V.x)*fe/j,0,V.z+(X.z-V.z)*fe/j),X.z=Math.min(X.z,x.z+1.2),X.z<x.z-5.4)return;const J=4.7,Y=X.x-x.x;if(Math.abs(Y)>=J)return;const Q=Math.abs(Y)>1.5?Math.sign(Y):p.side,at=x.x+Q*J;Math.abs(at)<=L0&&Math.hypot(at-V.x,X.z-V.z)<fe+.5?X.x=at:X.z=Math.max(V.z-fe,x.z-5.4)},Wo=(p,X)=>{X.z<x.z-5.8||Math.abs(X.x-x.x)>9||((X.x-x.x)*p.side<5.2&&(X.x=x.x+p.side*5.2),(Math.abs(X.x)>L0||Math.hypot(X.x-V.x,X.z-V.z)>fe+.5)&&(X.z=Math.max(V.z-fe,x.z-5.8)))},es=(p,X,j)=>{p.cue=X,p.mode="act",p.t=0,p.long=Math.max(t0+.02,j),p.from.copy(p.at),p.pose=X.act==="press"||X.act==="sweep"?ke:X.act==="write"?T0:_0;const J=X.x-x.x;p.flip=p.pose===T0&&Math.abs(J)<9?-1:1},m0=(p,X)=>{p.mode="step",p.t=0,p.long=X,p.from.copy(p.at),p.cue=null},os=(p,X)=>{p.crown=0,p.force=X,nt.v-=5.2*X,_=Math.max(_,X),p.squash.v-=5*X,p.lagY.v+=9*X,ft.v+=.9*X,St.v-=p.side*.5*X,Ts({x:p.at.x,z:p.at.z,size:1.6+2*X,kind:"splash"})},ns=p=>{for(;rt.hands.length;){const X=rt.hands.shift(),j=Y=>Y.mode!=="act"&&Y.mode!=="run"&&!Y.next.length;let J=X.side?S[X.side<0?0:1]:null;if(J&&X.act==="write"&&(X.x-x.x)*J.side<-1.5&&j(S[J.side<0?1:0])&&(J=S[J.side<0?1:0]),!J){const Y=X.x===x.x?S[Math.floor(R*7)&1]:X.x<F.x?S[0]:S[1],Q=Y===S[0]?S[1]:S[0];J=j(Y)||!j(Q)?Y:Q}J.next.length<3&&J.next.push({cue:X,due:p+X.warn})}for(const X of S){const j=X.next[0];if(!j||X.mode==="act"||X.mode==="run")continue;X.next.shift();const J=j.due-p;J>.05&&!j.cue.off&&es(X,j.cue,J)}},Yo=p=>{const X=a.camera;M.copy(p.shoulder).addScaledVector(l,.5).sub(k.setFromMatrixPosition(X.matrixWorld));const j=.64*Math.tan(X.fov*Math.PI/360)*-M.dot(f)-M.dot(l);return Math.asin(mt(j/(o0*Math.hypot(he[0],he[1])),-.9,.95))-Math.atan2(he[1],he[0])},ss=(p,X)=>{const j=Math.abs(p.at.x-Ct.x);if(j>6.4)return X;k.setFromMatrixPosition(a.camera.matrixWorld),M.set(p.at.x,X,p.at.z).sub(k);const J=M.dot(f);M.multiplyScalar(y.copy(Ct).sub(k).dot(f)/J);const Y=M.dot(l)-y.dot(l)+5.4+C(4,6.4,j)*5;return Y>0?Math.max(.15,X-Y/l.y):X},to=(p,X,j)=>{p.t+=X,p.mode==="act"&&p.cue?.off&&m0(p,.7);const J=mt(p.t/p.long,0,1);let Y=0;switch(p.mode){case"rest":{const Q=$o(p,y);p.lifted.step(Q,X);const at=Math.hypot(y.x-p.at.x,y.z-p.at.z);if(Q>0||p.lifted.x>.2)p.at.x+=(y.x-p.at.x)*Ut(3.5,X),p.at.z+=(y.z-p.at.z)*Ut(3.5,X),p.pose=_0,Y=p.lifted.x+Math.sin(R*1.3+p.side)*.2;else if(at>2.3||p.pose===_0&&p.t>.8||p.pose===T0)p.pose=ke,m0(p,mt(.38+at*.05,.4,.8));else if(p.side>0&&!(rt.worn>0)){const bt=R*2.1,kt=C(.1,.4,R*.23%1)*C(1,.8,R*.23%1);p.at.x+=Math.cos(bt)*1.1*kt*X,p.at.z+=Math.sin(bt*1.7)*.8*kt*X,Y=(1-kt)*.22}break}case"step":{$o(p,p.to);const Q=C(0,1,J);p.at.lerpVectors(p.from,p.to,Q),Y=ee(p.from.y,0,Q)+Math.sin(Math.PI*Math.pow(J,.8))*(.9+p.long*1.2),J>=1&&(p.mode="rest",p.t=0,Y=0,p.squash.v-=1.6);break}case"act":{const Q=p.cue,at=p.long-t0,bt=Math.min(p.t,at)/at;if(p.t<=at&&(p.to.set(Q.x,0,Q.z),Q.act==="write"&&Wo(p,p.to),Uo(p,p.to)),p.aim.copy(p.to),p.near=bt*bt,Q.act!=="write"&&(at>.28||Q.act==="raise")){const kt=mt(p.t/Math.min(.62,at*.5),0,1);if(p.raise=C(.3,.72,kt),p.angle.step(ee(-1.05,Math.min(Yo(p),mt(.2+(p.to.x-F.x)*p.side*.012,.08,.34)),C(.1,.8,kt))+.05*bt+Math.sin(j*43)*.004*p.near,X),M.copy(p.palm).addScaledVector(l,-1.6),p.at.lerpVectors(p.from,M,1-Math.pow(1-kt,2.2)),Q.act==="raise"){Y=p.at.y,p.t>=p.long&&m0(p,.7);break}if(p.t>at){const Ht=mt((p.t-at)/t0,0,1);p.raise=1-C(.02,.3,Ht),p.at.lerpVectors(M,p.to,Ht*Ht)}Y=p.at.y}else{const kt=1.6+Math.min(2,at),Ht=C(0,.62,bt);p.at.x=ee(p.from.x,p.to.x,Ht),p.at.z=ee(p.from.z,p.to.z-1.6*C(.3,.9,bt),Ht);const wt=1-Math.pow(1-mt(bt/.6,0,1),3);if(Y=ee(p.from.y,kt,wt)+.5*C(.55,1,bt),p.t>at){const Jt=mt((p.t-at)/t0,0,1);p.at.z=ee(p.to.z-1.6,p.to.z,Jt),p.at.x=p.to.x,Y=(kt+.5)*(1-Jt*Jt)}}p.t>=p.long&&(p.at.copy(p.to),Y=0,p.end.set(Q.x2??Q.x,0,Q.z2??Q.z),os(p,Q.act==="slam"?1:Q.act==="press"?.8:Q.act==="sweep"?.5:.3),p.from.copy(p.at),p.mode=Q.run&&Q.run>0&&(Q.act==="write"||Q.act==="sweep")?"run":"hold",p.t=0,p.long=p.mode==="run"?Q.run:.5,p.mode==="run"&&($t.from.copy(p.at),$t.wide=Q.act==="sweep"?5.4:1.3));break}case"run":{const Q=p.cue;k.lerpVectors(p.from,p.end,Q.act==="sweep"?C(0,1,J)*.7+J*.3:J),Q.act==="write"&&Wo(p,k),Uo(p,k),p.at.x+=(k.x-p.at.x)*Ut(26,X),p.at.z+=(k.z-p.at.z)*Ut(26,X),Y=Q.act==="sweep"?.35*Math.sin(Math.PI*J):.06+.1*Math.sin(p.t*19),_=Math.max(_,.25),$t.to.copy(p.at),$t.ink=.86,J>=1&&(p.mode="hold",p.t=0,p.long=.3);break}case"hold":J>=1&&m0(p,.75);break}p.at.y=p.raise>.02?Y:ss(p,Y)},as=()=>{let p=0;const X=(j,J,Y,Q,at,bt)=>{p>=Pe||Math.hypot(j-x.x,J-x.z+3)>17||(n.uSmall.value[p].set(j,J,Y,Q),n.uSmallR.value[p++].set(at,mt(bt,0,1)))};for(const j of Ls)j.mesh.renderOrder>0&&X(j.x,j.z,0,0,j.radius,j.dead?0:Math.min((j.total-j.left)/.2,1));for(const j of Es){if(!j.active||j.mesh.renderOrder<0)continue;const{uFriend:J,uMode:Y,uSize:Q}=j.mat.uniforms;if(J.value>0)continue;const[at,bt]=[Q.value.x,Q.value.y],kt=j.mesh.position,Ht=j.mesh.rotation.y,wt=Math.min(j.age/.2,j.fadeAt>=0?0:(j.duration-j.age)/.16);Y.value>1.5?X(kt.x,kt.z,Math.sin(Ht)*Math.max(0,bt-at),Math.cos(Ht)*Math.max(0,bt-at),at,wt):Y.value>.5?X(kt.x+Math.sin(Ht)*at*.55,kt.z+Math.cos(Ht)*at*.55,Math.sin(Ht)*at*.2,Math.cos(Ht)*at*.2,at*.6,wt):X(kt.x,kt.z,0,0,at,wt)}for(;p<Pe;p++)n.uSmallR.value[p].set(0,0)},je=new Hs,Wt=Array.from({length:25},()=>new st),rs=(p,X)=>{const[j,J,Y,Q]=[je.v0,je.v1,je.v2,je.v3];Q.copy(X.shoulder),j.copy(X.wrist).addScaledVector(l,-.35);const at=j.distanceTo(Q),bt=mt((vn-at)*.25,0,1.1)+.5;J.copy(j).addScaledVector(l,at*.36).addScaledVector(c,X.side*bt*.95),Y.copy(Q).addScaledVector(c,X.side*(bt*.95+at*.16)).addScaledVector(l,-at*.12+bt*.12);let kt=0;for(let Rt=0;Rt<Wt.length;Rt++)je.getPoint(Rt/(Wt.length-1),Wt[Rt]),Rt&&(kt+=Wt[Rt].distanceTo(Wt[Rt-1]));const Ht=Math.max(kt,vn*.55)/(ce-1);let[wt,Jt]=[0,0];for(let Rt=0;Rt<ce;Rt++){const w0=Rt*Ht;for(;wt<Wt.length-2&&Jt+Wt[wt+1].distanceTo(Wt[wt])<w0;)Jt+=Wt[wt+1].distanceTo(Wt[wt++]);const oo=Wt[wt+1].distanceTo(Wt[wt]),no=Math.min(1+Rt*.02,(w0-Jt)/Math.max(1e-4,oo));M.lerpVectors(Wt[wt],Wt[wt+1],no),n.uArm.value[p*ce+Rt].set(M.x,M.y,M.z,1)}},v0=(p,X,j,J)=>{M.copy(p.shoulder).addScaledVector(c,p.side*J).addScaledVector(l,-8.6),p.at.lerp(M,Ut(j,X))},eo=[!1,!1],cs=()=>{g="come",P=0,ot=lt=-1,At=tt=T=vt=H=0,E=-1,Mt="",n.uInk.value.y=0;for(const p of S)p.mode="rest",p.next.length=0,p.cue=null,p.pose=_0,p.at.set(x.x+p.side*7,-9,V.z-go),p.t=0,p.raise=0,p.crown=-1,eo[p.side<0?0:1]=!1};e.updaters.push((p,X,j)=>{const J=a.player?.actor?.root?.position;x.copy(J??j).setY(0);const{phase:Y}=rt;if(Y!==O&&(Y>=1&&Y<=3&&g!=="here"&&g!=="come"&&cs(),Y===0&&(g==="here"||g==="come"||g==="die")&&(g="sink",P=0),Y===4&&(g==="here"||g==="come")&&(g="die",P=0),Y===5&&(g="gone"),Y===0&&g==="gone"&&(g="none"),O=Y),g==="gone"||g==="none"&&x.z>-14){u.visible=!1;return}u.visible=!0;const Q=g==="come"&&(rt.hurry||Y>1);P+=p*(Q?pr:1);const at=g==="die"?P/xn:0,bt=g==="die"?1-C(0,.18,at):1,kt=rt.worn>0&&g==="here"?1:0;R+=p*bt*(kt?.55:1);const Ht=a.camera,wt=Ht.matrixWorld.elements;c.set(wt[0],wt[1],wt[2]),l.set(wt[4],wt[5],wt[6]),f.set(wt[8],wt[9],wt[10]),h.makeBasis(c,l,f),Ft&&(F.set(x.x*.85),$.set(x.z-yn)),g==="none"?(F.set(V.x+x.x*.3),$.set(V.z-27)):(F.step(x.x*.85,p),$.step(x.z-yn,p),$.x=mt($.x,x.z-16,x.z-10));const Jt=$.x+mr,Rt=(1-2*vr)*Math.tan(Ht.fov*Math.PI/360),[w0,oo]=[l.y*Rt-f.y,l.z*Rt-f.z],no=wt[13],is=wt[14],Zo=mt(no+w0*(Jt-is)/oo,4.2,9);Ft&&ct.set(Zo),ct.step(Zo,p);const re=S.find(N=>N.mode==="act"||N.mode==="run");it.step(re?mt((re.at.x-F.x)*.13,-1.7,1.7):0,p),nt.step(re&&re.mode==="act"&&re.t<re.long-t0?.55:0,p),q.step(kt,p);const x0=Math.sin(R*(kt?1.9:.95))*bt;k.set(wt[12],wt[13],wt[14]),y.set(F.x,ct.x,Jt).sub(k),M.set(rt.core.x,2,rt.core.z).sub(k),M.multiplyScalar(y.dot(f)/M.dot(f)).sub(y);const[g0,ls]=[M.dot(c),M.dot(l)];Math.abs(g0)>(g0*U>0?1.6:0)&&(U=g0>0?-1:1);const us=g==="here"&&rt.core.up?C(5,3.4,Math.abs(ls)):0;G.step(us*U*mt(5.2-Math.abs(g0),0,5),p);const It=I.set(F.x+it.x+G.x*.7+Math.sin(R*.31)*.25,ct.x,Jt);It.addScaledVector(l,-n0+nt.x-q.x*1.15+x0*.1+Math.sin(R*.43)*.08);let Ke=-it.x*.035-G.x*.03+Math.sin(R*.37)*.014,[so,y0]=[1,0],Vo=1;const ao=M.set(F.x,-7.5,V.z-go);if(g==="come"){const N=C(.85,2,P),zt=C(1.75,3.25,P),Yt=C(5.15,5.95,P);so=Math.max(zt,Yt);const co=ee(-7.5+9.2*N,It.y+.9*(1-Yt),zt);It.z=ee(ao.z,It.z-3.4*(1-Yt),zt),It.y=co+.25*Math.sin(P*2.6)*N*(1-Yt),Ke+=Math.sin(P*2.1)*.035*N*(1-Yt),nt.v-=p*9*C(5.2,5.5,P)*C(5.8,5.5,P),P>=wn&&(g="here")}else if(g==="sink")y0=C(0,xo,P),It.lerp(ao,y0),It.y-=3*y0,P>=xo&&(g="none",P=0);else if(g==="die"){const N=C(0,.85,P)*C(2.1,1.45,P),zt=C(1.5,2.3,P),Yt=C(1.9,4.9,P);It.lerp(ao,Yt),It.y+=1.7*N-1.1*zt-5*Yt*Yt,It.z-=1.5*N,Vo=1-.16*C(2,4.4,P),Ke+=.05*zt+.06*Yt,P>=xn&&(g="gone")}g==="none"&&It.set(V.x+x.x*.3,-6,V.z-go-1);const fs=g==="come"?3.6-It.y:g==="die"?C(.5,2.1,P):g==="none"?9.6:0;n.uSunk.value=g==="here"||g==="come"&&P>5.95?0:1;const M0=g==="here"?1:0;(Ft||g==="none")&&Qt.copy(It),p>0&&(M.copy(It).sub(Qt).divideScalar(p).clampLength(0,30),B[0].step(mt(-M.dot(c)*.16,-1.6,1.6),p),B[1].step(mt(-M.dot(l)*.14,-1.4,1.4),p)),Qt.copy(It),Ve(Bt,It,ut.x*.16,.02+q.x*.1,Ke,1,Vo);const As=re?ee(x.x,re.at.x,.55):x.x;ut.step(mt((As-It.x)/9*1.1+Math.sin(R*.29)*.1,-.52,.52)*bt,p);let b0=.03+mt((x.z-Jt-6)*.03,-.05,.12)+(re?.08:0)+q.x*.5+x0*.012;g==="come"&&(b0=ee(.32,.02,C(1.4,3.1,P))+.16*C(5.1,5.5,P)*C(6.5,5.8,P)),g==="die"&&(b0=-.34*C(0,.7,P)*C(1.75,1.45,P)+1*C(1.5,2.1,P)),E>=0&&(b0+=.62*C(0,1.1,E)*C(e0,2.4,E)-.16*C(3.1,e0,E)*C(e0+2.5,e0+.6,E)),ft.step(b0,p),St.step(Math.sin(R*.23+1)*.05-ut.x*.14+(re?re.side*.03:0)+q.x*.12,p),Ct.set(0,n0-zo,.5).applyMatrix4(z[Bt]).addScaledVector(c,G.x*.3).addScaledVector(l,-q.x*.7-(g==="die"?1.5*C(1.55,2.3,P):0)),(Ft||g==="none")&&Ie.copy(Ct),p>0&&(M.copy(Ct).sub(Ie).divideScalar(p).clampLength(0,30),B[2].step(mt(-M.dot(c)*.2-ut.v*.8,-1.8,1.8),p),B[3].step(mt(-M.dot(l)*.18+ft.v*.6,-1.6,1.6),p)),Ie.copy(Ct),Ve(me,Ct,ut.x,ft.x,St.x+Ke,1,1),Ve($n,Ct.addScaledVector(c,ut.x*.45).addScaledVector(l,-ft.x*.5-(g==="die"?.5*C(1.6,2.2,P):0)),ut.x*1.15,ft.x*1.1,St.x*1.1+Ke,1,1),M0||g==="come"&&P>1.8?ns(X):g!=="come"&&(rt.hands.length=0),S.some(N=>N.mode==="run")||($t.ink=Math.max(0,$t.ink-p*(.25+$t.ink*.6))),S.forEach((N,zt)=>{if((g!=="here"||N.mode!=="act")&&(N.raise*=Math.exp(-13*p)),N.raise<.01&&(N.raise=0),g==="come")N.mode==="act"||N.mode==="run"||N.mode==="hold"?(eo[zt]=!0,N.long=N.mode==="hold"?9:N.long,to(N,p,X)):eo[zt]?to(N,p,X):(v0(N,p,14,2.2),N.pose=ke,P>(zt?3.75:2.95)&&!N.next.length&&!rt.hurry&&N.next.push({cue:{act:"slam",side:N.side,x:x.x+N.side*10,z:x.z-8,warn:.65},due:X+.65})),P>wn-.1&&N.mode==="hold"&&(N.mode="rest",N.t=N.side<0?2:0);else if(g==="die"){N.next.length=0,N.cue=null;const Qo=C(.05,.75,P),gs=C(1.35,2,P);N.raise=C(.25,.6,Qo)*(1-C(1.85,2.2,P)),N.angle.step(ee(-1,Math.min(Yo(N),.3),Qo)-1.5*gs+Math.sin(R*3+zt)*.02,p),N.pose=ke,P<1.9?N.at.lerp(M.copy(N.palm).addScaledVector(l,-1.6),Ut(7,p)):v0(N,p,7,1.8)}else g==="sink"?(N.next.length=0,N.cue=null,N.pose=N.at.y>.5?N.pose:ke,v0(N,p,3.5,2.4)):g==="here"?to(N,p,X):v0(N,p,30,2);Ft&&N.was.copy(N.at),p>0&&N.vel.copy(N.at).sub(N.was).divideScalar(p).clampLength(0,60),N.was.copy(N.at),N.squash.step(1,p);const Yt=mt(N.at.y/5,0,1),[co,ds]=[mt(N.vel.x*.022,-.4,.4),N.pose===ke?-N.side*.1:N.side*.12];N.roll.step(ds-co+Yt*N.side*.16+(kt?N.side*-.12:0),p);const ms=1+.12*Yt;Ve(w[zt],N.at,0,-Yt*.5,N.roll.x,(N.pose===T0?N.flip:1)*(1+(1-N.squash.x)*.5),mt(N.squash.x,.7,1.2)*ms);const[vs,ws]=ur(N.pose,N.side);y.set(vs,ws,.3).applyMatrix4(z[w[zt]]),Ft&&N.wrist.copy(y),N.wrist.lerp(y,Ut(38,p));const Ko=Math.max(mt(N.at.y/6,0,1),N.raise);N.shoulder.set(N.side*(4.9+Ko*.5),.35+Ko*1.1-q.x*.9+x0*.12,-.4).applyMatrix4(z[Bt]);const xs=(N.at.x-It.x)*N.side;(N.raise===0||N.raise>.9||N.mode==="act")&&(d0[zt]=xs<(d0[zt]?6.6:5.6)&&N.at.y>-1?1:0),rs(zt,N);const Ce=N.angle.x;Ve(v[zt],M.copy(N.shoulder).addScaledVector(l,.5*N.raise).addScaledVector(f,.6),0,0,Ce*N.side,o0,o0),N.raise===0&&N.mode!=="act"&&g!=="die"&&N.angle.set(-1.05),N.palm.copy(M).addScaledVector(c,N.side*o0*(he[0]*Math.cos(Ce)-he[1]*Math.sin(Ce))).addScaledVector(l,o0*(he[0]*Math.sin(Ce)+he[1]*Math.cos(Ce))),N.crown>=0&&(N.crown=N.crown>.7?-1:N.crown+p),(N.crown===0||N.crown===p)&&n.uCrown.value[zt].set(N.at.x,N.at.z+.7,0,5.6+5.2*N.force),n.uCrown.value[zt].z=N.crown,N.lagX.step(mt(-N.vel.x*.13,-2.6,2.6),p),N.lagY.step(mt(-(N.vel.y*l.y+N.vel.z*l.z)*.1,-2.4,2.4),p),n.uLag.value[2+zt].set(N.lagX.x,N.lagY.x,0,0);const z0=Math.max(0,N.at.y),io=N.raise>.02&&g!=="die",lo=io?1.75-.6*N.near:1+Math.min(4,z0)*.09;io?M.copy(N.aim):M.set(N.at.x+.35+z0*.42,0,N.at.z-z0*.12),z[b[zt]].makeScale(6.2*lo,1,7.4*lo).setPosition(M.x,.03,M.z-2.2*lo+.3),Ne[zt]=g==="none"||N.at.y<-1.5?0:xt*(io?.14+.5*N.near:.62*(1-.62*mt(z0/7,0,1)))}),n.uFront.value.set(d0[0],d0[1]),y.copy($t.to).sub($t.from).setY(0);const ro=Math.max(.01,y.length());y.divideScalar(ro),z[Zn].set(y.x*(ro+1.2),0,-y.z*$t.wide,$t.from.x-y.x*.6,0,1,0,.03,y.z*(ro+1.2),0,y.x*$t.wide,$t.from.z-y.z*.6,0,0,0,1),n.uLag.value[0].set(B[0].x,B[1].x,0,0),n.uLag.value[1].set(B[2].x,B[3].x,0,0);const hs=g==="here"||g==="come"?1:0;tt+=((Y>=2&&(M0||g==="die")?1:0)-tt)*Ut(Y>=2?.95:3,p),Y===3&&g==="here"?(E<0&&(E=0,lt=0),E+=p,vt=mt(E/dr,0,1),At=mt((E-gn)/(e0-gn),0,1)):Y<3&&(E=-1,g==="here"&&(vt=Math.max(0,vt-p*2),At=Math.max(0,At-p*2))),H=g==="none"?0:g==="come"?Q?C(2.2,3.4,P):C(5.7,6.4,P):g==="die"?C(2.15,1.7,P):Math.min(1,H+p*2),n.uRaise.value.set(S[0].raise,S[1].raise,H,vt),et+=(([.06,.42,1,.8,.9,0][Y]??0)*(g==="none"?0:1)-et)*Ut(.9,p),K+=p*bt*([.1,.13,.5,.26,.1,0][Y]??.1),ht+=((g==="none"?1:hs*(.7+.3*Math.min(1,tt*1.4))*C(4.9,5.6,g==="come"?P:9))-ht)*Ut(2.6,p),g==="come"&&P<3&&(ht=1+.35*C(.2,.9,P)-1.35*C(1.9,2.8,P)),_*=Math.exp(-4.2*p);const Qe=M0&&rt.page&&Y<3?rt.page:null;if(Qe&&(Qe.land===Mt||T<.03)){if(Qe.land!==Mt){Mt=Qe.land;const zt=Math.max(0,Ya.indexOf(Mt));n.uCell.value.set(zt%4*I0[0]/ve[0],1-(zt<4?1:2)*I0[1]/ve[1],I0[0]/ve[0],I0[1]/ve[1])}const N=new W(Qe.color);n.uPage.value.set(N.r,N.g,N.b,1),T=Math.min(1,T+p/.75)}else T=Math.max(0,T-p/.28);g==="come"&&ot<0&&P>1.75&&(ot=lt=0),g==="come"&&P>2.7&&P<3&&lt>1&&(lt=.2),g==="die"&&P>1.7&&(ot<0||ot>6)&&(ot=0),E>1.6&&E<1.8&&lt>1.5&&(lt=.3),ot>=0&&(ot+=p),lt>=0&&(lt+=p),g==="die"?n.uBurst.value.set(ot,.7,1.5,2.4):n.uBurst.value.set(ot,0,0,-1.1),n.uDripT.value.set(lt,ht,g==="none"||g==="come"&&P<2.9?1:0,fs),n.uMany.value.set(et,K,tt,C(0,1,T));const ps=x.z<rt.core.z+.8&&Math.abs(x.x-rt.core.x)<7;g==="die"&&L.set(L.x*Math.exp(-7*p)),L.step(M0&&rt.core.up&&bt>.5&&!ps?1:0,p),n.uThread.value.set(mt(L.x,0,1),.3+.25*Math.sin(R*.8),0,0),n.uHero.value.set(x.x,1,x.z),n.uCore.value.set(rt.core.x,rt.core.up||L.x>.02?1.9:-1,rt.core.z);const ue=n.uClear.value,k0=Math.hypot(rt.core.x-ue.x,rt.core.z-ue.z)>4;k0&&ue.w<.08?ue.set(rt.core.x,1.9,rt.core.z,0):k0||(ue.x+=(rt.core.x-ue.x)*Ut(24,p),ue.z+=(rt.core.z-ue.z)*Ut(24,p)),ue.w+=((rt.core.up&&!k0?1:0)-ue.w)*Ut(k0?22:9,p),n.uInk.value.set(At,g==="die"?.75*C(1.75,3.7,P)+.25*C(3.5,4.6,P):g==="sink"?C(.5,xo,P)*.8:0,1,g==="none"?1:g==="die"?1-.8*at:ee(1.5,.95,so)),n.uPoseOf.value.set(S[0].pose,S[1].pose,g==="none"||g==="come"&&P<1.5?0:1,g==="none"?0:1),n.uTop.value.set(It.x+l.x*n0+c.x*G.x*.3,It.y+l.y*n0,It.z+l.z*n0,9),n.uMask.value.copy(Ct).addScaledVector(l,zo),as(),xt+=((g==="none"?0:1)*(g==="die"?1-at:1)-xt)*Ut(3,p),M.copy(It).addScaledVector(l,-6.3),k.setFromMatrixPosition(Ht.matrixWorld),y.copy(M).sub(k);const jo=y.y<-1?-k.y/y.y:1;z[Yn].makeScale(17.5,1,8.5).setPosition(k.x+y.x*jo,.03,k.z+y.z*jo-1.2),n.uShadeK.value.set(Ne[0],Ne[1],.42*xt*so*(1-y0)*(g==="die"?C(2.6,1.6,P):1),g==="here"||g==="die"?$t.ink:0),n.uClock.value.set(R,x0,_,Math.min(x.z,rt.core.up?rt.core.z:0)-3),Ft=!1})}const pt=(t=0,e=0,a=0)=>new st(t,e,a),Ge=Math.PI*2;function Kn(t){const e=new ae;return e.setAttribute("position",new yt(t,3)),e.setAttribute("normal",new yt(t.map((a,n)=>n%3===1?1:0),3)),e}function Ue(t,e){const a=new Se(t.map(([i,c])=>new st(i,c,0))),n=4+t.length*2,o=[],r=new st,s=new st;let u=null;for(let i=0;i<=n;i++){const c=i/n;a.getPoint(c,r),a.getTangent(c,s);const l=e/2*(.2+.8*Math.pow(Math.max(0,Math.sin((c*.88+.12)*Math.PI)),.7)),f=[r.x-s.y*l,r.y+s.x*l,r.x+s.y*l,r.y-s.x*l];u&&o.push(u[0],u[1],0,u[2],u[3],0,f[2],f[3],0,u[0],u[1],0,f[2],f[3],0,f[0],f[1],0),u=f}return Kn(o)}const xr=()=>({paper:new le(200),wood:new le(200),line:new le(200),rock:new le(200),leaf:new le(200)}),Po=(t,e)=>t>-36&&t<-9&&e>2.8;class So extends le{constructor(e,a){super(e),this.high=a}push(e,a){e.computeBoundingBox();const{min:n,max:o}=e.boundingBox;Po((n.z+o.z)/2,o.y)?this.high.push(e,0):super.push(e,a)}}function $0(t,e){const a=t.getAttribute("position"),[n,o,r]=[pt(),pt(),pt()],s=[],u=new Map,i=f=>`${Math.round(a.getX(f)*500)},${Math.round(a.getY(f)*500)},${Math.round(a.getZ(f)*500)}`;for(let f=0;f+2<a.count;f+=3){n.fromBufferAttribute(a,f),o.fromBufferAttribute(a,f+1).sub(n),r.fromBufferAttribute(a,f+2).sub(n),s.push(o.clone().cross(r));for(let h=0;h<3;h++){const A=u.get(i(f+h));A?A.push(f/3):u.set(i(f+h),[f/3])}}const c=s.map(f=>f.clone().normalize()),l=new Float32Array(a.count*3);for(let f=0;f<a.count;f++){const h=c[Math.floor(f/3)];n.set(0,0,0);for(const A of u.get(i(f)))c[A].dot(h)>Math.cos(e)&&n.add(s[A]);n.normalize().toArray(l,f*3)}return t.setAttribute("normal",new f0(l,3)),t}function Do(t,e=3,a=!1,n=8){const o=Kt(t),r=Array.from({length:n},(v,x)=>(x+(o()-.5)*.62)/n*Ge),[s,u]=[.1+o()*.12,o()*Ge],i=r.map(v=>(.88+o()*.3)*(1+s*Math.cos(2*(v-u)))),c=[Math.floor(o()*n)];c.push((c[0]+3+Math.floor(o()*3))%n);for(const v of c)i[v]*=.7;const[l,f]=[(o()-.5)*.24,(o()-.5)*.24].map(v=>v*(a?.4:1)),h=[],A=[0];for(let v=1;v<e;v++)A.push(a?1-Math.pow(1-v/e,1.5)*(.46+o()*.1):(v+(o()-.5)*.5)/e);A.push(1);let d=i.map(v=>v*(1+o()*.16)),[k,y]=[0,0];const M=(v,x,g,P=.03)=>{h.push({dark:g,p:x.map((O,R)=>{const[F,$]=[k+Math.cos(r[R])*O,y+Math.sin(r[R])*O];return pt(F,v<=0?0:Math.max(.05,v+(F*l+$*f)*Math.min(1,v)+(o()-.5)*P*(a?.8:2)),$)})})};for(let v=0;v<e;v++){const[x,g]=[A[v]*1.98,A[v+1]*1.98],P=(.1+o()*.06)*(a?.3:1);M(x+(v?.02:0),d,v?.42:.6);const O=d.map(F=>F*(.95+o()*.07));if(M(g-P,O,1.02,.05),(a?v===e-1:v>0)&&M(g,O.map(F=>F*(.86+o()*.06)),1.1,.04),v===e-1)break;const R=o()*Ge;k+=Math.cos(R)*.07,y+=Math.sin(R)*.07,d=O.map((F,$)=>F*(.86-.17*Math.max(0,Math.cos(r[$]-R+Math.PI))-o()*.12))}const I=[],D=[],m=(v,x)=>{I.push(v.x,v.y,v.z);const g=Math.min(1,Math.max(0,(v.y-.1)/1)),P=g*g*(3-2*g);D.push(x*(.42+.58*P),x*(.48+.52*P),x*(.62+.38*P))},z=(v,x)=>v.dark*(c.includes(x)?.5:1)*(.92+.16*((x*7+3)%5)/4);for(let v=0;v+1<h.length;v++){const[x,g]=[h[v],h[v+1]];for(let P=0;P<n;P++){const O=(P+1)%n;for(const[R,F]of(P+v)%2?[[x,P],[g,P],[g,O],[x,P],[g,O],[x,O]]:[[x,P],[g,P],[x,O],[x,O],[g,P],[g,O]])m(R.p[F],z(R,F))}}const S=h[h.length-1],w=pt();for(const v of S.p)w.addScaledVector(v,1/n);w.y+=.07;for(let v=0;v<n;v++)m(S.p[v],S.dark),m(w,1.12),m(S.p[(v+1)%n],S.dark);const b=new ae;return b.setAttribute("position",new yt(I,3)),b.setAttribute("color",new yt(D,3)),$0(b,.62)}function bn(t,e=3){const a=Kt(t),n=a()*Ge,o=[],r=(f,h,A,d,k,y,M)=>(o.push([Math.cos(M)*y,Math.sin(M)*y,d*.62,k*1.8]),Do(t+f,A,!0,h).applyMatrix4(new ge().compose(pt(o[f-1][0],0,o[f-1][1]),new A0().setFromAxisAngle(pt(0,1,0),a()*Ge),pt(d,k,d)))),s=dt([r(1,7,3,.8,1.03,.22,n),r(2,6,2,.6,.8+a()*.08,.58,n+Math.PI-.5),r(3,5,1,.46,.6+a()*.12,.76,n+Math.PI*.5+a())].slice(0,e)),u=s.getAttribute("position"),i=f=>o.some(([h,A,d,k])=>u.getY(f)<k&&Math.hypot(u.getX(f)-h,u.getZ(f)-A)<d),c=[];for(let f=0;f<u.count;f+=3)i(f)&&i(f+1)&&i(f+2)||c.push(f,f+1,f+2);s.setIndex(c);const l=s.toNonIndexed();return s.dispose(),$0(l,.62)}function gr(t,e,a,n){const o=Kt(n),r=t.length-1,s=t.map(([A,d,k,y],M)=>{const I=M/r,m=Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(0,I))),.6)*(.75+.25*Math.sin(M*1.3+n)+o()*.12),z=a*(.35+.65*m);return[[-.62,0],[-.2,.62],[.1,1],[.2,.72],[.36,.16],[.62+.18*Math.sin(M*2.1),0]].map(([S,w])=>pt(A+k*S*z,w*e*m+(w?.02:-.03),d+y*S*z))}),u=[[.86,.9,1],[1.02,1.03,1.04],[1.18,1.16,1.12],[.42,.52,.76],[.6,.7,.92],[.9,.94,1.02]],i=[],c=[];for(let A=0;A<r;A++)for(let d=0;d<5;d++)for(const[k,y]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){const M=s[A+k][d+y];i.push(M.x,M.y,M.z),c.push(...u[d+y])}const l=new ae;l.setAttribute("position",new yt(i,3)),l.setAttribute("color",new yt(c,3)),$0(l,.5);let f=0;const h=l.getAttribute("normal");for(let A=0;A<h.count;A++)f+=h.getY(A);if(f<0){for(const A of["position","color"]){const d=l.getAttribute(A),k=pt(),y=pt();for(let M=0;M<d.count;M+=3)k.fromBufferAttribute(d,M+1),y.fromBufferAttribute(d,M+2),d.setXYZ(M+1,y.x,y.y,y.z),d.setXYZ(M+2,k.x,k.y,k.z)}$0(l,.5)}return l}function Io(t,e,a=.75,n=.02,o=0){const r=t.index?t.toNonIndexed():t.clone(),s=r.getAttribute("position"),u=new Map,i=A=>`${Math.round(s.getX(A)*200)},${Math.round(s.getY(A)*200)},${Math.round(s.getZ(A)*200)}`,[c,l,f]=[pt(),pt(),pt()];for(let A=0;A+2<s.count;A+=3)if(c.fromBufferAttribute(s,A),l.fromBufferAttribute(s,A+1).sub(c),f.fromBufferAttribute(s,A+2).sub(c),l.cross(f),!(l.lengthSq()<1e-12)){l.normalize();for(let d=0;d<3;d++){const k=u.get(i(A+d));k?k.add(l):u.set(i(A+d),l.clone())}}const h=new Float32Array(s.count*3);for(let A=0;A<s.count;A++){const d=u.get(i(A))??c.set(0,1,0),k=d.length()||1,[y,M,I]=[s.getX(A),s.getY(A),s.getZ(A)],D=e*(1-a/2+a*(.5+.5*Math.sin(y*2.3+M*3.1+I*2.7+e*40)))/k*(o?Math.max(-.4,1.25*(.5+.5*Math.sin(y*2.9-M*1.7+I*3.3+1.1)-o)/(1-o)):1);h[A*3]=y+d.x*D,h[A*3+1]=M+d.y*D,h[A*3+2]=I+d.z*D}return r.setAttribute("position",new f0(h,3)),C0(R0(r,n))}function C0(t){for(const e of Object.keys(t.attributes)){const a=t.getAttribute(e),n=a.itemSize;for(let o=0;o+2<a.count;o+=3)for(let r=0;r<n;r++){const s=a.array[(o+1)*n+r];a.array[(o+1)*n+r]=a.array[(o+2)*n+r],a.array[(o+2)*n+r]=s}}return t.computeVertexNormals(),t}const yr=[[0,24,6],[18,24,6],[-18,24,6],[0,24,43],[32,24,43],[-32,24,43]].map(([t,e,a])=>pt(t,e,a).normalize());function Mr(t,e,a){const n=t.clone().applyMatrix4(e),o=n.getAttribute("position"),[r,s,u]=[pt(),pt(),pt()],i=[];for(let c=0;c+2<o.count;c+=3){r.fromBufferAttribute(o,c),s.fromBufferAttribute(o,c+1),u.fromBufferAttribute(o,c+2);const l=pt().add(r).add(s).add(u).divideScalar(3);s.sub(r),u.sub(r);const f=s.cross(u).normalize();let[h,A]=[-1,1];for(const d of yr){const k=f.dot(d);h=Math.max(h,k),A=Math.min(A,k)}h>0&&A<.72&&!a(l.x,l.y,l.z)&&i.push(c,c+1,c+2)}if(!i.length)return n.dispose(),null;for(const c of Object.keys(n.attributes)){const l=n.getAttribute(c),f=l.itemSize,h=new Float32Array(i.length*f);i.forEach((A,d)=>{for(let k=0;k<f;k++)h[d*f+k]=l.array[A*f+k]}),n.setAttribute(c,new f0(h,f))}return n}const[br,kr]=[1760,1472],We={land:t=>[t%4*440+2,(t>>2)*480+2,436,476],page:[2,962,508,508],leaf:t=>[36+t%3*154,984+(t>>2)*232,150,226],scroll:t=>[517,961+t*171,1022,168],scrap:t=>t?[1548,1164,206,212]:[1548,964,206,190]};function Ye(t,e,a,n,o=!1){const r=t.getAttribute("uv"),s=new Float32Array(r.count*3);for(let u=0;u<r.count;u++){const[i,c]=[r.getX(u),r.getY(u)],[l,f]=o?[1-c,i]:[i,c];r.setXY(u,(e[0]+l*e[2])/br,1-(e[1]+(1-f)*e[3])/kr),s[u*3]=a(i,c),s[u*3+2]=n(i,c)}return t.setAttribute("color",new f0(s,3)),dt([t])}function zr(t,e,a,n){const o=new jt(1,1,12,12),r=o.getAttribute("position"),s=o.getAttribute("uv"),u=.2;for(let i=0;i<r.count;i++){const[c,l]=[s.getX(i),s.getY(i)],f=(c-.5)*e,h=l*a,A=u*a;let[d,k]=[.07,A*.75-h];if(h>A*.75){const D=Math.min(1,(h-A*.75)/(A*.9))*(Math.PI/2-n),m=A*.9/(Math.PI/2-n),z=Math.max(0,h-A*1.65);d+=m*(1-Math.cos(D))+Math.cos(n)*z,k=-m*Math.sin(D)-Math.sin(n)*z}const y=Math.min(1,Math.max(0,(l-.12)/.4)),M=Math.sin(c*Math.PI);k-=M*.5*y*(1-.55*l),d-=M*.34*Math.pow(l,3),d+=(1-y)*(.05+.05*Math.sin(c*9+t)),r.setXYZ(i,f*(1-.05*M*0),d,k)}return o.computeVertexNormals(),Ye(o,We.land(t),(i,c)=>.92+.08*c,(i,c)=>Math.sin(i*Math.PI)*Math.min(1,c*2)*.55*(1-.3*c))}function Ro(t,e,a,n){const o=Kt(n),r=Array.from({length:6},(f,h)=>t.clone().lerp(e,h/5).add(pt((o()-.5)*a*.9,0,(o()-.5)*a*.9))),s=new Ln(new Se(r),9,a,6,!1),u=s.getAttribute("position"),i=new Se(r),c=pt();for(let f=0;f<=9;f++){i.getPointAt(f/9,c);const h=(1.25-.45*(f/9))*(.85+.3*o());for(let A=0;A<=6;A++){const d=f*7+A,k=h*(.86+.28*Math.abs(Math.sin(A*1.05+.4)));u.setXYZ(d,c.x+(u.getX(d)-c.x)*k,c.y+(u.getY(d)-c.y)*k,c.z+(u.getZ(d)-c.z)*k)}}s.computeVertexNormals();const l=new _o(a*.75,a*2.4,5).translate(e.x+a*.2,e.y+a*.6,e.z);return Lt(dt([s,l]),3813934,n,0,.7)}function qo(t,e,a,n){const o=[];for(let r=0;r<a;r++)o.push(new To(e*1.22,.05,4,9).rotateX(Math.PI/2+.12*(r%2?1:-1)).translate(t.x,t.y+r*.1,t.z));return n&&(o.push(new $e(.03,.03,n,4).translate(t.x+e*1.3,t.y-n/2,t.z+e*.8)),o.push(new _o(.1,.36,5).translate(t.x+e*1.3,t.y-n-.1,t.z+e*.8))),Lt(dt(o),13081178,3,0,.3)}function Pr(t,e=.1){const a=Kt(t*31+7),n=[];for(const[c,l]of[[1,1],[-1,1],[-1,-1],[1,-1]]){const[f,h]=[c*(.46+a()*.05),l*(.42+a()*.09)],A=a()<.6?.06+a()*.12:.02,[d,k]=[[f,h-l*A*1.6],[f-c*A,h]];c*l>0?n.push(d,k):n.push(k,d)}const o=n.length,r=[],s=[],u=(c,l,f,h)=>{r.push(c,l,f),s.push(h,h,h*.97)};for(let c=0;c<o;c++){const[l,f]=[n[c],n[(c+1)%o]],h=.93,A=.92+a()*.16;u(0,e,0,1),u(f[0]*h,e-.01,f[1]*h,A),u(l[0]*h,e-.01,l[1]*h,A);for(const d of[[l[0]*h,e-.01,l[1]*h,1.12],[f[0]*h,e-.01,f[1]*h,1.12],[f[0],e*.62,f[1],.8],[l[0]*h,e-.01,l[1]*h,1.12],[f[0],e*.62,f[1],.8],[l[0],e*.62,l[1],.8]])u(d[0],d[1],d[2],d[3]);for(const d of[[l[0],e*.62,l[1],.6],[f[0],e*.62,f[1],.6],[f[0]*1.02,-.05,f[1]*1.02,.2],[l[0],e*.62,l[1],.6],[f[0]*1.02,-.05,f[1]*1.02,.2],[l[0]*1.02,-.05,l[1]*1.02,.2]])u(d[0],d[1],d[2],d[3])}const i=new ae;return i.setAttribute("position",new yt(r,3)),i.setAttribute("color",new yt(s,3)),i.computeVertexNormals(),dt([i])}function Qn(t,e,a){const n=new oe(t,e,a);return n.setIndex(Array.from(n.index.array).filter((o,r)=>r<18||r>=24&&r<30)),n}function Sr(t){const e=Kt(t*17+3),a=[],n=[];for(const o of[-1,1]){for(let i=0;i<2;i++)a.push(Qn(.92-i*.02,.068,1.22).rotateY((e()-.5)*.07).translate(o*(.47+e()*.03),.03+i*.068,(e()-.5)*.05));const r=new jt(.93,1.23,4,2).rotateX(-Math.PI/2),s=r.getAttribute("position"),u=.02+e()*.1;for(let i=0;i<s.count;i++){const c=s.getX(i)*o/.93+.5;s.setXYZ(i,s.getX(i)+o*.465,.15+.05*Math.sin(c*Math.PI)-.03*(1-c)+u*Math.pow(c,6),s.getZ(i))}r.computeVertexNormals(),n.push(Ye(r,We.leaf(Math.floor(e()*6)),i=>1-.35*Math.pow(o<0?i:1-i,5),()=>0))}return{block:Lt(dt(a),13481098,t,.3,.3),leaves:dt(n)}}function u0(t,e,a,n=5){const o=new Se(t),r=(t.length-1)*2,s=new Ln(o,r,1,n,!1),u=s.getAttribute("position"),i=pt();for(let c=0;c<=r;c++){o.getPointAt(c/r,i);const l=e+(a-e)*Math.pow(c/r,.8);for(let f=0;f<=n;f++){const h=c*(n+1)+f;u.setXYZ(h,i.x+(u.getX(h)-i.x)*l,i.y+(u.getY(h)-i.y)*l,i.z+(u.getZ(h)-i.z)*l)}}return s.computeVertexNormals(),s}function Dr(t,e,a=we.pine){const n=Kt(t),o=n()<.5?-1:1,r=[pt(0,-.3,0),pt(o*e*.16,e*.22,e*.04),pt(-o*e*.04,e*.5,-e*.05),pt(o*e*.26,e*.74,.02*e),pt(o*e*.2,e*.94,0)],s=[u0(r,e*.066,e*.02,6)],u=new Se(r),i=[[r[4].clone().add(pt(0,e*.04,0)),e*.34]];for(let l=0;l<4;l++){const f=u.getPointAt(.45+l*.13),h=(l%2?0:Math.PI)+(n()-.5)*1.3,A=e*(.56-l*.07),d=pt(f.x+Math.cos(h)*A,f.y+e*(.02+n()*.06),f.z+Math.sin(h)*A*.8);s.push(u0([f,pt((f.x+d.x)/2,f.y-e*.04,(f.z+d.z)/2),d],e*.026,e*.009,4)),i.push([d,e*(.36-l*.03)])}const c=new Xs;for(const[l,f]of i)for(let h=0;h<2;h++){const A=h?4:6;for(let d=0;d<A;d++){const k=d/A*Ge+n()*.6+h,y=f*(h?.85:1.12)*(.85+n()*.3),M=pt(Math.cos(k),h?.42:.1,Math.sin(k)).normalize(),I=(h?1.12:.74)*(.85+n()*.3);c.card({p:l.clone().add(pt(0,h*f*.16,0)).addScaledVector(M,-y*.12),dir:M,right:pt(-Math.sin(k),0,Math.cos(k)),w:y*1.15,h:y,cell:a,color:new W(I*.42,I*.5,I*.4),tip:new W(I*.95,I*1.1,I*.8),sway0:.1,sway1:.3,normal:pt(Math.cos(k)*.35,1,Math.sin(k)*.35).normalize()})}}return{wood:Lt(dt(s),5915702,t,.3,.6),leaves:c.build()}}function Ir(t){const e=Kt(t),a=[],n=[];for(let r=0;r<8;r++){const s=r*2.4,u=.04+e()*.12,[i,c]=[Math.cos(s)*u,Math.sin(s)*u],l=.26+e()*.34,[f,h]=[Math.cos(s)*l*.6,Math.sin(s)*l*.6],[A,d]=[-Math.sin(s)*.034,Math.cos(s)*.034];a.push(i-A,0,c-d,i+A,0,c+d,i+f,l,c+h);for(let k=0;k<3;k++)n.push(.03,.032,.04)}const o=Kn(a);return o.setAttribute("color",new yt(n,3)),dt([o])}function U0(t,e,a,n,o,r,s,u){const i=Kt(t),c=[],l=new W;for(let f=0;f*r<a;f++){const h=(f+.5)*r;for(let A=0;(A-1)*o<e;A++){const[d,k]=[Math.max(-e/2,-e/2+(A-f%2/2)*o),Math.min(e/2,-e/2+(A+1-f%2/2)*o)],y=(d+k)/2;if(k-d<.12||!s(y,h))continue;const M=Qn((k-d)*(.95+i()*.05),r*.95,n*(.94+i()*.1));M.rotateY((i()-.5)*.04).translate(y,h,(i()-.5)*.05),l.set(u).multiplyScalar(.8+i()*.36),c.push(Lt(dt([M]),l.getHex(),t+A,0,.3))}}return dt(c)}const r0=(t=0,e=0,a=0)=>new st(t,e,a),Ze=Math.PI/180,Cn=[{at:-40,turn:.42,run:10.5,wide:5.2,ink:.55,pool:[-92,4.6]},{at:-34,turn:.4,run:9.5,wide:5,ink:.7,pool:[-72,3.6]},{at:42,turn:-.42,run:9.6,wide:4.9,ink:.85,pool:[86,4.4]},{at:40,turn:-.4,run:9.2,wide:4.9,ink:1,pool:[82,4]},{at:28,turn:-.3,run:9,wide:4.6,ink:1,pool:[66,3.6]},{at:40,turn:-.4,run:9.4,wide:5.2,ink:1,pool:[80,4]},{at:-46,turn:.42,run:8.4,wide:4.4,ink:1,pool:[-92,3.6]},{at:-38,turn:.4,run:7.8,wide:4.2,ink:1,pool:[-84,3]}],[E0,kn,Nr]=[6.8,8,.36];function Dt(t,e,a=1){const n=new W(e).multiplyScalar(a),o=t.getAttribute("color");if(o)for(let r=0;r<o.count;r++)o.setXYZ(r,o.getX(r)*n.r,o.getY(r)*n.g,o.getZ(r)*n.b);return t}function Br(t){return se.map((e,a)=>{const n=Cn[a],[o,r]=[Math.sin(n.at*Ze),-Math.cos(n.at*Ze)];let s=1;for(;s<16&&t.sdf(e.x+o*s,e.z+r*s)<.1;)s+=.1;return[e.x+o*s-Math.sin(n.turn)*2,e.z+r*s-Math.cos(n.turn)*2]})}function _r(t){se.forEach((e,a)=>{const n=(r,s)=>{const[u,i]=[Math.sin(r*Ze),-Math.cos(r*Ze)];let c=1;for(;c<16&&t.L.sdf(e.x+u*c,e.z+i*c)<s;)c+=.1;return[e.x+u*c,e.z+i*c]},o={cx:e.x,cz:e.z,i:a,rim:n};Tr(t,o,Cn[a]),[Lr,Er,Hr,Xr,Rr,qr,Gr,$r][a](t,o)})}function Tr(t,e,a){const[n,o]=e.rim(a.at,.1),[r,s]=[Math.cos(a.turn),Math.sin(a.turn)],u=(A,d)=>[n+A*r+d*s,o-A*s+d*r],i=zr(e.i,E0,kn,Nr);t.paper.add(i,n,0,o,a.turn),i.dispose();const c=kn*.7;for(const A of[-1,1]){const[d,k]=u(A*(E0/2+.42),-1.15),[y,M]=u(A*(E0/2+.75),-3.6),I=Math.min(0,t.seat(d,k,.9))-.6,D=c+1.1+(A>0?.5:0),[m,z]=[r0(d,I,k),r0(y,D,M)];t.put(Ro(m,z,.2,40+e.i*2+A),0,0,0,0,1,.05);for(const S of[.9,.52]){const w=m.clone().lerp(z,S);t.put(qo(w,.2,S>.6?4:3,S>.6?1.5:0),0,0,0,0,1,.02);const[b,v]=u(A*(E0/2-.12),S>.6?-3.15:-1.75);t.paint.push(Lt(En(w.x,w.y,w.z,b,S>.6?c-.25:2.7,v,.05,.045,3),13081178,2,0),o)}}const[l,f]=e.rim(a.pool[0],-1.2),h=15;t.spills.push({land:e.i,cx:e.cx,cz:e.cz,ink:a.ink,x0:n-h,x1:n+h,z0:o-8,z1:o+h,at:(A,d)=>[(A-n)*r-(d-o)*s,(A-n)*s+(d-o)*r],reach:(A,d)=>{const[k,y]=[(A-n)*r-(d-o)*s,(A-n)*s+(d-o)*r],M=(a.wide+.12*y)*(1-.75*Z(a.run*.42,a.run,y)),I=Math.min(M-Math.abs(k-Math.sin(y*.45+e.i)*.9*Z(1,6,y)),a.run-y,y+3.4),D=a.pool[1]-Math.hypot(A-l,d-f),m=(Gt(k*.42+e.i*7,y*.12,301,3)-.5)*5.5*Z(.5,4,y);return Math.max(I,D)+m}})}function c0(t,e,a,n,o,r,s,u){for(let i=0;i<a;i++){const[c,l]=e.rim(n+(i+t.rng())/a*(o-n),r+t.rng()*(s-r)),f=t.height(c,l);f>-.5&&u(c,l,f,i)}}function Lr(t,e){const a=[0,1].map(c=>Os(820+c*3,{culms:Ot?4:6,height:8.5,spread:1.3,leafy:1.15,arch:1.2})),n=a.map(c=>Dt(c.wood,new W(.52,.72,.24))),o=a.map(c=>t.leaf(c.leaves)),r=new W(1.15,1.35,.7);for(const[c,l,f,h]of[[-92,1.2,.95,0],[-104,1.8,.8,1],[-82,3,1,1],[6,1.8,.8,0],[16,2.8,.7,1]]){const[A,d]=e.rim(c,l),k=t.seat(A,d,1.3),y=t.room(A,d,k,2)/8.6,M=Math.min(f,y);if(M<.35)continue;const I=t.rng()*gt;t.paint.add(n[h],A,k,d,I,M),o[h].add(A,k,d,I,M,M,M,r)}for(const c of n)c.dispose();const s=Rs(9),u=t.leaf(s.leaves);Dt(s.wood,new W(.55,.75,.28));const i=t.leaf(qs(5,6));c0(t,e,7,-150,-60,-.5,1.2,(c,l,f,h)=>{const A=.8+t.rng()*.4;if(h%2){const d=t.rng()*gt;t.paint.add(s.wood,c,f,l,d,A),u.add(c,f,l,d,A,A,A,r)}else i.add(c,f,l,t.rng()*gt,A*.9,A*.9,A*.9,r)}),s.wood.dispose(),c0(t,e,8,-70,20,-.4,1.6,(c,l,f)=>i.add(c,f,l,t.rng()*gt,.8,.7,.8,r)),h0(t,e,[[-106,.5,.7],[-60,.9,.55],[16,.7,.6]],new W(.62,.86,.42))}function h0(t,e,a,n){for(const[o,r,s]of a){const[u,i]=e.rim(o,r),c=t.seat(u,i);t.rock(u,c-.35,i,t.rng()*gt,s,Math.min(s*.62,(t.room(u,i,c)+.35)/2.1),s,n)}}function zn(t,e,a,n,o){const r=Gs(t,e,1.1),s=r.getAttribute("color").clone(),[u,i,c]=[new W(a),new W(n),new W(o)];let l=0;return xe(r,(f,h,A,d,k,y,M)=>{const I=s.getX(l++),D=.5+.5*Math.sin(d*5+y*7+k*3+s.getY(l-1)*20),m=Math.min(1,Math.max(0,I*.75+(D-.5)*.9+Math.max(0,-d)*.35));m<.5?M.copy(u).lerp(i,m*2):M.copy(i).lerp(c,m*2-1),M.multiplyScalar(.7+1*m*m)})}function Er(t,e){const a=[31,35].map(c=>zn(c,6,3807864,10116336,15785215)),n=[41,47].map(c=>zn(c,5,805490,3981536,14875903)),o=(c,l,f,h)=>{const[A,d]=e.rim(l,f),k=t.seat(A,d),y=Math.min(h,t.room(A,d,k,.8)/1.65);if(y>.25){const M=t.rng()*gt;t.glow.add(c,A,k-.1,d,M,y),W0(t,c,A,k-.1,d,M,y)}};for(const[c,l,f]of[[-76,.9,2.3],[-3,1.3,2.5],[-86,.3,1.1],[150,.5,.7]])o(a[Math.abs(c)%2],c,l,f);for(const[c,l,f]of[[-68,.4,1.2],[4,.5,1.3],[-80,2.2,1.9],[168,.5,.6],[12,2,1.6],[-90,1.6,1.4]])o(n[Math.abs(c)%2],c,l,f);h0(t,e,[[-92,.8,.8],[-72,1.6,1],[2,2.2,1.1],[18,.8,.5],[160,.7,.55]],new W(.55,.44,.86));for(const c of[...a,...n])c.dispose();const[r,s]=e.rim(-74,0);t.b.anchor(r,1.4,s,11034879,15,8,.15);const[u,i]=e.rim(0,0);t.b.anchor(u,1.4,i,4774143,13,8,.15)}function W0(t,e,a,n,o,r,s){const u=e.index?e.toNonIndexed():e.clone(),i=u.getAttribute("position"),c=u.getAttribute("normal");for(let l=0;l<i.count;l++)i.setXYZ(l,i.getX(l)+c.getX(l)*.035/s,i.getY(l)+c.getY(l)*.035/s,i.getZ(l)+c.getZ(l)*.035/s);xe(u,(l,f,h,A,d,k,y)=>y.setScalar(.02)),C0(u),t.line.add(u,a,n,o,r,s),u.dispose()}function Hr(t,e){const a=[1,2].map(M=>t.leaf(Fs(M))),n=t.leaf(q0(12,we.tallGrass,.8,1)),o=t.leaf($s(4)),r=new W(1,1.25,.95);for(const[M,I,D,m]of[[84,-1.4,2.9,1.9],[30,-1.6,2.2,1.2]]){const[z,S]=e.rim(M,I),w=new K0(1,22).rotateX(-Math.PI/2),b=w.getAttribute("position");for(let v=0;v<b.count;v++){const x=Math.atan2(b.getZ(v),b.getX(v)),g=.86+.16*Math.sin(x*3+M)+.08*Math.sin(x*5);b.setXYZ(v,b.getX(v)*g*D,0,b.getZ(v)*g*m)}t.water.push(w.translate(z,.035,S));for(let v=0;v<3;v++)o.add(z+(t.rng()-.5)*D,.05,S+(t.rng()-.5)*m,t.rng()*gt,.7)}c0(t,e,16,58,112,-.3,1.5,(M,I,D,m)=>{const z=Math.min(.9+t.rng()*.5,t.room(M,I,D,.5)/1.9);z>.35&&a[m%2].add(M,D,I,t.rng()*gt,z,z,z,r)}),c0(t,e,7,0,20,0,1.4,(M,I,D,m)=>a[m%2].add(M,D,I,t.rng()*gt,1,Math.min(1,t.room(M,I,D,.5)/1.9),1,r)),c0(t,e,14,100,215,-.3,.9,(M,I,D)=>n.add(M,D,I,t.rng()*gt,.8,.7,.8,r));const[s,u]=e.rim(98,.2);t.put(Dt(Us(7031860,9206344),16777215,1.2),s,.12,u,1.25,.72,.04,0,.07),h0(t,e,[[118,.6,.6],[10,1.5,.8]],new W(.5,.74,.66));const[i,c]=e.rim(66,2.4),l=[[.6,9],[-.1,7.6],[.5,6.7],[-.5,5.2],[.2,4.4],[-.3,2.6],[.15,1.7],[0,0]],f=[],h=(M,I)=>{for(let D=0;D+1<M.length;D++){const[m,z]=[M[D],M[D+1]],S=new jt(I*(1-D/M.length*.5),Math.hypot(z[0]-m[0],z[1]-m[1])+.08);S.rotateZ(Math.atan2(z[0]-m[0],m[1]-z[1])),f.push(S.translate((m[0]+z[0])/2,(m[1]+z[1])/2,0))}};h(l,.17),h([[-.5,5.2],[-1.3,4.3],[-1.1,3.5],[-1.8,2.7]],.09),h([[.5,6.7],[1.3,5.9],[1.1,5.2]],.08);const A=new Vt(t.b.track(dt(f)),t.b.track(new Y0({color:new W(3.2,3.6,4.4),fog:!1,side:ne})));A.position.set(i,t.height(i,c),c),A.rotation.x=-.3,t.b.group.add(A);const[d,k]=e.rim(60,-.5),y=t.b.anchor(d,3,k,10471679,5,14,0);t.b.updaters.push((M,I)=>{const D=I%5.2,m=(D<.1||D>.17&&D<.24||D>.3&&D<.42)&&I>1;A.visible=m,A.scale.x=D<.2?1:-1,y.intensity=m?60:5})}function Xr(t,e){const a=[0,1].map(s=>Dt(Ws(61+s*5,5,6),16777215,1.18));for(const[s,u,i,c]of[[84,1.1,1.05,0],[98,1.9,.8,1],[74,2.6,1.2,1],[2,1.7,1,0],[-8,2.6,.7,1]]){const[l,f]=e.rim(s,u),h=t.seat(l,f),A=Math.min(i,t.room(l,f,h,1.3)/5.1);A<.3||t.paint.add(a[c],l,h-.1,f,t.rng()*gt,A)}for(const s of a)s.dispose();const n=Ys(),[o,r]=e.rim(66,-.5);t.put(Dt(n.body,11450056,1.15),o,0,r,.4,1.05,.035),t.glow.add(Dt(n.glow,new W(2.4,1.2,.4)),o,0,r,.4,1.05),t.b.circle(o,r,.55),t.b.anchor(o,1.6,r,16756832,16,7,.3);for(const[s,u,i,c]of[[52,122,.8,2.5],[-16,24,.7,2.1]]){const f=Array.from({length:16},(h,A)=>{const d=s+(u-s)*A/15,[k,y]=e.rim(d,-.75);return[k,y,-Math.sin(d*Ze),Math.cos(d*Ze)]});t.put(Dt(gr(f,i,c,u),new W(.66,.71,.84)),0,0,0,0,1,.03)}for(const[s,u,i]of[[110,.8,.8],[60,1.8,1],[10,1.6,.9],[-14,1,.6]]){const[c,l]=e.rim(s,u),f=t.seat(c,l),h=Math.min(i*.6,(t.room(c,l,f)+.35)/2.1);t.rock(c,f-.35,l,1,i,h,i,new W(.82,.9,1.12),0);const A=Dt(Lo(3),new W(.7,.75,.87));t.paint.add(A,c,f-.42+h*2.02,l,1,i*.6,i*.4,i*.85),A.dispose()}}const Pn=5858687,Or=new W(2.6,1.35,.42);function Sn(t,e){const a=Dt(dt([new jt(t,e)]),Or),n=[];for(let o=-1;o<=1;o++)n.push(new oe(.05,e,.05).translate(o*t/3,0,.02));for(const o of[-e/2,0,e/2])n.push(new oe(t+.12,.06,.07).translate(0,o,.02));return{pane:a,bars:Lt(dt(n),2365980,2,0)}}function Rr(t,e){const a=(l,f,h,A)=>(d,k,y=0,M=0,I=0,D=0)=>{d.translate(M,I,D),k==="paint"||k==="hewn"?t.put(d,l,f,h,A,1,y,0,0,t[k]):(t[k].add(d,l,f,h,A),d.dispose())};{const[l,f]=e.rim(64,2.1),h=t.seat(l,f,1.9)-.3,A=Math.min(.78,t.room(l,f,0,2)/9),d=Aa(6),k=a(l,h,f,-.5);k(Dt(d.stone,Pn,1.15).scale(A,A,A),"hewn",.05),k(Dt(d.wood,9061942,.9).scale(A,A,A),"paint",.03),k(Dt(d.roof,5003898,1.1).scale(A,A,A),"roof");const y=(6*.52+.34)*A;for(const[M,I,D]of[[0,.97*A,0],[-.97*A,0,-Math.PI/2]]){const m=Sn(1.25*A,.85*A);for(const z of[m.pane,m.bars])z.rotateY(D).translate(M,y+.72*A,I),z===m.pane?k(z,"glow"):k(z,"paint")}t.b.anchor(l-.6,2.6,f+1.8,16752704,20,9,.2)}const n=(l,f,h,A,d,k,y)=>{const[M,I]=e.rim(l,f),D=t.seat(M,I,1.4)-.4,m=Math.min(A,t.room(M,I,0,h/2)),z=a(M,D,I,d),S=v=>Math.floor((v+20)/.7)%2?0:.5;z(U0(k,h,m+.9,.9,.7,.36,(v,x)=>x<m+S(v)&&(v*y<h*.18||x<m*(1-(v*y-h*.18)/(h*.36))+Math.sin(v*9)*.2),Pn),"hewn",.045);const w=[];for(let v=0;v<4;v++)w.push([[h*.2*y,.4+v*.62],[h*.36*y,.42+v*.62],[h*(.5-.03*v)*y,.38+v*.62]]);for(const[v,x,g]of[[.3,.4,1],[.42,1,1.6],[.36,1.65,2.2]])w.push([[h*v*y,x],[h*v*y+.03,(x+g)/2],[h*v*y,g]]);for(const v of w){const x=Ue(v,.12);x.translate(0,0,.4),x.rotateY(d),x.translate(M,D,I),t.inked(x,.04,I)}const b=Sn(.62,.7);for(const v of[b.pane,b.bars]){const x=v.clone().translate(-y*h*.28,m*.55,.52);z(x,v===b.pane?"glow":"paint"),v.dispose()}};n(86,1.1,5.2,2.5,-1.2,51,1),n(-6,1.4,5.4,2.9,.12,57,-1);const o=Zs(),r=Dt(o.glow,new W(1.7,.62,.16)),[s,u]=e.rim(56,1.2),[i,c]=e.rim(0,1.2);for(const[l,f,h,A]of[[s,u,3.4,.8],[i,c,3.6,.9],[i-1.6,c+.3,3.2,.7]])t.glow.add(r,l,h,f,0,A),t.paint.add(o.caps,l,h,f,0,A);for(const l of[r,o.caps])l.dispose();t.b.anchor(i,2.6,c+1.4,16754768,16,8,.2)}function qr(t,e){{const[s,u]=[-7,16.4],i=t.seat(s,u,2.1,new W(1.25,.88,.46)),c=Math.min(3.9,t.room(s,u,0,1.2)),l=(f,h)=>{const A=Math.abs(f-.35)<.95&&h<1.55+Math.sqrt(Math.max(0,.9025-(f-.35)**2)),d=f<-1.2?1.1+(f+2.9)*1.2:f<1.6?c-Math.abs(f-.1)*.35:2.6-(f-1.6)*1.5;return!A&&h<d};t.put(U0(77,5.4,c+.3,.95,.5,.36,l,13081186),s,i-.35,u,-.3,1,.05,0,0,t.hewn);for(let f=0;f<9;f++){if(f===6)continue;const h=f/8*Math.PI,A=Lt(dt([new oe(.42,.34,1.2)]),14332026,f,0,.35).rotateZ(h).translate(.35+Math.cos(h)*1.12,1.55+Math.sin(h)*1.12,0);t.put(A,s,i-.35,u,-.3,1,.05,0,0,t.hewn)}for(let f=0;f<6;f++){const[h,A]=[s-.4+t.rng()*2.6,u+.8+t.rng()*1.1];t.put(Lt(dt([new oe(.55,.34,.45)]),13081186,f,.3),h,t.height(h,A)+.08,A,t.rng()*3,.7+t.rng()*.5,.035,.2,.15,t.hewn)}}const n=[0,1,2].map(s=>da(2.6,s===2?3:s,5+s));for(const[s,u,i,c,l]of[[78,-1.1,0,.18,.32],[86,-1.9,1,-.12,-.36],[6,.4,2,.1,.24]]){const[f,h]=e.rim(s,u),A=Math.max(-.3,t.height(f,h)),d=Math.min(1,Math.max(.42,t.room(f,h,A,.4)/3.1));t.paint.add(n[i],f,A-.1,h,.3,d,d,d,c,l),W0(t,n[i],f,A-.1,h,.3,d*.999)}for(const s of n)s.dispose();{const[s,u]=[-5.2,15.2],i=t.seat(s,u),c=Math.min(5,t.room(s,u,i));t.put(u0([r0(0,-.4,0),r0(.05,c*.5,0),r0(.02,c,0)],.09,.05,5),s,i,u,0,1,.03);const l=Dt(ma(9,2.6,1.05,11557428,14200944),16777215,1);t.paint.add(l,s+.05,i+c-.1,u,.25);const f=C0(l.clone());t.paint.add(f,s+.05,i+c-.1,u,.25),l.dispose(),f.dispose()}const o=[4,9].map(s=>Dt(Lo(s),new W(.93,.66,.3)));[[74,-.5,1.2,.6],[90,-.7,1,.45],[60,-.8,1,.45],[4,-.8,.9,.45]].forEach(([s,u,i,c],l)=>{const[f,h]=e.rim(s,u),A=t.height(f,h);A>-.6&&t.paint.add(o[l%2],f,A,h,l*1.3,i,c,i*1.1)});for(const s of o)s.dispose();const r=[3,7].map(s=>Dt(va(s,18),13672560,.8));[[8,.3,1.5],[2,.5,1.1],[92,.3,1.5],[66,.2,1.1],[98,.7,1.2]].forEach(([s,u,i],c)=>{const[l,f]=e.rim(s,u);t.paint.add(r[c%2],l,Math.max(-.4,t.height(l,f)),f,c,i)});for(const s of r)s.dispose();h0(t,e,[[0,1.4,.7],[94,.9,.6]],new W(1.14,.86,.5))}function Gr(t,e){const a=[3,5,8].map(y=>Dt(ha(y,12),5917254,1.05));[[-84,1.2,1.35,3.4],[-72,2.2,1.5,4.4],[-100,.9,1,1.9],[-6,1.5,1.2,2.6],[104,1.2,1.1,1.8],[-112,.7,.8,1]].forEach(([y,M,I,D],m)=>{const[z,S]=e.rim(y,M),w=t.seat(z,S,1.4),b=Math.min(D,t.room(z,S,w,1));b<.3||(t.hewn.add(a[m%3],z,w-.3,S,m*1.1,I,b+.3,I),W0(t,a[m%3],z,w-.3,S,m*1.1,I))});for(const y of a)y.dispose();const n=[2,6].map(y=>Dt(Vs(y,3),new W(3.4,1.05,.2)));[[-60,-1.6,1,.5],[-88,-1.2,.9,1.4],[-30,-2,.8,2.1],[-104,-.7,.7,.2],[-14,-.8,.7,.9]].forEach(([y,M,I,D],m)=>{const[z,S]=e.rim(y,M);t.glow.add(n[m%2],z,.03,S,D,I*1.1,1,I*1.5)});for(const y of n)y.dispose();const o=[on("round"),on("long")],r=pa(3.4,1);for(const[y,M,I]of[[-96,-.3,.3],[-2,.5,2.7]]){const[D,m]=e.rim(y,M),z=Math.min(1,t.room(D,m,0,1)/3.6);if(!(z<.5)){t.paint.add(r.wood,D,0,m,I,z,z,z,0,0,8010800),t.paint.add(r.stone,D,0,m,I,z,z,z,0,0,6970456),W0(t,r.wood,D,0,m,I,z);for(const S of r.hooks)t.glow.add(o[0],D+S.x*Math.cos(I)*z,S.y*z,m-S.x*Math.sin(I)*z,0,z*1.15);t.b.circle(D,m,.45),t.b.anchor(D,2.2,m,16742952,22,9,.35)}}for(const y of[r.wood,r.stone])y.dispose();const s=7,u=xe(dt([new $e(.42,.3,.86,6,2,!0)]),(y,M,I,D,m,z,S)=>S.setRGB(2.6-M*1.6,1.15-M*1.1,.3-M*.3)),i=xe(dt([new K0(.42,6).rotateX(-Math.PI/2).translate(0,.43,0)]),(y,M,I,D,m,z,S)=>S.setRGB(1.5,.5,.12)),c=new Eo(t.b.track(dt([u,i])),t.b.glow({side:ne}),s);c.frustumCulled=!1,t.b.group.add(c);const[l,f]=e.rim(-62,3.2),h=new ge;t.b.updaters.push((y,M,I)=>{if(c.visible=Math.hypot(I.x-e.cx,I.z-e.cz)<26,!!c.visible){for(let D=0;D<s;D++){const m=(M*.035+D/s)%1,z=Math.min(1,m*6,(1-m)*5)*(.75+D%3*.3);c.setMatrixAt(D,h.makeScale(z,z,z).setPosition(l+Math.sin(D*2.4)*4.6+Math.sin(M*.3+D)*.5-m*1.5,-3+m*9.5,f-1+Math.cos(D*1.7)*2.6))}c.instanceMatrix.needsUpdate=!0}});for(const y of o)y.dispose();const[A,d]=e.rim(-80,2),k=Math.min(4.6,t.room(A,d,0));t.put(Dt(js(4,k),16777215,1.2),A,t.seat(A,d),d,.6,1,.025),h0(t,e,[[-118,.6,.7],[-64,1,.7],[2,1,.7],[96,.6,.6]],new W(.42,.34,.32))}function Fr(t,e){const a=[],n=e/(t+.8);for(let o=0;o<t;o++){const r=e*(.2-.028*o),s=o*n;a.push(new oe(r*1.25,n*.72,r*1.25).translate(0,s+n*.36,0));const[u,i]=[r*.62,r*1.45],c=[];for(let f=0;f<4;f++){const[h,A]=[Math.cos(f*Math.PI/2),Math.sin(f*Math.PI/2)],d=(m,z,S)=>[m*h+S*A,s+z,-m*A+S*h],[k,y]=[d(-u,n*1.02,u),d(u,n*1.02,u)],[M,I,D]=[d(-i,n*.86,i),d(0,n*.66,i*.95),d(i,n*.86,i)];for(const m of[[k,M,I],[k,I,y],[y,I,D]])c.push(...m[0],...m[1],...m[2]);for(const m of[[k,I,M],[k,y,I],[y,D,I]])c.push(...m[0].map((z,S)=>z-(S===1?.05:0)),...m[1].map((z,S)=>z-(S===1?.05:0)),...m[2].map((z,S)=>z-(S===1?.05:0)))}const l=new ae;l.setAttribute("position",new yt(c,3)),l.computeVertexNormals(),a.push(l)}return a.push(new _o(e*.07,n*1.1,4).rotateY(Math.PI/4).translate(0,t*n+n*.5,0)),Lt(dt(a),16447210,4,.12,.08)}function $r(t,e){const a=(r,s,u,i,c)=>{const[l,f]=e.rim(r,s),h=t.seat(l,f,1.4),A=Math.min(i,t.room(l,f,h,1));A>1.2&&t.put(Fr(u,A),l,h-.1,f,c,1,.05)};a(-88,1.5,5,6,.35),a(2,2.6,4,3.4,.6),a(-104,.8,3,1.9,.1);const n=(r,s,u,i,c,l,f)=>{const[h,A]=e.rim(r,s),d=Dt(Rn(c),16777215,1.12),k=dt([d.clone(),C0(d)]);d.dispose(),t.put(k,h,Math.max(0,t.height(h,A))+l,A,i,u,0,f)};n(-86,-1.1,2.7,1.05,.38,.5,.05),n(-6,.5,2,.5,.45,.32,0),n(-118,.4,1.2,1.3,.4,.2,0),n(-22,3.6,2.4,1.2,.5,4.4,-.15);const o=Dt(Lo(14),new W(.76,.79,.88));[[-70,-.8,.9,.8],[-104,-.8,.8,.7],[0,-.7,.8,.7],[-112,-.6,.6,.5]].forEach(([r,s,u,i],c)=>{const[l,f]=e.rim(r,s);t.paint.add(o,l,Math.max(-.3,t.height(l,f)),f,c*.9,u,i,u*1.3)}),o.dispose()}const Ur="./";function J0(t,e,a=!1){const n=a?"-a.webp":".webp";if(!Ot)return t.track(_n(`summit/${e}${n}`,!0));const o=new Tn().load(`${Ur}assets/summit/${e}-m${n}`);return o.colorSpace=Z0,o.wrapS=o.wrapT=No,o.anisotropy=4,t.track({dispose:()=>o.dispose()}),o}const Jn=`#include <project_vertex>
  vec4 clW = vec4( transformed, 1.0 );
  #ifdef USE_INSTANCING
    clW = instanceMatrix * clW;
  #endif
  clW = modelMatrix * clW;
  vClPos = clW.xyz;`;function yo(t,e,a=!1,n=!1){const o="climb-rock-map";let r=t.kit.get(o);r||t.kit.set(o,r=J0(t,"climb-da"));const s=new V0({vertexColors:!0,roughness:.96,metalness:0,side:Ks}),u={tClRock:{value:r},uClMist:{value:new W(e.mist)}};return s.onBeforeCompile=i=>{Object.assign(i.uniforms,u),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
        // from the side that a face looks to; what looks up keeps only a breath of the picture
        vec3 side = a.x > a.z ? textureGrad( tClRock, p.zy, dx.zy, dy.zy ).rgb : textureGrad( tClRock, p.xy + 0.37, dx.xy, dy.xy ).rgb;
        vec3 top = textureGrad( tClRock, p.xz * 1.3, dx.xz * 1.3, dy.xz * 1.3 ).rgb;
        float up = smoothstep( 0.45, 0.9, n.y );
        vec3 paper = vec3( 0.80, 0.71, 0.56 ) * ( 0.72 + 0.5 * smoothstep( 0.12, 0.55, top.g ) );
        vec3 c = mix( side * 1.32, paper, up * 0.8 );
        // foot gold, shoulder ink blue, head paper
        float hi = 1.0 - smoothstep( -8.0, 62.0, vClPos.z );
        float mid = smoothstep( 74.0, 40.0, vClPos.z ) * ( 1.0 - smoothstep( 14.0, -22.0, vClPos.z ) );
        vec3 warm = vec3( 1.22, 0.86, 0.48 );
        vec3 cool = vec3( 0.88, 0.95, 1.06 );
        float l = dot( c, vec3( 0.3, 0.55, 0.15 ) );
        c = mix( c * mix( warm, cool, smoothstep( 78.0, 40.0, vClPos.z ) ), mix( vec3( l ), c, 0.45 ) * vec3( 1.26, 1.24, 1.2 ) + 0.05, hi * 0.85 );
        // ink wash: what turns from the late sun is blue-black, and the deeper a cliff goes the darker it is
        float turned = smoothstep( 0.42, -0.3, dot( n, vec3( -0.86, 0.3, 0.42 ) ) );
        float depth = smoothstep( 0.4, -5.5, vClPos.y );
        // (also a head that only leans a little: flat paper is left where a stone really looks up)
        float lean = smoothstep( 0.16, 0.86, sqrt( max( 0.0, 1.0 - n.y * n.y ) ) );
        float ink = lean * clamp( 0.32 + 0.5 * smoothstep( 0.1, 0.5, n.z ) + 0.62 * turned + 0.6 * depth + 0.24 * smoothstep( 2.4, 0.2, vClPos.y ), 0.0, 1.0 );
        c *= mix( vec3( 1.0 ), mix( vec3( 0.34, 0.31, 0.36 ), vec3( 0.27, 0.34, 0.48 ), smoothstep( 82.0, 52.0, vClPos.z ) ), ink * ( 0.86 + 0.28 * ( l - 0.5 ) ) );
        ${Ot?"":`// a few strokes of the broad brush across the big faces: the same picture, three times as large, only its darkest lines
        vec3 broad = n.y > 0.8 ? textureGrad( tClRock, p.xz * 0.36 + 0.4, dx.xz * 0.36, dy.xz * 0.36 ).rgb : a.x > a.z ? textureGrad( tClRock, p.zy * 0.31 + 0.21, dx.zy * 0.31, dy.zy * 0.31 ).rgb : textureGrad( tClRock, p.xy * 0.31 + 0.63, dx.xy * 0.31, dy.xy * 0.31 ).rgb;
        c *= mix( vec3( 1.0 ), vec3( 0.3, 0.34, 0.42 ), ( 1.0 - smoothstep( 0.05, 0.22, broad.g ) ) * ( 0.45 + 0.4 * lean ) );`}
        ${n?"c = vec3( 0.42 + 1.05 * dot( mix( side * 1.32, paper, up * 0.8 ), vec3( 0.3, 0.55, 0.15 ) ) );":""}
        diffuseColor.rgb *= c;
      }`).replace("#include <fog_fragment>",`#include <fog_fragment>
      // lost in the cloud a little above its face (the same slope as seaAt in summit.ts), so that no hard line is cut across the cliff
      float clSea = -3.0 - 10.5 * ( 1.0 - smoothstep( -34.0, 92.0, vClPos.z ) );
      // … and where the cloud is torn open a foot does not end in a cut, it goes grain by grain
      if ( fract( 52.9829189 * fract( dot( floor( gl_FragCoord.xy ), vec2( 0.06711056, 0.00583715 ) ) ) ) > smoothstep( clSea - 2.5, clSea - 0.1, vClPos.y ) ) discard;
      gl_FragColor.rgb = mix( gl_FragColor.rgb, uClMist, 0.8 * ( 1.0 - smoothstep( clSea - 0.4, 0.44 * clSea - 0.6, vClPos.y ) ) );`)},s.customProgramCacheKey=()=>`climb-rock${a?"-ink":n?"-hewn":""}`,t.track(s)}function Wr(t,e=.42){const a=J0(t,"climb-tranh",!0),n=new V0({map:a,vertexColors:!0,alphaTest:.5,side:ne,roughness:.9,metalness:0,emissive:16777215,emissiveMap:a,emissiveIntensity:e}),o={value:0};return t.updaters.push((r,s)=>{o.value=s}),n.onBeforeCompile=r=>{r.uniforms.uClTime=o,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
uniform float uClTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      transformed += normal * color.b * ( sin( uClTime * 1.1 + position.x * 0.9 + position.y * 0.7 ) * 0.22 + sin( uClTime * 2.3 - position.y * 1.9 + position.z ) * 0.08 );`),r.fragmentShader=r.fragmentShader.replace("#include <color_fragment>","diffuseColor.rgb *= vColor.r;").replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance *= vColor.r;`)},n.customProgramCacheKey=()=>"climb-paper",t.track(n)}const Xt={W:1536,H:1152,K:384,P:32,N:320};function Yr(t,e,a,n,o){const r=[],s=[],u=[],i=[],[c,l]=[new st,new st],f=(D,m)=>{let z=0;return e.forEach((S,w)=>{Math.hypot(S.cx-D,S.cz-m)<Math.hypot(e[z].cx-D,e[z].cz-m)&&(z=w)}),z},h=[];for(const[D,m]of e.entries()){const z=r.length/3,[S,w]=[Math.floor((m.x0-o.x0)/o.sx),Math.ceil((m.x1-o.x0)/o.sx)],[b,v]=[Math.floor((m.z0-o.z0)/o.sz),Math.ceil((m.z1-o.z0)/o.sz)],x=(P,O)=>{const[R,F]=[o.x0+P*o.sx,o.z0+O*o.sz];return[R,o.y(R,F),F]};for(let P=b;P<v;P++)for(let O=S;O<w;O++){const[R,F,$,ct]=[x(O,P),x(O,P+1),x(O+1,P+1),x(O+1,P)];if(!(Math.max(m.reach(R[0],R[2]),m.reach(F[0],F[2]),m.reach($[0],$[2]),m.reach(ct[0],ct[2]))<-2.4))for(const[it,nt,q]of[[R,F,ct],[F,$,ct]]){c.set(nt[0]-it[0],nt[1]-it[1],nt[2]-it[2]),l.set(q[0]-it[0],q[1]-it[1],q[2]-it[2]);const ut=c.cross(l).normalize(),ft=U=>{r.push(U[0],U[1]+.012,U[2]),s.push(ut.x,ut.y,ut.z),u.push(...m.at(U[0],U[2])),i.push(m.land,m.reach(U[0],U[2]),m.ink,0)};if(Math.min(m.reach(it[0],it[2]),m.reach(nt[0],nt[2]),m.reach(q[0],q[2]))>1.8){for(const U of[it,nt,q])ft(U);continue}const St=(U,tt)=>[(U[0]+tt[0])/2,(U[1]+tt[1])/2,(U[2]+tt[2])/2],[B,L,G]=[St(it,nt),St(nt,q),St(q,it)];for(const U of[it,B,G,B,nt,L,G,L,q,B,L,G])ft(U)}}for(const P of a)f(P.x,P.z)===D&&A(P);for(const P of n)f(...P.line[P.line.length>>1])===D&&d(P);const g=new Qs;for(let P=z;P<r.length/3;P++)g.expandByPoint(new i0(r[P*3],r[P*3+2]));h.push({from:z,to:r.length/3,box:g})}function A(D){const m=D.k<3?[Xt.K+12,2*Xt.K+4+D.k*128,740,120]:[3*Xt.K+4+(D.k-3)%2*192,2*Xt.K+4+(D.k-3>>1)*192,184,184],[z,S]=[Math.cos(D.ry),Math.sin(D.ry)],w=(b,v)=>{const[x,g]=[(b-.5)*D.l,(v-.5)*D.w];r.push(D.x+x*z+g*S,.02,D.z-x*S+g*z),s.push(0,1,0),u.push((m[0]+b*m[2])/Xt.W,1-(m[1]+v*m[3])/Xt.H),i.push(8,1,D.a,0)};w(0,0),w(0,1),w(1,1),w(0,0),w(1,1),w(1,0)}function d(D){const m=D.line.length-1,z=S=>{const[w,b]=[D.line[Math.max(0,S-1)],D.line[Math.min(m,S+1)]],v=Math.hypot(b[0]-w[0],b[1]-w[1])||1,x=D.w(S/m)/2,[g,P]=[-(b[1]-w[1])/v*x,(b[0]-w[0])/v*x];return[D.line[S][0]-g,D.line[S][1]-P,D.line[S][0]+g,D.line[S][1]+P]};for(let S=0;S<m;S++){const[w,b]=[z(S),z(S+1)];for(const[v,x,g]of[[w,0,S],[w,1,S],[b,1,S+1],[w,0,S],[b,1,S+1],[b,0,S+1]])r.push(v[x*2],.024,v[x*2+1]),s.push(0,1,0),u.push((Xt.K+12+g/m*740)/Xt.W,1-(2*Xt.K+4+D.k*128+x*120)/Xt.H),i.push(8,1,D.a,0)}}const k=new ae;k.setAttribute("position",new yt(r,3)),k.setAttribute("normal",new yt(s,3)),k.setAttribute("uv",new yt(u,2)),k.setAttribute("aSpill",new yt(i,4));const y=new V0({roughness:.93,metalness:0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-3}),M=J0(t,"climb-dat");y.onBeforeCompile=D=>{D.uniforms.tClGround={value:M},D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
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
      const vec2 CL_SIZE = vec2( ${Xt.W}.0, ${Xt.H}.0 );
      vec3 clTile( vec2 cell, vec2 q ) {
        vec2 px = cell * ${Xt.K}.0 + ${Xt.P}.0 + fract( q ) * ${Xt.N}.0;
        vec2 dx = dFdx( q ) * ${Xt.N}.0 / CL_SIZE; vec2 dy = dFdy( q ) * ${Xt.N}.0 / CL_SIZE;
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
          // (drifts are long: snow and sand are laid larger than stones and leaves)
          vec3 c = clTile( cell, vClUv * ( land == 3.0 || land == 5.0 ? 0.105 : 0.19 ) );
          if ( land == 3.0 ) c = mix( vec3( 0.72, 0.78, 0.9 ), c, 0.5 );
          float cover = smoothstep( -0.03, 0.13, e );
          // the wash dries darker at its rim and runs on, paler, into the paper
          c *= mix( 0.78, 1.0, smoothstep( 0.0, 0.45, e ) );
          float wash = smoothstep( -1.5, 0.05, e ) * 0.5 * ( 0.4 + 0.6 * g2.g );
          float dry = smoothstep( 0.52, 0.66, g.r * 0.72 + g2.b * 0.28 ) * smoothstep( -1.7, -0.5, e ) * ( 1.0 - smoothstep( 0.15, 1.1, e ) ) * vSpill.z;
          float al = max( cover, wash );
          c = mix( c, INK, dry );
          diffuseColor = vec4( c, max( al, dry * 0.94 ) );
          if ( land > 5.5 && land < 6.5 ) clFire = c * vec3( 1.0, 0.62, 0.35 ) * smoothstep( 0.16, 0.75, c.r - c.b * 1.5 ) * cover * 1.25;
        }
      }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += clFire;`)},y.customProgramCacheKey=()=>"climb-spill",t.track(y);const I=new Vt(t.track(k),y);return I.receiveShadow=!0,I.renderOrder=-4,I.name="climb-spill",t.group.add(I),t.updaters.push((D,m,z)=>{let[S,w]=[0,0];for(const b of h)b.box.min.y<z.z+15&&b.box.max.y>z.z-25&&b.box.min.x<z.x+30&&b.box.max.x>z.x-30&&(w||(S=b.from),w=b.to);k.setDrawRange(S,w-S),I.visible=w>S}),I}function Zr(t,e){const[a,n]=[150,84.4],o=new jt(a,n,1,1),r=J0(t,"climb-duoi"),s=new Y0({map:r,fog:!1,color:new W(1,.97,.92)}),u={value:new ie(...new W(e).toArray(),.3)};s.onBeforeCompile=h=>{h.uniforms.uClHaze=u,h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
uniform vec4 uClHaze;`).replace("#include <map_fragment>",`#include <map_fragment>
      vec2 clE = min( vMapUv, 1.0 - vMapUv );
      diffuseColor.rgb = mix( pow( diffuseColor.rgb, vec3( 1.4 ) ), uClHaze.rgb, max( uClHaze.a, 1.0 - smoothstep( 0.0, 0.1, min( clE.x, clE.y ) ) ) );`)},s.customProgramCacheKey=()=>"climb-below",t.track(s);const i=new Vt(t.track(o),s);i.name="climb-below",i.renderOrder=-9,i.frustumCulled=!1;const c=new st(0,-27,-21).normalize();i.quaternion.setFromUnitVectors(new st(0,0,1),c.clone().negate());const l=62,f=new st(0,-c.z,c.y);return t.group.add(i),t.updaters.push((h,A,d)=>{const k=Math.min(1,Math.max(0,(92-d.z)/116));i.visible=d.z>-37,i.position.copy(f).multiplyScalar((.5-k)*25).addScaledVector(c,l),i.position.x=d.x*.72+Math.sin(A*.02)*.6,i.position.z+=d.z,u.value.w=.16-.1*k}),i}function a0(t,e){const a=Math.max(Z(11,5,Math.hypot(t-13,(e+11)*1.2)),Z(11,5,Math.hypot(t+29,(e+13)*1.3))),n=Gt(t*.045,e*.045,611,3)+.3*a;return Math.min(1,Math.max(0,(n-.27)*6))}function Vr(t){const e=t.material;if(!e.isShaderMaterial)return;const a="float alpha = smoothstep(-0.4, 2.6, vEdge + (h - 0.5) * 5.0);";e.fragmentShader.includes(a)&&(e.fragmentShader=e.fragmentShader.replace(a,`${a}
    float bank = fract(-(vP.z + vP.x * 0.24 + sin(vP.x * 0.11) * 2.6) / 17.0 + (c.r - 0.5) * 0.75 + (a.r - 0.5) * 0.3);
    float here = smoothstep(-42.0, -29.0, vP.z);
    float foot = smoothstep(0.02, 0.5, bank);
    float crest = smoothstep(0.55, 0.93, bank) * (1.0 - smoothstep(0.955, 1.0, bank));
    float over = smoothstep(0.955, 1.0, bank);
    vec3 inkwash = col * vec3(0.6, 0.76, 0.82);
    col = mix(col, mix(mix(inkwash, col, foot), inkwash, over) + uLight * vec3(0.15, 0.1, 0.02) * crest, here);
    alpha *= 1.0 - here * smoothstep(3.0, 8.0, vEdge) * 0.72 * max(1.0 - foot, over);`))}const Tt=(t=0,e=0,a=0)=>new st(t,e,a);function jr(t,e){Cr(t),Jr(t),tc(t),ec(t),oc(t),nc(t),sc(t),ac(t),Qr(t),rc(t,e),cc(t),ic(t),lc(t),Kr(t)}function Kr(t){const{paper:e,wood:a,line:n,rock:o,leaf:r}=t.high,s=[...e.build(t.b,t.sheets),...a.build(t.b,t.wood),...o.build(t.b,t.stone,{cast:!1}),...r.build(t.b,t.needles,{cast:!1}),...n.build(t.b,t.lines,{cast:!1,receive:!1})];for(const u of s)u.name="climb-high";t.b.updaters.push((u,i,c)=>{const l=Z(-33,-37.5,c.z);for(const f of s)f.position.y=-15*l,f.visible=l<1&&c.z<9})}function Qr(t){const[e,a]=[l0.x+3.4,l0.z-1],n=dt([new $e(.85,1.12,.42,9).translate(0,.2,0),new oe(1.16,1.75,.36,3,4,1).translate(0,1.2,0),new $e(.58,.58,.36,12).rotateX(Math.PI/2).translate(0,2.08,0)]),o=xe(Hn(n,.6),(s,u,i,c,l,f,h)=>h.setScalar((.5+.5*Z(.2,1.5,u))*(.86+.14*l)*(.9+.2*Gt(s*3+i,u*2.4,91,2)))),r=o.getAttribute("position");for(let s=0;s<r.count;s++){const[u,i]=[r.getX(s),r.getY(s)],c=Z(2,2.7,i)*Z(.05,.5,u)*.12;r.setXYZ(s,u*(1+(.1*Le(Math.round(u*9),Math.round(i*9),5)-.02)*Z(.5,0,i)),i*.86-c,r.getZ(s))}o.computeVertexNormals(),t.put(o,e,0,a,0,1.02,.045,0,0,t.hewn),t.marks.push({k:1,x:e-.4,z:a+1.7,ry:.25,l:2.6,w:.5,a:.8})}function Cr(t){const e=[1,2,3,4].map(u=>Pr(u,.1)),a=[1,2,3].map(u=>Sr(u)),n=t.leaf(q0(71,we.grass,.42,.8)),o=new W(1.6,1.75,.85),r=new W;let s=0;for(const u of t.L.segments){const i=Math.hypot(u.bx-u.ax,u.bz-u.az),[c,l]=[(u.bx-u.ax)/i,(u.bz-u.az)/i],f=Math.atan2(c,l);for(let h=0;h<i;h+=t.blank(u.az+l*h)<Dn?1.16:1.42){const[A,d]=[u.ax+c*h,u.az+l*h];s++;const k=t.blank(d);if(t.L.clearings.some(D=>Math.hypot(A-D.x,d-D.z)<D.r*.66)||Math.hypot(A-V.x,d-V.z)<V.r+1.6||p0(A,d))continue;if(k<Dn){const D=w=>Le(s*11,w,7),m=2+Math.floor(D(1)*2.6);let z=-2.35-D(2)*.5;const S=2.35+D(3)*.5;for(let w=0;w<m;w++){const b=w===m-1?S-z:(S-z)/(m-w)*(.72+Le(s*11+w,5,7)*.56),v=$=>Le(s*11+w,$,13),[x,g]=[z+b/2,v(1)<.16];z+=b+.05;const P=($,ct)=>[A+l*$+c*ct,d-c*$+l*ct];if(v(2)<.09){for(const $ of[-.3,.35])n.add(...(ct=>[ct[0],0,ct[1]])(P(x+$,$)),v(3)*gt,.9,.75,.9,o);continue}const O=Dt(e[(w+s)%4].clone(),r.setRGB(.66,.5,.31).multiplyScalar(.72+v(4)*.5));O.scale(g?b*.6:b,2.1,g?.7:1.02);const[R,F]=P(g?x-b*.18:x,(v(5)-.5)*.1);t.put(O,R,.01-v(6)*.07,F,f+(v(7)-.5)*(g?.3:.05),1,.03,.13,(v(8)-.5)*.05,t.hewn),v(9)<.34&&n.add(...($=>[$[0],0,$[1]])(P(x+(v(10)-.5)*b,-.58)),v(3)*gt,.75,.6,.75,o)}continue}const y=Z(.3,.95,k)*.75;let M=-2.1+(Le(s,3,5)-.5)*.7,I=0;for(;M<1.75;){I++;const D=g=>Le(s*7+I,g,5),m=D(11)<y,z=m?1.9:1.15+D(1)*1.1,[S,w]=[M+z/2,(D(2)-.5)*.34];if(M+=z+.1+D(4)*.22,D(5)<.08)continue;const[b,v]=[A+l*S+c*w,d-c*S+l*w];if(t.L.sdf(b,v)>-.45)continue;const x=f+(D(6)-.5)*.2;if(m){const g=a[Math.floor(D(7)*3)],P=.94+D(8)*.12;t.paint.add(g.block,b,.02,v,x,P),t.paper.add(g.leaves,b,.02,v,x,P)}else{const g=Dt(e[I%4].clone(),new W(.5,.48,.41).multiplyScalar(.8+D(9)*.4));g.scale(z,1.3,.72+D(10)*.3),t.put(g,b,.015,v,x,1,.035,0,0,t.hewn)}}}}for(const u of e)u.dispose();for(const u of a)u.block.dispose(),u.leaves.dispose()}const De={x:15.4,z:54.2},Dn=.2;function Go(t,e,a=.5){const n=Math.hypot(e.x-t.x,e.z-t.z),[o,r]=[(e.x-t.x)/n,(e.z-t.z)/n],[s,u]=[t.x+(e.x-t.x)*a,t.z+(e.z-t.z)*a];return{x:s,z:u,ux:o,uz:r,at:(i,c)=>[s-r*i+o*c,u+o*i+r*c]}}function Jr(t){const e=Go(Xn,se[0],.5),a=12036236,[n,o]=e.at(-4.9,-.2),[r,s]=e.at(4.7,.2),u=Math.min(5.4,t.room(n,o,0,1.2)),i=.55,c=t.seat(n,o,1.4);t.put(U0(5,1.5,u,1.3,.75,.5,()=>!0,a),n,c-.3,o,i,1,.055,0,0,t.hewn);const l=dt([new oe(3.3,.5,1.1).translate(.75,0,0),new oe(2.5,.36,1.5).translate(.35,.43,0),new oe(1.9,.24,1.9).translate(0,.73,0)]);t.put(Lt(l,a,6,0,.35),n,c-.1+u,o,i,1,.055,0,0,t.hewn);const f=t.seat(r,s,1.4),h=Math.min(1.5,t.room(r,s,0,.6));t.put(U0(9,1.5,1.8,1.3,.75,.4,(k,y)=>y<h*(.7+.3*Math.sin(k*4)),a),r,f-.3,s,i,1,.05,0,0,t.hewn);const[A,d]=e.at(6,2.4);t.put(Lt(new oe(2.6,.5,1),a,7,.2,.35),A,Math.max(-.4,t.height(A,d))+.1,d,1.2,1,.05,.12,.2,t.hewn)}function tc(t){const[e,a]=[-27.2,-7.8],[n,o]=[-21.6,-12.8],r=Math.min(5.6,t.room(e,a,0,1),t.room(n,o,0,1)),[s,u]=[Tt(e,r,a),Tt(n,r+.3,o)];for(const c of[s,u]){const l=t.seat(c.x,c.z,1);t.put(Ro(Tt(c.x,l-.5,c.z),Tt(c.x+.25,c.y+.5,c.z-.2),.16,c===s?3:8),0,0,0,0,1,.045),t.put(qo(Tt(c.x+.22,c.y,c.z-.18),.16,3,1),0,0,0,0,1,.02)}t.paint.push(Lt(En(s.x+.2,s.y,s.z,u.x+.2,u.y,u.z,.55,.05,10),13081178,2,0),s.z);const i=Tt();for(const[c,l]of[[0,.2],[1,.5],[2,.8]]){Cs(s.x+.2,s.y,s.z,u.x+.2,u.y,u.z,.55,l,i);const f=[5,5.6,4.8][c],h=new jt(1.35,f,3,9),A=h.getAttribute("position");for(let y=0;y<A.count;y++)A.setZ(y,.12*Math.sin(A.getY(y)*1.6+c*2)-.1);h.computeVertexNormals();const d=h.getAttribute("uv");for(let y=0;y<d.count;y++)d.setXY(y,1-d.getX(y),d.getY(y));const k=Ye(h,We.scroll(c),()=>1,(y,M)=>(1-M)*.8,!0);k.rotateX(-.12).rotateY(.35).translate(i.x,i.y-f/2-.05,i.z),t.paper.push(k,i.z),t.put(u0([Tt(-.8,0,0),Tt(0,.02,0),Tt(.8,0,0)],.06,.06,5),i.x,i.y-.05,i.z,.35,1,.025)}}const In=[[[[-.45,.45],[-.2,.46],[.08,.44]],.05],[[[.2,.45],[.34,.44],[.45,.45]],.04],[[[-.45,.42],[-.46,.1],[-.44,-.16]],.05],[[[-.45,-.28],[-.45,-.38],[-.43,-.45]],.04],[[[-.38,-.45],[0,-.44],[.3,-.46]],.05],[[[.45,.38],[.44,.1],[.46,-.22]],.05],[[[-.37,.27],[-.24,.37],[-.08,.29]],.07],[[[-.27,.24],[-.2,.2],[-.11,.19]],.05],[[[-.33,.17],[-.24,.09],[-.31,.02]],.07],[[[-.17,.1],[-.12,.05],[-.06,.08]],.06],[[[.05,.33],[.15,.38],[.23,.29]],.07],[[[.23,.29],[.29,.2],[.36,.25]],.06],[[[.07,.2],[.17,.23],[.19,.11]],.06],[[[.33,.37],[.38,.34],[.36,.3]],.06],[[[.07,.03],[.22,.02],[.36,.11]],.07],[[[-.36,-.08],[-.22,-.03],[-.09,-.1]],.07],[[[-.31,-.15],[-.34,-.28],[-.23,-.37]],.07],[[[-.18,-.1],[-.13,-.23],[-.21,-.29]],.06],[[[-.06,-.17],[-.04,-.29],[-.11,-.38]],.07],[[[.08,-.09],[.05,-.23],[.12,-.37]],.07],[[[.17,-.06],[.27,-.1],[.36,-.05]],.06],[[[.19,-.15],[.26,-.23],[.17,-.31]],.06],[[[.35,-.14],[.37,-.27],[.29,-.37]],.07]];function ec(t){const{x:e,z:a}=De,n=t.seat(e,a,2.2),o=Math.min(3.2,t.room(e,a,n,1.8)),r=new oe(o,o*.95,o,6,6,6),s=r.getAttribute("position");for(let m=0;m<s.count;m++){const z=new st(s.getX(m)/o,s.getY(m)/(o*.95),s.getZ(m)/o),[,S,w]=[Math.abs(z.x),Math.abs(z.y),Math.abs(z.z)].sort((g,P)=>g-P),b=Z(.3,.5,S)*Z(.3,.5,w),v=Z(.5,.72,Gt(z.x*5+z.y*3.1+9,z.z*5-z.y*3.7+4,417,2));z.multiplyScalar(1-b*(.035+.2*v));const x=1-.16*Z(.1,-.5,z.z);s.setXYZ(m,z.x*o*x,z.y*o*.95*x,z.z*o)}const u=new W(11020826),i=new W(13208176),c=new W(6034445),l=m=>xe(Hn(m,.7),(z,S,w,b,v,x,g)=>{const[,P,O]=[Math.abs(z),Math.abs(S),Math.abs(w)].sort(($,ct)=>$-ct),R=Z(.4,.5,P/o)*Z(.4,.5,O/o),F=Gt(z*1.3+S*.9+3,w*1.3-S*1.1+7,431,3);g.copy(u).lerp(c,.75*Z(.1*o,-.5*o,S)+.3*Z(.55,.35,F)).lerp(i,Math.min(.8,R*.55+Z(.58,.72,F)*.5)),g.multiplyScalar(.85+.25*Math.max(0,v))}),f=new To(o*.2,o*.085,5,9,Math.PI).scale(1.15,1.2,1.5).rotateX(-Math.PI/2).translate(0,0,-o*.46),h=dt([l(r),l(f)]);t.put(h,e,n+o*.16,a,.35,1,.05,-.3,-.16,t.hewn);const A=[];for(const[m,z]of In)for(const S of[!0,!1]){const w=Ue(m.map(([v,x])=>[v*o*.84+(S?.03:0),x*o*.8-(S?.035:0)]),z*o*(S?1:1.05));w.translate(0,-.03*o,o/2+(S?.012:.022));const b=w.getAttribute("normal");for(let v=0;v<b.count;v++)b.setXYZ(v,0,0,1);A.push(xe(w,(v,x,g,P,O,R,F)=>F.set(S?14722184:3935240)))}const d=dt(A);t.hewn.add(d,e,n+o*.16,a,.35,1,1,1,-.3,-.16),d.dispose();const[k,y]=[.62,.78];let M=1.5;for(;M<6&&t.L.sdf(e+k*M,a+y*M)>-.8;)M+=.1;const I=In.filter((m,z)=>z%7!==4).map(([m,z])=>Ue(m.map(([S,w])=>[-S*o*.8,w*o*.8]),z*o*.9)),D=dt(I).rotateX(-Math.PI/2).rotateY(.5).translate(e+k*M,.035,a+y*M);t.ink.push(xe(D,(m,z,S,w,b,v,x)=>x.set(9322544).lerp(i,.55*Z(.4,.65,Gt(m*1.7,S*1.7,433,2)))),a);for(const[m,z,S]of[[1.2,2.6,1.2],[2.4,3.2,.8]])t.marks.push({k:3,x:e+m,z:a+z,ry:1,l:S*1.6,w:S*1.6,a:.8})}function oc(t){const[e,a]=[8.9,-23.6],n=t.seat(e,a,2.4),o=Math.min(10.5,t.room(e,a,0,1)),r=new $e(.34,.42,o*.66,9,4).translate(0,o*.62,0),s=[Lt(r,8138530,3,0,.45)];for(const[A,d]of[[.33,.52],[.9,.44],[.94,.36]])s.push(Lt(new $e(d,d,o*.035,9).translate(0,o*A,0),13936208,4,0,.3));s.push(Lt(new To(.2,.05,4,8).translate(0,o*.98,0),13081178,5,0)),t.put(dt(s),e,n-.4,a,.4,1,.06,-.1,.24);const u=new Js([[.05,-.25],[.95,.02],[.92,.5],[.66,1.3],[.44,2.2],[.4,3]].map(([A,d])=>new i0(A,d*o/9)),11),i=u.getAttribute("position");for(let A=0;A<i.count;A++){const d=Math.atan2(i.getZ(A),i.getX(A)),k=1+.13*Math.sin(d*7)*Z(1.6,.2,i.getY(A));i.setXYZ(A,i.getX(A)*k,i.getY(A),i.getZ(A)*k)}u.computeVertexNormals(),t.put(Lt(u,1381916,6,0,.9),e,n-.4,a,.4,1,0,-.1,.24),t.marks.push({k:4,x:e-2.9,z:a+.4,ry:.4,l:4.6,w:4.4,a:1});const c=new Se([Tt(e-1.6,0,a+.2),Tt(5,0,-21.4),Tt(1.2,0,-21.7),Tt(-.9,0,-25),Tt(.5,0,-28.6),Tt(-.2,0,-33.4)]);t.sweeps.push({k:2,a:.94,line:c.getPoints(44).map(A=>[A.x,A.z]),w:A=>1.9*(.35+.65*Math.sin(Math.PI*Math.min(1,.12+A*.8)))});const l=[],f=t.seaAt(a)-1;for(let A=0;A<6;A++){const[d,k]=[.62+t.rng()*.3,-1.5+A*.55+t.rng()*.25],y=f*(.45+t.rng()*.55);let M=null;for(let I=0;I<=7;I++){const D=I/7,m=d*(I?1:.3)*(1-.88*Math.sqrt(D))*(.75+.5*t.rng()),z=1.3+.7*Math.abs(Math.sin(A*2.1)),S=[k-m/2,.15+(y-.15)*D*D,z+Math.sqrt(D)*1.9,k+m/2,.15+(y-.15)*D*D,z+Math.sqrt(D)*1.9];M&&l.push(M[0],M[1],M[2],S[0],S[1],S[2],S[3],S[4],S[5],M[0],M[1],M[2],S[3],S[4],S[5],M[3],M[4],M[5]),M=S}}const h=new ae;h.setAttribute("position",new yt(l,3)),h.computeVertexNormals(),t.paint.push(Lt(dt([h]),1052950,2,0,.6).translate(e,0,a),a)}function nc(t){const e=Go(se[4],se[5],.5),[a,n]=e.at(-6,.4),o=t.seat(a,n,2.6),r=new ta,[s,u]=[2.5,1.7];for(let d=0;d<=24;d++){const k=d/24*gt,y=Math.pow(Math.pow(Math.abs(Math.cos(k)),4)+Math.pow(Math.abs(Math.sin(k)),4),-.25);d?r.lineTo(Math.cos(k)*s*y,Math.sin(k)*u*y):r.moveTo(s*y,0)}const i=new ea;for(let d=0;d<=20;d++){const k=d/20*gt,y=.25+Math.cos(k)*1.75,M=Math.sin(k)*1.12;d?i.lineTo(y,M):i.moveTo(y,M)}r.holes.push(i);const c=new oa(r,{depth:.6,bevelEnabled:!0,bevelSize:.1,bevelThickness:.1,bevelSegments:1,curveSegments:1}).rotateX(-Math.PI/2);t.put(Lt(c,5659758,5,.2,.5),a,o-.1,n,.42,1,.06,0,0,t.hewn);const l=new K0(1,20).rotateX(-Math.PI/2).scale(1.78,1,1.15);t.paint.add(Lt(l,460812,2,0,0),a+.25*Math.cos(.42),o+.34,n-.25*Math.sin(.42),.42),l.dispose();const f=Ue([[-1,0],[0,.12],[1,0]],.09);f.rotateX(-Math.PI/2).rotateY(.6).translate(a+.1,o+.37,n-.3),t.inked(f,.75,n);const[h,A]=e.at(-2.2,1.6);t.marks.push({k:5,x:h,z:A,ry:.3,l:3,w:3,a:.95},{k:1,x:h+1,z:A-1.6,ry:.5,l:4.4,w:.9,a:.85})}const Et=Go(se[5],se[6],.52),ts=4.6;function p0(t,e,a=0){const[n,o]=[t-Et.x,e-Et.z];return Math.abs(n*Et.ux+o*Et.uz)<ts+a&&Math.abs(n*Et.uz-o*Et.ux)<7}function sc(t){const[e,a]=[9.4,ts*2+3.2];for(let n=0;n<2;n++){const o=new jt(e,a/2+.5,14,8).rotateX(-Math.PI/2),r=o.getAttribute("position");for(let u=0;u<r.count;u++){const[i,c]=[r.getX(u),r.getZ(u)+(n?1:-1)*(a/4)],l=Math.abs(i)/(e/2),[f,h]=[Et.x-Et.uz*i+Et.ux*c,Et.z+Et.ux*i+Et.uz*c],A=Math.max(0,t.L.sdf(f,h));r.setXYZ(u,i,.018+n*.012-Math.min(1.6,.55*A*A)+.05*Math.sin(c*1.3)*Z(.8,1,l),c)}o.computeVertexNormals();const s=Ye(o,We.page,(u,i)=>.98-.12*Math.pow(Math.abs(u-.5)*2,4)-.1*Math.pow(Math.abs(i-.5)*2,6),()=>0);s.rotateY(Math.atan2(Et.ux,Et.uz)).translate(Et.x,0,Et.z),t.paper.push(s,Et.z)}for(const n of[-1,1]){const[o,r]=Et.at(0,n*(a/2-.1)),s=Tt(-Et.uz,0,Et.ux),[u,i]=[s.clone().multiplyScalar(-e/2+.2),s.clone().multiplyScalar(-e/2+1.5)],[c,l]=[s.clone().multiplyScalar(e/2-1.5),s.clone().multiplyScalar(e/2-.2)];for(const[f,h]of[[u,i],[c,l]])t.put(Lt(u0([f,f.clone().lerp(h,.5),h],.2,.2,7),7025702,3,0,.3),o,.1,r,0,1,.045)}}function ac(t){const e=l0.z-7.6,[a,n]=[3.6,7.6],{paper:o,wood:r,line:s}=t.high,u=(y,M)=>{s.push(Io(y,M),0),r.push(y,0)};for(const y of[-1,1]){const M=new jt(a,n,12,14),I=M.getAttribute("position"),D=M.getAttribute("uv");for(let b=0;b<I.count;b++){const v=I.getY(b)/n+.5,x=(I.getX(b)/a+.5)*(y<0?1:-1)+(y<0?0:1),g=1-(.1+.32*v+.16*(Gt(v*5,3.3,77,3)-.5)+.05*Math.sin(v*31))*1,P=x*g*a;I.setXYZ(b,y*(a/2+.05-P),v*n,.35*Math.sin(x*2.6)*Math.sin(v*3)+.6*Math.pow(x,3)*(.4+v)),D.setXY(b,y<0?x*g*.5:1-x*g*.5,v)}if(M.computeVertexNormals(),y>0){const b=M.index;for(let v=0;v<b.count;v+=3){const x=b.getX(v+1);b.setX(v+1,b.getX(v+2)),b.setX(v+2,x)}M.computeVertexNormals()}const m=Ye(M,We.page,()=>1,(b,v)=>.25*v),z=y*5.05,S=Math.min(0,t.seat(z+y*1.6,e,1.1));m.rotateX(-.16).rotateY(-y*.3).translate(z,.15,e),o.push(m,0);const w=y*6.65;u(Ro(Tt(w,S-.6,e+.35),Tt(w+y*.25,n+.9,e-.95),.24,60+y),.055);for(const b of[.35,.86])u(qo(Tt(w+y*.25*b,S+n*b+.3,e+.3-1.15*b),.24,3,b>.5?1.6:0),.02)}const i=13,c=Ye(new jt(1.15,1.6,3,4).rotateX(-1.2),We.leaf(2),()=>1,(y,M)=>.5*M),l=new Eo(t.b.track(c),t.sheets,i);l.frustumCulled=!1,t.b.group.add(l);const[f,h,A,d,k]=[new ge,new A0,new j0,Tt(),Tt()];t.b.updaters.push((y,M,I)=>{const D=Z(-33,-37.5,I.z);if(l.visible=I.z<-2&&D<1,!!l.visible){for(let m=0;m<i;m++){const z=(M*(.075+m%4*.012)+m*.377)%1,S=m*2.4+z*5,w=(m%2?1:-1)*(3+m%5*1.5);d.set(w*(1-.72*Z(.3,.75,z))+Math.sin(S)*.7,1.2+m*1.7%4+Math.sin(S*1.3)*.6+z*2,-12-z*25),A.set(.5*Math.sin(S*1.7),S*.4,.6*Math.sin(S+1)),k.setScalar(Math.min(1,z*8,(1-z)*7)*(.8+m%3*.25)*(1-D)),l.setMatrixAt(m,f.compose(d,h.setFromEuler(A),k))}l.instanceMatrix.needsUpdate=!0}})}function rc(t,e){for(const[a,n,o]of[[-24.6,84.6,1.5],[-22.5,80.4,1.2],[-13.6,72.4,1.1],[4.6,76.8,.38],[19.6,57.2,1.1],[35.4,53.6,1.2],[36.2,57.4,.9],[14.8,41.6,1.2],[31.6,33.8,1.3],[15.8,26.4,1.2],[-3.4,15.4,1.3],[-9.6,9.4,1.4],[-24.6,13.8,1.1],[-13.2,2.6,1.3],[-10.8,-3.4,1.2],[-30,-9.6,1.2],[-5.6,-9.4,1.1],[-8.6,-26.6,1.1],[11.6,-18.4,1.3]])t.L.sdf(a,n)>.5&&Math.hypot(a-De.x,n-De.z)>3&&t.tree(a,n,o);e.forEach(([a,n,o,r],s)=>{s%3&&t.tree(a,o,.9+t.rng()*.5,void 0,n,r)});for(let a=0;a<260;a++){const[n,o]=[-44+t.rng()*88,-30+t.rng()*130],r=t.L.sdf(n,o);r<1.4||r>3||t.height(n,o)>-.5||!Fe(n,o)||Gt(n*.2,o*.2,401,2)<.6||t.tree(n,o,Math.min(.75,t.room(n,o,0,1)/3+.2),void 0,-.7)}}function cc(t){const e=[31,37].map(Ir);for(let a=-40;a<66;a+=1.55)for(let n=-44;n<46;n+=1.55){const[o,r]=[n+(t.rng()-.5)*1.3,a+(t.rng()-.5)*1.3],s=t.L.sdf(o,r);if(s>2||s<-1.5||t.L.pathDist(o,r)<2.7||!Fe(o,r)||p0(o,r,1)||Fo(t,o,r,.2)||Gt(o*.16,r*.16,93,2)<.5)continue;const u=t.height(o,r);u<-.3||t.paint.add(e[t.rng()*2|0],o,u,r,t.rng()*gt,.85+t.rng()*.6)}for(const a of e)a.dispose()}function ic(t){const e=(a,n,o,r,s,u,i=.8)=>{t.marks.push({k:a,x:n,z:o,ry:r,l:s,w:u,a:i})};e(1,-18.6,21.6,.7,5,1,.8),e(3,-19.2,17,0,1.8,1.8,.8),e(2,-22.4,6,.9,5.2,1.1,.85),e(5,-20.8,1,0,2.2,2.2,.85),e(0,-11.4,-10.6,.6,5.2,1.1,.9),e(6,-10.2,-14.6,0,2.2,2.2,.9),e(1,2.6,-21.4,.3,5.2,1.1,.9),e(4,3.4,-26,0,2.4,2.4,.9);for(const a of[...se.slice(2),l0])for(let n=0;n<7;n++){const o=t.rng()*gt,[r,s]=[a.x+Math.cos(o)*a.r*(.35+t.rng()*.45),a.z+Math.sin(o)*a.r*(.35+t.rng()*.45)],u=.7+t.rng()*1.6;if(t.L.sdf(r,s)>-.6||Fo(t,r,s,-1))continue;const i=Ue([[-u,0],[-u*.5,.18*(t.rng()-.5)],[0,.35*(t.rng()-.5)],[u*.6,.3*(t.rng()-.5)],[u,0]],.05);i.rotateX(-Math.PI/2).rotateY(o+.6).translate(r,.03,s),t.inked(i,.22,s)}}const Fo=(t,e,a,n)=>t.spills.some(o=>e>o.x0&&e<o.x1&&a>o.z0&&a<o.z1&&o.reach(e,a)>n);function lc(t){const e=(n,o)=>{const[r,s]=[t.L.sdf(n+.3,o)-t.L.sdf(n-.3,o),t.L.sdf(n,o+.3)-t.L.sdf(n,o-.3)],u=Math.hypot(r,s)||1;return[r/u,s/u]},a=[];for(let n=-40;n<78;n+=2)for(let o=-44;o<46;o+=2){if(Math.abs(t.L.sdf(o,n))>1.2||t.blank(n)<.1)continue;let[r,s]=[o,n];const u=()=>{for(let h=0;h<3;h++){const[A,d]=e(r,s),k=t.L.sdf(r,s)-.05;[r,s]=[r-A*k,s-d*k]}};if(u(),a.some(([h,A])=>Math.hypot(h-r,A-s)<1.5))continue;const i=[],c=16+t.rng()*16;for(let h=0;h*.55<c&&!(!Fe(r,s)||p0(r,s,.4)||Fo(t,r,s,1)||h>6&&a.some(([k,y])=>Math.hypot(k-r,y-s)<.5));h++){i.push([r,s]);const[A,d]=e(r,s);[r,s]=[r-d*.55,s+A*.55],u()}if(i.length<8)continue;a.push(...i);const l=t.blank(i[0][1]),f=(.6+.5*t.rng())*(.45+.6*l);t.sweeps.push({k:Math.floor(t.rng()*3),line:i,a:.55+.42*Z(0,.3,l),w:h=>f*(.55+.45*Math.sin(h*i.length*.21+i[0][0]))})}}const uc=16183008,fc=[[De.x,De.z,3.8],[9.2,-24.2,2.6],[-7,16.4,3.4],[-27,-8,2.2],[-21.6,-12.8,2.2],[-24.4,-9.6,2.4],[-13.4,78.2,2.2]],Nn=(t,e)=>fc.some(([a,n,o])=>Math.hypot(a-t,n-e)<o),Fe=(t,e)=>Math.hypot(t-V.x,e-V.z)>31||Math.abs(t)<7&&e>-40;function Ac(t,e){const{b:a}=t,{L:n,rng:o,blank:r,height:s,seaAt:u,flank:i,basin:c,firm:l}=e,f={mist:13028815},h=Br(n),A=(H,E)=>h.some(([T,_])=>Math.hypot(T-H,_-E)<5),d=new W(.72,.79,.9),k=yo(a,f),y=yo(a,f,!0),M=Wr(a),I=On(a,{sway:.22}),D=new So(a.bandSize,e.high.line),m=new le(a.bandSize),z=new So(a.bandSize,e.high.paper),S=new le(a.bandSize),w=[0,1,2,3].map(H=>Do(710+H*7)).concat([0,1,2,3].map(H=>bn(810+H*9)),[0,1].map(H=>Do(850+H*7,2,!0,7))),b=w.map(H=>a.batch(H,k)),[v,x]=[[.036,.42],[.024,.2]].map(([H,E])=>w.map((T,_)=>Io(_>3&&_<8?bn(810+(_-4)*9,2):T,H,.75,.02,E))),[g,P,O,R,F]=[new ge,new A0,new j0,new st,new st],$=(H,E,T)=>E<u(T)-.8||E<.3&&E<s(H,T)-.35,ct=(H,E,T,_,K,et,ot,lt,ht=0,xt=0)=>{const Mt=Mr(H,g.compose(R.set(E,T,_),P.setFromEuler(O.set(ht,K,xt,"YXZ")),F.set(et,ot,lt)),$);Mt&&D.push(Mt,_)},it=new W;let nt=!1,q=!1;const ut=(H,E,T,_,K,et,ot=K,lt,ht=Math.floor(o()*4))=>{const xt=.9+o()*.2;if(nt)return;it.setRGB(xt,xt,xt),lt&&it.multiply(lt);const Mt=et>K*1.25?q?8+ht%2:4+ht%4:ht%4;Po(T,E+2.1*et)?e.high.rock.add(w[Mt],H,E,T,_,K,et,ot,0,0,it):b[Mt].add(H,E,T,_,K,et,ot,it),K>.9&&lt!==d&&ct((K>2?x:v)[Mt],H,E,T,_,K,et,ot)},ft=(H,E,T=1,_)=>{const K=s(H,E);if(K>-.25)return K;const et=u(E)-2;return q=T<1.5,ut(H,et,E,o()*gt,T*1.35,(.1-et)/2.05,T*1.35,_,1),q=!1,-.05},St=(H,E,T)=>{H.getAttribute("position").count?e.ink.push(R0(dt([H]),E),T):H.dispose()},B=[741,745,752,760,771].map((H,E)=>Dr(H,3,E<3?we.pine:E===3?we.broadleaf:we.blossom)),L=B.map(H=>a.batch(H.leaves,I)),G=new W(.34,.4,.42),U=(H,E,T,_,K=ft(H,E,1)-.1,et=!1)=>{const ot=Math.min(T,de(n,H,E,K,1.4)/3.1);if(ot<.3||!Fe(H,E))return;const lt=_?_.g>1?4:3:Math.floor(o()*3),ht=o()*gt,xt=.85+o()*.3;if(et)return;const Mt=Z(.35,.9,r(E));e.paint.add(B[lt].wood,H,K,E,ht,ot,ot,ot,0,0,it.setRGB(1-.6*Mt,1-.55*Mt,1-.45*Mt)),(_?it.copy(_):it.setRGB(1,1.05,.82).lerp(G,Mt*.85)).multiplyScalar(xt),Po(E,K+3.1*ot)?e.high.leaf.add(B[lt].leaves,H,K,E,ht,ot,ot,ot,0,0,it):L[lt].add(H,K,E,ht,ot,ot,ot,it)},tt={ctx:t,b:a,L:n,rng:o,blank:r,height:s,seaAt:u,paint:e.paint,roof:e.roof,glow:m,ink:e.ink,paper:z,hewn:S,line:D,leaves:I,sheets:M,wood:e.mPaint,stone:k,needles:I,high:e.high,lines:y,leaf:H=>a.batch(H,I),water:[],spills:[],marks:[],sweeps:[],rock:ut,tree:U,seat:ft,inked:St,room:(H,E,T,_=1.2)=>de(n,H,E,T,_),put:(H,E,T,_,K=0,et=1,ot=.045,lt=0,ht=0,xt=e.paint)=>{if(xt.add(H,E,T,_,K,et,et,et,lt,ht),ot>0){const Mt=Io(H,ot/et);ct(Mt,E,T,_,K,et,et,et,lt,ht),Mt.dispose()}H.dispose()}},At=2.1;for(let H=n.bounds.minZ-4;H<=n.bounds.maxZ+6;H+=At)for(let E=n.bounds.minX-6;E<=n.bounds.maxX+6;E+=At){const[T,_]=[E+(o()-.5)*1.5,H+(o()-.5)*1.5],K=n.sdf(T,_),et=Z(.3,.55,r(_));if(o()<.28+et*.12||K<1.05+et*.55||K>4.4||c(T,_)>0||Nn(T,_)||!Fe(T,_))continue;const ot=i(T,_),lt=(1.25+o()*.95)*(1+et*.62);if(ot>.5){if(A(T,_)||o()<.4+et*.35)continue;const Ft=s(T,_),Qt=Math.min(.8+o()*1.3,de(n,T,_,Ft,1));Qt>.35&&ut(T,Ft-.5,_,o()*gt,lt*.66,(Qt+.5)/2.1);continue}const ht=u(_)-2.6,xt=o()<.2?.5+o()*1.1:0,Mt=(p0(T,_,1.2)?-3.2:0)-(Gt(T*.11,_*.11,207,2)<.5?et*(2.6+o()*3.6):0)+Math.min(-.1-(K-1)*(.45+o()*.75)+xt,de(n,T,_,0,1)*.6);ut(T,ht,_,o()*gt,lt,(Mt-ht)/2.15)}for(const[H,E,T,_]of[[-30.4,11.2,2.1,-.7],[-27.2,13,1.9,-2.2],[-33.4,8.4,1.8,-1.6],[-24.6,13.6,1.5,-3.8]])ut(H,u(E)-2.6,E,H*1.7,T,(_-u(E)+2.6)/2.15);for(let H=n.bounds.minZ;H<=n.bounds.maxZ;H+=4)for(let E=n.bounds.minX;E<=n.bounds.maxX;E+=4){const[T,_]=[E+(o()-.5)*3.6,H+(o()-.5)*3.6],K=n.sdf(T,_),et=Z(.3,.55,r(_));if(o()<.35+et*.24||K<3.6+et*.8||i(T,_)<.6||Math.hypot(T-1.6,_-59.6)<6.4||Nn(T,_)||A(T,_)||!Fe(T,_))continue;const ot=s(T,_),lt=Math.min(1.8+o()*4+et*2,de(n,T,_,ot,1.6)*.9,Math.hypot(T+28,_-28)<7?1.6:99);if(lt<.8)continue;const ht=(1.35+o()*1.2)*(1+et*.4);ut(T,ot-.6,_,o()*gt,ht,(lt+.6)/2.1),q=!0,o()<.4-et*.2&&ut(T+ht,ot-.6,_+.5,o()*gt,ht*.7,(lt*.5+.6)/2.1),q=!1}const vt=[];q=!0;for(let H=-76;H<=n.bounds.maxZ;H+=11.5)for(let E=n.bounds.minX-20;E<=n.bounds.maxX+20;E+=11.5){const[T,_]=[E+(o()-.5)*9,H+(o()-.5)*9],K=l(T,_);if(K<7||o()<.42||Math.hypot(T-V.x,_-V.z)<46)continue;const et=de(n,T,_,0,3),ot=u(_)-3,lt=o()<.7*Z(.3,.6,r(_)),ht=lt?Math.max(ot+7.5,-3.5-o()*6):Math.min(K<10?-1.6:-.5+o()*5,et*.7-1.6),xt=ht-ot;if(xt<2)continue;const Mt=_<-25&&Math.hypot(T-V.x,_-V.z)<85||Math.max(a0(T,_),a0(T,_+3),a0(T-3,_),a0(T+3,_))*Z(2.8,7,K)>.3,Ft=(1.5+xt*.1+o()*1.2)*(lt?1.35:1);for(let Qt=0;Qt<(lt?3:4);Qt++){const Ie=Qt*1.9+o(),Ct=Qt===0?1:.35+o()*.45,Ne=Ft*(.55+.45*Ct);nt=Mt||ot+xt*Ct<u(_)+1.6,ut(T+(Qt?Math.cos(Ie)*Ft*.95:0),ot,_+(Qt?Math.sin(Ie)*Ft*.95:0),o()*gt,Ne,xt*Ct/2.1,Ne,lt?d:void 0)}et>ht+2&&ht>u(_)+1.8&&vt.push([T,ht-.35,_,Mt])}nt=q=!1,_r(tt),jr(tt,vt);for(let H=0;H<70;H++){const[E,T]=[-34+o()*74,-20+o()*104];if(i(E,T)<.75||n.sdf(E,T)<1.4||o()>.3+r(T))continue;const _=1+o()*1.6,K=Ue([[-_,0],[-_*.3,.12],[_*.4,-.1],[_,.05]],.09+o()*.12);K.rotateX(-.9),K.translate(E,s(E,T)+.3,T),St(K,.05,T)}Yr(a,tt.spills,tt.marks,tt.sweeps,{...e.grid,y:(H,E)=>{const T=s(H,E);return Math.abs(T)>.04?T+(Gt(H*.55,E*.55,733,2)-.5)*.44*Math.min(1,Math.abs(T)/.5):T}}),Zr(a,uc),m.build(a,a.glow({side:ne}),{cast:!1,receive:!1});for(const H of B)H.wood.dispose();for(const H of[...v,...x])H.dispose();return D.build(a,y,{cast:!1,receive:!1}),z.build(a,M),S.build(a,yo(a,f,!1,!0)),tt}function hc(t,e,a){return(n,o)=>{const r=t(n,o);if(r<2||Math.hypot(n-V.x,o-V.z)<34||o<-40)return r;const s=Math.max(...[[0,0],[5,0],[-5,0],[0,5],[0,-5]].map(([i,c])=>a(n+i,o+c))),u=(1-Z(0,.08,s))*a0(n,o)*Z(2.8,7,r)*(.8+.2*e(o))*Math.max(Z(34,44,Math.hypot(n-V.x,o-V.z)),Z(-20,-17,o));return r*(1-u)-1.6*u}}const Bn=[-.7,.6,.2],Mo=new W(3.4,.62,.34),bo=new W(3.6,1.3,1.75),pc=18,dc=[[2.2,66.4],[16.6,58.8],[20.4,46.4],[19.6,28.4],[0,19],[-16.8,11],[-24.2,-4.6],[-11.6,-20.4]],qt={x:1.6,z:63.6,rx:3.6,rz:1.9};na("summit",{hdri:"kloofendal_misty_morning_puresky",envIntensity:.4,envYaw:2,envTint:15789311,envSaturation:.7,hemiScale:.6,fillColor:11583472,fillIntensity:.42,kickColor:16763e3,kickIntensity:.7,rimColor:16770224,rimStrength:.4,mistColor:16050388,mistDensity:.014,mistFalloff:.5,mistNoise:.75,mistClear:16,scatterColor:16767120,scatter:.6,gobo:.14,goboSize:48,goboSpeed:1.2,goboSoft:.6,sunSize:.03,shadowStrength:.84,skyTop:12109020,skyHorizon:16311484,discColor:16769184,discSize:.045,discGlow:1,stars:0,clouds:.7,cloudColor:16445660,ridges:.6,windDir:[.6,-.8],wind:.55,sheetColor:16577248,sheetOpacity:.28,shaftColor:16769192,shaftOpacity:.08,shaftDensity:.14,weather:[],look:{aoColor:2366492,aoIntensity:1,backgroundSaturation:1,exposureScale:1,lift:[.006,.005,.008],gain:[1.03,1,.97]}});const mc={layers:[{id:"Paper001",tile:6,tint:new W(.98,.95,.88),roughness:.95,rise:-1.1},{id:"rock_ground_02",tile:5,tint:new W(3.3,2.62,1.6),roughness:.95},{id:"rock_ground_02",tile:7,tint:new W(3.1,2.25,1.16),roughness:.95},{id:"aerial_grass_rock",tile:5,tint:new W(1.5,1.75,.8),roughness:.95}],macro:[16777215,15261648],macroStrength:.35,puddleTint:7372942,puddle:0};function bc(t){const{b:e}=t,[a,n,o]=[Xn,V,l0],r=sa(7999955,{bounds:{minX:-50,maxX:50,minZ:-88,maxZ:104},plan:{main:[[a.x,a.z,a.r],...se.map(B=>[B.x,B.z,B.r]),[o.x,o.z,o.r],[n.x,n.z,n.r]],hw:3.3},packs:[0,0],elites:[0,0],eliteFill:[]}),s=Kt(r.seed^13233),u=new W,i=B=>Z(66,-4,B),c=B=>-3-10.5*Z(92,-34,B),l=[[3,47,21,14],[-26,38,13,13]],f=(B,L)=>{let G=0;for(const[U,tt,At,vt]of l)G=Math.max(G,Z(1.15,.72,Math.hypot((B-U)/At,(L-tt)/vt)));return G},h=(B,L)=>{let G=0;for(const U of[-4,-2,0,2,4])G+=de(r,B+U,L,0,1.2);return Math.min(G/5,de(r,B,L,0,1.2)*1.25)*.76},A=(B,L)=>Z(1.3,.95,Math.hypot((B-qt.x)/qt.rx,(L-qt.z)/qt.rz)),d=(B,L)=>{if(p0(B,L))return-4;const G=r.sdf(B,L);if(G<=.7)return 0;const U=Z(4.6,2.8,Math.hypot(B-De.x,L-De.z));if(U>0)return k(B,L,G)*(1-U);const tt=A(B,L);return tt>0?k(B,L,G)*(1-tt)-.75*tt:k(B,L,G)},k=(B,L,G)=>{const U=f(B,L),tt=Math.min(h(B,L),(G-.7)*.72*(.7+.6*Gt(B*.16,L*.16,31,3))),At=c(L)*1.5*Z(.7,4,G)-Math.min(4,G*.2);return tt*U+At*(1-U)},y=(B,L)=>{const G=r.sdf(B,L);return G<0?G:Math.min(G,(.5-Math.max(f(B,L),A(B,L)))*14)},M=aa(e,{minX:r.bounds.minX-6,maxX:r.bounds.maxX+6,minZ:r.bounds.minZ-6,maxZ:r.bounds.maxZ+6,step:1.5,height:d,map:ra("snow",737),tile:9,theme:mc,layout:r,color:(B,L,G)=>G.setRGB(1,1,1),splat:(B,L,G)=>{const U=r.sdf(B,L),tt=Math.hypot(B-n.x,L-n.z),At=Gt(B*.13,L*.13,53,3),vt=Gt(B*.05,L*.05,57,2),H=1-Z(.12,.36,i(L)+(At-.5)*.7*Z(.02,.14,i(L))),E=H*Z(.52,.1,i(L))*Z(-3.1,-.5,U+(At-.5)*4.5)*Z(9,4,U)*Z(.34,.5,vt+(At-.5)*.5+.12);G.w1=H,G.w2=H*Z(-1.4,.9,U+(At-.5)*2)*(1-E),G.w3=E,G.ao=1-.18*Z(-2.4,.4,U);const T=1-Z(pc,n.r,tt),_=(.98+(1-T)*vt*.08)*(1-T*.5),K=(1-T)*(Z(-3.4+At*2.2,.2,U)*.5*(1-H*.7)+(tt>n.r+2&&U<.5?Z(.55,.72,Gt(B*.08,L*.08,67,3))*.18:0));G.tint.setRGB(_*(1-K*.9),_*(1-K*.82)*(1-T*.02),_*(1-K*.68)*(1-T*.08))}});vc(M,(B,L,G)=>Math.hypot(B-n.x,G-n.z)>34&&L<c(G)-1,(B,L,G)=>r.sdf(B,G)>7&&L<c(G)-3);const I=ua(e,{y:0,step:4.5,minX:r.bounds.minX-48,maxX:r.bounds.maxX+48,minZ:r.bounds.minZ-60,maxZ:r.bounds.maxZ+20,land:hc(y,i,f),sun:Bn,light:new W(1.3,1.2,1.02),shade:13422816});Vr(I);const D=I.geometry?.getAttribute?.("position");if(D?.count){I.updateMatrixWorld();const B=new st;for(let L=0;L<D.count;L++)B.fromBufferAttribute(D,L).applyMatrix4(I.matrixWorld),B.y=c(B.z),I.worldToLocal(B),D.setXYZ(L,B.x,B.y,B.z);I.geometry.computeBoundingSphere(),I.geometry.computeBoundingBox()}const m=Ao(e,"Paper001",{tile:1.6,color:16777215,macro:.14,roughness:.9}),z=Ao(e,"marble_01",{tile:3.2,color:new W(2.3,2.4,2.5),macro:.25,macroTint:12626052,roughness:1.1}),S=Ao(e,"grey_roof_tiles_02",{uv:!0,tile:1,color:new W(1.15,.86,.5),macro:.3,macroTint:11047024,side:ne}),w=e.track(new Y0({vertexColors:!0,color:15789802,side:ne,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4})),b=wa(e),v=new le(e.bandSize),x=xr(),g=new So(e.bandSize,x.wood),P=new le(e.bandSize),O=new le(e.bandSize),R=Ac(t,{L:r,rng:s,blank:i,height:d,seaAt:c,flank:f,basin:A,firm:y,roof:P,paint:g,ink:O,high:x,mPaint:m,grid:{x0:r.bounds.minX-6,z0:r.bounds.minZ-6,sx:(r.bounds.maxX-r.bounds.minX+12)/Math.round((r.bounds.maxX-r.bounds.minX+12)/1.5),sz:(r.bounds.maxZ-r.bounds.minZ+12)/Math.round((r.bounds.maxZ-r.bounds.minZ+12)/1.5)}}),{rock:F,tree:$}=R,ct=(B,L,G,U,tt,At=0,vt=1,H=0,E=0)=>{B.add(L,G,U,tt,At,vt,vt,vt,H,E),L.dispose()};for(const[B,L,G,U]of[[-24.4,85.6,1.2,bo],[-23.2,82.6,.9,bo],[-19.6,81.4,1.1,Mo],[-12.2,73.6,1.2,Mo],[21.6,55.4,1.1,bo]])r.sdf(B,L)>.4&&$(B,L,G,U);const it=e.batch(ca([q0(70,we.grass,.6,1),q0(72,we.flower,.55,.65).translate(-.3,0,.3)]),On(e,{sway:.22}),{cast:!1}),nt=new W(1.75,1.9,.95),q=new W(2.8,1.8,.75);ia(r.bounds.minX,r.bounds.maxX,34,r.bounds.maxZ,Ot?1.3:1.08,s,(B,L)=>{const G=r.sdf(B,L),U=i(L);if(G>3||G<-2.6||r.pathDist(B,L)<2.75||Math.hypot(B-(a.x-.6),L-a.z-4.4)<2.4)return;const tt=d(B,L);if(tt<-.35||A(B,L)>.3||Gt(B*.2,L*.2,93,2)<.4+.5*Z(.05,.55,U)+Z(-.6,-2.6,G)*.22)return;const At=.75+s()*.55;it.add(B,tt,L,s()*gt,At,At*(.8+s()*.5),At,u.copy(nt).lerp(q,Z(.04,.42,U+(s()-.5)*.2)))});{const B=en({deep:3108984,shallow:9225400,glint:16774364,glintGain:.8,opacity:.88,flow:[-.35,.12],scale:2.2,bed:.6,kind:"water"}),L=en({deep:11062484,shallow:16186367,glint:16777215,glintGain:1,opacity:.94,flow:[0,1.5],scale:1,vertical:!0});for(const E of[B,L])e.track(E.material),e.updaters.push((T,_)=>E.update(_));const G=new K0(1,28);G.rotateX(-Math.PI/2),G.scale(qt.rx*1.06,1,qt.rz*1.06),G.translate(qt.x,-.3,qt.z);const U=new Vt(e.track(R0(dt([G,...R.water]),1)),B.material);U.receiveShadow=!1,e.group.add(U);const tt=[],At=(E,T,_,K,et,ot)=>{const lt=new jt(_,K-et,6,6),ht=lt.getAttribute("position");for(let xt=0;xt<ht.count;xt++)ht.setZ(xt,.45*Z(.5,-.5,ht.getY(xt)/(K-et))+.12*Math.sin(ht.getX(xt)*3));lt.rotateY(ot),lt.translate(E,(K+et)/2,T),tt.push(R0(dt([lt]),1))},[vt,H]=[qt.x,qt.z-qt.rz];At(vt+.5,H-1.5,1.9,6.6,3.1,.08),At(vt+.2,H-.2,2.5,3.2,-.35,-.05),At(vt-qt.rx-.1,qt.z+.7,1.9,-.28,-6.5,-.9),e.group.add(new Vt(e.track(dt(tt)),L.material));for(const[E,T,_,K]of[[-2.1,-1.1,1.5,4.6],[2.7,-.9,1.55,5],[.4,-1.9,1.7,3],[-1.5,-3,1.7,7],[2.3,-3,1.7,7.6],[.5,-3.9,1.6,6.3],[-4.4,-2.4,1.7,5.4],[5.2,-2.2,1.8,6.2],[4.6,.3,1.2,2.4],[-3.9,.4,1,1.9]])F(vt+E,-1.4,H+T,s()*gt,_,(K+1.4)/2.1,_*.85);for(let E=0;E<9;E++){const T=.05+E/8*2.7;F(vt+Math.cos(T)*qt.rx*1.12,-.9,qt.z+Math.sin(T)*qt.rz*1.16,s()*gt,.42+s()*.3,.42+s()*.12)}for(const[E,T,_,K]of[[-3.4,-2.6,1.2,void 0],[4.4,-3,1.3,void 0],[3.6,.6,.9,Mo]])$(vt+E,H+T,_,K,T>0?.6:4.8)}{const B=fa(19),[L,G]=[a.x-4.4,a.z-5];ct(v,B.stone,L,0,G,-.25,1.25),B.seal.dispose(),e.circle(L,G,1.35),e.label("Đỉnh Vô Danh",L,4.4,G,"#fff0c8",.55)}{const[B,L]=o.stone;F(B,-.35,L,.7,.72,.62,.66,void 0,1),e.circle(B,L,.75)}{const B=[];se.forEach((G,U)=>{const[tt,At,vt=2.4]=dc[U],H=xa(U,5.6,1.2);H.rotateY(Math.max(-.35,Math.min(.35,(G.x-tt)*.1))),H.translate(tt,Math.max(vt,d(tt,At)+1.4),At),B.push(H)});const L=new Vt(e.track(dt(B)),b);L.renderOrder=2,e.group.add(L),e.updaters.push((G,U)=>{L.position.y=Math.sin(U*.7)*.12})}Fa(t,b),wr(t),v.build(e,z),g.build(e,m),P.build(e,S),O.build(e,w,{cast:!1,receive:!1});const ut=ho({count:46,box:[48,8,40],yMin:.2,vel:[.9,.55,-1],sway:1.1,size:.11,sizeVar:.5,color:16777215,alpha:.95,shape:"leaf",windage:.6,seed:981}),ft=ho({count:80,box:[46,5,38],yMin:.1,vel:[.5,.3,-.5],sway:.6,size:.045,sizeVar:.5,color:16765040,alpha:.6,softness:.8,windage:.6,seed:983}),St=ho({count:22,box:[70,4,56],yMin:-7,vel:[1.1,0,-.7],sway:.6,size:13,sizeVar:.4,color:16446698,alpha:.15,seed:985});St.mesh.name="cloud-rags";for(const B of[St,ft,ut])e.group.add(B.mesh),e.updaters.push((L,G,U)=>B.update(G,U));{const B=ut.mesh.material.uniforms,[L,G,U]=[new W(15764128),new W(14172972),new W(16777215)];e.updaters.push((tt,At,vt)=>{const H=Z(58,34,vt.z);B.uColor.value.lerpColors(L,U,H),B.uColor2.value.lerpColors(G,U,H)})}{const L=new Eo(e.track(Rn(.42)),m,9);L.frustumCulled=!1,e.group.add(L);const G=new ge,U=new A0,tt=new j0,At=new st,vt=new st;e.updaters.push((H,E,T)=>{for(let _=0;_<9;_++){const K=E*(.07+_%3*.012)+_*1.9,et=_<3?Z(20,48,T.z):0,ot=24+_*2.3%8-et*(13-_*1.6);At.set(T.x+Math.cos(K)*ot,-1.8+Math.sin(E*.5+_)*.8+_%3*.7+et*5.2,T.z-4+Math.sin(K)*ot*.8),tt.set(Math.sin(E*.9+_)*.12,-K,-.3+et*.2),vt.setScalar(.9+_%3*.25+et*.15),L.setMatrixAt(_,G.compose(At,U.setFromEuler(tt),vt))}L.instanceMatrix.needsUpdate=!0})}return la(t,a.x-.6,a.z+4.4,"summit-return"),e.colliders.push(...r.wallColliders),{bounds:r.bounds,playerStart:r.start.clone(),spawns:r.spawns.filter(B=>B.kind==="boss"),field:r.field,noChests:[[o.x,o.z,o.r+3],[n.x,n.z,n.r+3]],atmosphere:{fog:15787734,fogDensity:.0072,hemiSky:14213370,hemiGround:11050160,hemiIntensity:1.1,sunColor:16765066,sunIntensity:5.4,sunDir:Bn,heroLight:1.3,heroLightColor:16773336,grade:{tint:16777215,shadow:13686015,saturation:1.12,contrast:1.18,vignette:.2,bloom:.34,bloomThreshold:1.25,bloomRadius:.65,exposure:1}}}}function vc(t,e,a){const n=t.geometry,o=n.getAttribute("position");if(!n.index)return;t.updateMatrixWorld();const r=new st,s=Array.from({length:o.count},(l,f)=>e(...r.fromBufferAttribute(o,f).applyMatrix4(t.matrixWorld).toArray())),u=s.map((l,f)=>l&&a(...r.fromBufferAttribute(o,f).applyMatrix4(t.matrixWorld).toArray())),i=[],c=n.index.array;for(let l=0;l+2<c.length;l+=3)!(s[c[l]]&&s[c[l+1]]&&s[c[l+2]])&&!u[c[l]]&&!u[c[l+1]]&&!u[c[l+2]]&&i.push(c[l],c[l+1],c[l+2]);n.setIndex(i)}export{bc as buildSummit};
