import{L as e,R as t,S as n,o as r,z as i}from"./index-CO3eKSlD.js";var a=i(t()),o=e(),s=e=>e.toLowerCase().replace(/[^a-z]+/g,`-`).replace(/(^-|-$)/g,``);function c(){let[e,t]=(0,a.useState)(``);return(0,a.useEffect)(()=>{let e=new IntersectionObserver(e=>{for(let n of e)n.isIntersecting&&t(n.target.id)},{rootMargin:`-22% 0px -68% 0px`});return document.querySelectorAll(`.dc-b article`).forEach(t=>e.observe(t)),()=>e.disconnect()},[]),(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(`style`,{children:l}),(0,o.jsx)(r,{title:`What we believe`,lede:`The Word of God is the foundation upon which the church operates and the basis for which the church is governed.`}),(0,o.jsx)(`section`,{className:`cb-sec-t`,children:(0,o.jsxs)(`div`,{className:`cb-wrap dc`,children:[(0,o.jsx)(`nav`,{className:`dc-i`,"aria-label":`Sections`,children:n.map(([t])=>(0,o.jsx)(`a`,{href:`#${s(t)}`,"aria-current":e===s(t)?`true`:void 0,children:t},t))}),(0,o.jsx)(`div`,{className:`dc-b`,children:n.map(([e,t])=>(0,o.jsxs)(`article`,{id:s(e),children:[(0,o.jsx)(`h2`,{children:e}),(0,o.jsx)(`p`,{children:t})]},e))})]})})]})}var l=`
.dc { display: grid; gap: 40px; }
.dc-i { display: flex; flex-wrap: wrap; gap: 8px; }
.dc-i a { display: flex; align-items: center; min-height: 44px; padding: 0 16px; border-radius: 999px; background: rgba(124,192,242,.24); color: var(--navy); font-weight: 600; font-size: 15.5px; }
.dc-b { max-width: 43em; display: grid; gap: 48px; }
.dc-b h2 { font-weight: 600; font-size: clamp(24px, 2.6vw, 34px); line-height: 1.15; letter-spacing: -.028em; color: var(--navy); }
.dc-b p { margin-top: 14px; font-size: 18px; line-height: 1.72; }
@media (min-width: 960px) {
  .dc { grid-template-columns: 290px minmax(0, 1fr); gap: 84px; }
  .dc-i { position: sticky; top: 118px; align-self: start; display: grid; gap: 2px; }
  .dc-i a { background: none; border-radius: 14px; font-size: 16px; } .dc-i a[aria-current] { background: rgba(124,192,242,.3); }
}
`;export{c as component};