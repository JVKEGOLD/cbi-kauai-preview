import{F as e,L as t,R as n,_ as r,b as i,v as a,x as o,y as s,z as c}from"./index-CO3eKSlD.js";var l=c(n(),1),u=t(),d=6.6,f=`
in vec2 v; out vec4 outc; uniform float t, h, asp;
${r}
float peak(float x, float r){ return 1. - abs(ns(vec2(x, r))*2. - 1.); }
float ridge(float x, float s, float r){ return ns(vec2(x*s*.8, r))*.62 + peak(x*s*1.7, r + 4.)*.3 + peak(x*s*4.3, r + 9.)*.13 + peak(x*s*10., r + 2.)*.05; }
void main(){
  vec2 p = vec2(v.x*asp, 1. - v.y); float sea = .2;
  float day = (h - 6.2)/12.1, el = sin(day*3.14159);
  vec2 sun = vec2(mix(.07, .93, day)*asp, sea - .06 + el*.64);
  float lit = smoothstep(.02, .5, el), dark = smoothstep(.02, -.24, el), gold = (1. - lit)*(1. - dark);
  float y = clamp((p.y - sea)/(1. - sea), 0., 1.), mir = p.y < sea ? clamp((sea - p.y)/sea, 0., 1.) : 0.;
  float g = p.y < sea ? mir*.75 : y;
  vec3 dayc = mix(vec3(.74, .9, .96), vec3(.2, .53, .82), pow(g, .75));
  vec3 gol = mix(vec3(1., .7, .42), mix(vec3(.93, .5, .45), vec3(.25, .33, .56), smoothstep(.25, .9, g)), smoothstep(0., .45, g));
  vec3 nig = mix(vec3(.07, .2, .31), vec3(.012, .05, .12), pow(g, .6));
  vec3 c = dayc*lit + gol*gold + nig*dark; c /= max(lit + gold + dark, .001);
  vec3 sc = mix(vec3(1., .62, .3), vec3(1., .97, .86), lit);
  float ds = length(p - sun);
  if (p.y >= sea) {
    c += sc*(exp(-ds*3.2)*.42 + exp(-ds*11.)*.5)*(1. - dark);
    c = mix(c, sc*1.15, smoothstep(.062, .054, ds)*(1. - dark));
    // stars and a moon
    vec2 q = floor(p*vec2(95., 95.)); float st = step(.988, h1(q))*(.5 + .5*sin(t*2. + h1(q + 3.)*40.));
    vec2 f = fract(p*95.) - .5; c += dark*st*smoothstep(.32, 0., length(f))*smoothstep(.25, .6, y);
    float mo = length(p - vec2(asp*.8, .8)); c += dark*(smoothstep(.05, .044, mo)*vec3(.95, .95, .86) + exp(-mo*9.)*.16);
    // clouds
    float cl = smoothstep(.52, .86, fb(vec2(p.x*1.5 - t*.035, p.y*4.2) + fb(p*2. + t*.02)*.7))*smoothstep(.12, .5, y);
    c = mix(c, mix(mix(vec3(1.), vec3(1., .78, .66), gold), vec3(.1, .17, .26), dark), cl*mix(.75, .35, dark));
  }
  // three ranges, bluer as they go back
  for (int i = 0; i < 3; i++) {
    float k = float(i), side = i == 0 ? smoothstep(asp*.02, asp*.62, p.x) : i == 1 ? smoothstep(asp*.95, asp*.3, p.x) : smoothstep(asp*.5, asp*1.02, p.x);
    float top = sea + ridge(p.x + k*7.3, 1.5 + k*.6, k*3.7)*mix(.5, .4, k*.5)*side;
    float a = smoothstep(top + .006, top - .002, p.y)*step(sea, p.y);
    vec3 land = mix(vec3(.36, .57, .62), vec3(.12, .31, .2), k*.5);
    float fx = p.x*(13. + k*5.) + (ns(p*6. + k) - .5)*1.4, fold = peak(fx, k + 1.)*.65 + peak(fx*2.7, k + 5.)*.35;
    land *= .74 + .42*fold*smoothstep(0., .1, top - p.y + .03); land = mix(land, mix(vec3(.95, .9, .86), c, .5), (1. - smoothstep(sea, top, p.y))*.34);
    land = land*(lit + gold*vec3(.86, .58, .5) + dark*vec3(.08, .13, .2));
    c = mix(c, land, a);
  }
  if (p.y < sea) {
    float dp = (sea - p.y)*95./(1. + mir*1.7);
    float w = ns(vec2(p.x*9. + t*.3, dp - t*.9))*.55 + ns(vec2(p.x*24. - t*.5, dp*2.1 + t*.7))*.45;
    c = c*mix(.74, .9, w)*mix(vec3(.62, .88, .92), vec3(1., .86, .8), gold);
    float col = exp(-pow((p.x - sun.x)/(.05 + mir*.2), 2.))*(1. - dark);
    c += sc*col*smoothstep(.5, .66, w)*(.42 + .5*(1. - lit));
    c += vec3(.8, .85, .8)*dark*exp(-pow((p.x - asp*.8)/(.03 + mir*.1), 2.))*smoothstep(.55, .85, w)*.35;
  }
  outc = vec4(c, 1.);
}`,p={"Block Class":`Bible class`,"Clean Houses (all)":`Clean houses together`,"CCL Church":`Church at Calvary Chapel Lihue`},m=e=>{let[,t,n,r]=/(\d+):(\d+) (AM|PM)/.exec(e)??[];return Number(t)%12+Number(n)/60+(r===`PM`?12:0)},h=e=>{let t=Math.floor(e*60/5)*5,n=Math.floor(t/60);return`${(n+11)%12+1}:${String(t%60).padStart(2,`0`)} ${n<12?`AM`:`PM`}`};function g(){let[t,n]=(0,l.useState)(0),r=e[t],[c,g]=(0,l.useState)(99),_=(0,l.useRef)(null),v=(0,l.useRef)(null),y=(0,l.useRef)(null),b=(0,l.useRef)({h:10.2,from:d,to:0,at:-1,wake:()=>{},live:!1}),x=r.items.map(([e])=>m(e)),S=e=>{b.current.h=e,y.current&&(y.current.textContent=h(e));let t=-1;x.forEach((n,r)=>{e>=n-.01&&(t=r)}),g(t)},C=(0,l.useRef)(S);C.current=S;let w=e=>{let t=b.current;t.live&&(Object.assign(t,{from:d,to:e,at:0}),C.current(d),t.wake())};(0,l.useEffect)(()=>{let t=_.current;if(!t||o())return;let n=s(),r=b.current,c=null,l=()=>m(e[0].items.at(-1)[0]);if(c=i(t,{dpr:1.5,frag:f,setup:(e,t,i)=>(a(e,i),{size:(n,r)=>e.uniform1f(t(`asp`),n/r),draw:(i,a)=>{if(r.at>=0){r.at=Math.min(1,r.at+a/5.2);let e=r.at<.5?2*r.at*r.at:1-(2-2*r.at)**2/2,t=r.at*.55+e*.45;C.current(r.from+(r.to-r.from)*t),r.at>=1&&(r.at=-1)}return e.uniform1f(t(`t`),i),e.uniform1f(t(`h`),r.h),e.drawArrays(e.TRIANGLES,0,3),!n}}),onReady:()=>v.current?.classList.add(`is-live`),onLost:()=>v.current?.classList.remove(`is-live`)}),!c||n)return()=>c?.stop();r.live=!0,r.wake=c.wake;let u=new IntersectionObserver(([e])=>{e?.isIntersecting&&(u.disconnect(),w(l()))},{threshold:.7});return u.observe(t),()=>{r.live=!1,u.disconnect(),c?.stop()}},[]);let T=t=>{n(t);let r=e[t].items;requestAnimationFrame(()=>w(m(r.at(-1)[0])))},E=n=>{let r={ArrowRight:1,ArrowLeft:-1}[n.key];if(!r)return;n.preventDefault();let i=(t+r+e.length)%e.length;T(i),n.currentTarget.children[i].focus()},D=e=>{let t=b.current;if(!t.live||e.type===`pointermove`&&!e.buttons)return;let n=e.currentTarget.getBoundingClientRect();t.at=-1;let r=Math.max(0,Math.min(1,(e.clientX-n.left)/n.width));S(Math.max(d,Math.min(20.5,6.2+(r-.07)/.86*12.1))),t.wake()},O=c<0||c>50?null:r.items[c];return(0,u.jsxs)(`div`,{className:`cb-panel wk`,ref:v,children:[(0,u.jsxs)(`div`,{className:`wk-sky`,onPointerDown:D,onPointerMove:D,"aria-hidden":`true`,children:[(0,u.jsx)(`canvas`,{ref:_}),(0,u.jsxs)(`p`,{children:[(0,u.jsx)(`span`,{ref:y,className:`wk-clock`,children:`10:10 AM`}),(0,u.jsx)(`span`,{children:O?p[O[1]]??O[1]:`Good morning`})]})]}),(0,u.jsxs)(`div`,{className:`wk-tabs`,role:`tablist`,"aria-label":`Day of the week`,onKeyDown:E,children:[(0,u.jsx)(`span`,{className:`wk-thumb`,style:{transform:`translateX(${t*100}%)`}}),e.map((e,n)=>(0,u.jsxs)(`button`,{type:`button`,role:`tab`,id:`wk-${n}`,"aria-selected":n===t,"aria-controls":`wk-panel`,"aria-label":e.day,tabIndex:n===t?0:-1,className:`wk-tab`,onClick:()=>T(n),children:[(0,u.jsx)(`span`,{className:`s`,children:e.day.slice(0,2)}),(0,u.jsx)(`span`,{className:`l`,children:e.day.slice(0,3)})]},e.day))]}),(0,u.jsx)(`div`,{id:`wk-panel`,role:`tabpanel`,"aria-labelledby":`wk-${t}`,children:(0,u.jsx)(`ol`,{className:`wk-list`,children:r.items.map(([e,t],n)=>(0,u.jsxs)(`li`,{className:`${n<=c?`is-lit`:``} ${n===c?`is-now`:``}`,children:[(0,u.jsx)(`time`,{children:e}),(0,u.jsx)(`i`,{"aria-hidden":`true`}),(0,u.jsx)(`b`,{children:p[t]??t})]},e+t))},r.day)})]})}export{g as t};