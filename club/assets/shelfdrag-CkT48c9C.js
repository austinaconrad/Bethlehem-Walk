import{c as m,r as s}from"./index-DHCkAlX1.js";import{t as C}from"./ordinal-Csfv02sf.js";/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L=m("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M=m("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q=m("Crosshair",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12",key:"l9bcsi"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12",key:"13hhkx"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2",key:"10w3f3"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18",key:"15g9kq"}]]);function N(A,i,{empties:R=!1,place:c,onPickUp:u}={}){const o=s.useRef(null),a=s.useRef(null),l=s.useRef(!1),x=s.useRef(-1/0),g=()=>{var r;return[...((r=o.current)==null?void 0:r.querySelectorAll("[data-place]"))??[]]},h=r=>g().forEach(e=>{e.toggleAttribute("data-over",Number(e.dataset.place)===r)}),f=(r,e)=>{const t=a.current;!t||t.id!==r.pointerId||(a.current=null,t.moved&&(l.current=!0,setTimeout(()=>{l.current=!1},60),t.el.style.transform="",t.el.removeAttribute("data-dragging"),h(-1),e&&!i()&&t.over>=0&&t.over!==t.from&&A(t.from,t.over)))};return{box:o,on:r=>({onPointerDown:e=>{e.isPrimary&&e.button===0&&!i()&&(a.current={id:e.pointerId,from:r,x:e.clientX,el:e.currentTarget,moved:!1,over:-1})},onPointerMove:e=>{const t=a.current;if(!t||t.id!==e.pointerId)return;if(i()){f(e,!1);return}const p=e.clientX-t.x;if(!t.moved){if(Math.abs(p)<9)return;t.moved=!0,t.el.setPointerCapture(e.pointerId),t.el.setAttribute("data-dragging",""),u==null||u()}t.el.style.transform=`translateX(${p}px) scale(1.05)`;const v=o.current.getBoundingClientRect(),b=c==null?void 0:c((e.clientX-v.left)/v.width),d=g().find(y=>{if(b!==void 0)return Number(y.dataset.place)===b;const w=o.current.getBoundingClientRect().left+y.offsetLeft;return e.clientX>=w&&e.clientX<w+y.offsetWidth}),n=d&&(R||!d.dataset.empty)?Number(d.dataset.place):-1;n!==t.over&&(t.over=n,h(n===r?-1:n),n>=0&&n!==r&&(x.current=performance.now(),C.select()))},onPointerUp:e=>f(e,!0),onPointerCancel:e=>f(e,!1)}),moved:()=>l.current,snapped:()=>performance.now()-x.current<160}}export{L as A,q as C,M as a,N as u};
