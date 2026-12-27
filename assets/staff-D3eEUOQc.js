import{A as e,L as t,o as n}from"./index-B8oja6l3.js";var r=t(),i=[{key:`lead`,title:`Leading the school`},{key:`men`,title:`With the men`},{key:`women`,title:`With the women`}];function a(){return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(`style`,{children:o}),(0,r.jsx)(n,{title:`Meet the staff`,lede:`The pastor, directors, resident advisors and interns of CBI Kauaʻi.`,photo:`coast`,pos:`50% 30%`}),i.map(t=>(0,r.jsx)(`section`,{className:`cb-sec-t st`,children:(0,r.jsxs)(`div`,{className:`cb-wrap`,children:[(0,r.jsx)(`h2`,{className:`cb-h2`,children:t.title}),(0,r.jsx)(`ul`,{className:`st-g is-${t.key}`,children:e.filter(e=>e.group===t.key).map(e=>(0,r.jsxs)(`li`,{children:[(0,r.jsx)(`img`,{src:`/cbi-kauai-preview/img/staff-${e.img}.webp`,alt:e.name,width:640,height:800,loading:t.key===`lead`?`eager`:`lazy`}),(0,r.jsx)(`h3`,{className:`cb-h3`,children:e.name}),(0,r.jsx)(`p`,{children:e.role})]},e.name))})]})},t.key))]})}var o=`
.st { padding-block: clamp(26px, 3.6vw, 48px); }
.st-g { display: grid; grid-template-columns: 1fr 1fr; gap: 28px 12px; margin-top: 28px; }
.st-g img { width: 100%; height: auto; aspect-ratio: 4 / 5; object-fit: cover; border-radius: var(--r); }
.st-g .cb-h3 { margin-top: 14px; font-size: clamp(17px, 1.6vw, 22px); }
.st-g p { color: var(--muted); font-size: 16px; line-height: 1.4; margin-top: 3px; }
.st-g.is-lead li:first-child { grid-column: 1 / -1; }
@media (min-width: 760px) {
  .st-g { grid-template-columns: repeat(4, 1fr); gap: 18px; }
  .st-g.is-lead { grid-template-columns: repeat(3, 1fr); } .st-g.is-lead li:first-child { grid-column: auto; }
}
`;export{a as component};