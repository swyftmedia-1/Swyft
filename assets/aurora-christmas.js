/* SWYFT seasonal switch: India time (IST), independent of visitor timezone. */
(() => {
'use strict';
if (window.self !== window.top) return;
window.SwyftSeasonal?.destroy?.();
let mode='', timer, host, stopped=false;
const christmasStart=Date.parse('2026-12-25T00:00:00+05:30');
const christmasEnd=Date.parse('2026-12-26T00:00:00+05:30');
const newYearStart=Date.parse('2027-01-01T00:00:00+05:30');
const end=Date.parse('2027-01-02T00:00:00+05:30');

const seasonAt=t=>t>=christmasStart&&t<christmasEnd
?'christmas':t>=newYearStart&&t<end?'newyear':'off';
// const seasonAt=t=>'newyear';
function christmas(){
/* Aurora Christmas — independent sitewide decorative layer.
   Set window.AuroraChristmasConfig before loading. No dependencies. */
(() => {
 'use strict';
 // Avoid duplicated decoration inside embedded pages.
 if (window.self !== window.top) return;
 const defaults={enabled:true, mobile:true, lights:true, greenery:true, ornaments:true,
  snow:true, sleigh:true, constellation:true, snowbank:true, snowman:true, frostMist:true,
  headerSelector:'.site-header, header, .intro > .top, .hero > .wrap > nav.nav', lightsOffset:0, zIndex:900,
  palette:'champagne', snowCount:120, mobileSnowCount:48, snowSpeed:1.05, snowOpacity:.94,
  lightSpacing:42, greenerySize:144, sleighSize:230, sleighInterval:40,
  largeSnowflakes:true, largeSnowflakeCount:12, mobileLargeSnowflakeCount:5,
  largeSnowflakeSize:66, largeSnowflakeSeconds:20,
  jingleBells:true, bellCount:3, mobileBellCount:1, bellSize:52, bellSeconds:28,
  festiveIcons:true, festiveIconCount:6, mobileFestiveIconCount:2, festiveIconSize:42, festiveIconSeconds:32,
  tree:true, cornerSize:38,
  constellationSize:125, constellationMorphSeconds:5, constellationAnchorSelector:'.hero', pointerInteraction:true,
  startDate:'2026-12-25', endDate:'2026-12-25', pauseSelector:'.menu-toggle[aria-expanded="true"], .services-nav-toggle[aria-expanded="true"], dialog[open], [aria-modal="true"]',
  hideOnSaveData:true};
 const cfg=Object.assign({},defaults,window.AuroraChristmasConfig||{});
 window.AuroraChristmas?.destroy?.();
 let disposed=false,cleanup=()=>{};
 const api={destroy(){disposed=true;document.removeEventListener('DOMContentLoaded',init);cleanup();}};
 window.AuroraChristmas=api;
 const num=(v,l,h,d)=>Math.max(l,Math.min(h,Number.isFinite(+v)?+v:d));
 const palettes={champagne:['#ffe3a1','#f9f3dc','#d5ae69','#6fc9ae'],classic:['#ffd66d','#f37878','#79d8ac','#8bc9f8'],frost:['#dcefff','#ffffff','#9ebbea','#c7b9ff'],brand:['#ffb296','#f9e4ae','#69e3cb','#a7a0ff']};
 const colors=palettes[cfg.palette]||palettes.champagne;
 const svg=(v,b)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${v}" aria-hidden="true">${b}</svg>`;
 const rnd=(i)=>{let n=Math.sin(i*127.1+311.7)*43758.5453;return n-Math.floor(n)};
 function pine(side){
  let b='';const branches=[[0,7,155,57],[1,8,93,105],[0,5,31,115],[15,5,177,23],[9,9,60,80]];
  branches.forEach(([x,y,X,Y],k)=>{b+=`<path d="M${x} ${y}Q${(x+X)/2+12} ${y+8} ${X} ${Y}" stroke="#435e4d" stroke-width="2" fill="none"/>`;
   for(let i=1;i<22;i++){let t=i/23,px=(1-t)**2*x+2*t*(1-t)*((x+X)/2+12)+t*t*X,py=(1-t)**2*y+2*t*(1-t)*(y+8)+t*t*Y,angle=Math.atan2(Y-y,X-x);
    for(let j of [-1,1]){let len=(11+16*rnd(i*13+k*90+j))*(1-t*.57),a=angle+j*(.67+rnd(i+k*22+j)*.7),ex=px+len*Math.cos(a),ey=py+len*Math.sin(a);b+=`<path d="M${px.toFixed(1)} ${py.toFixed(1)}Q${(px+len*.35*Math.cos(a)).toFixed(1)} ${(py+len*.35*Math.sin(a)-3).toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}" stroke="${['#1c483e','#356855','#56856b','#8da88b','#264c43'][(i+k+(j===1?2:0))%5]}" stroke-width="${1+rnd(i*7+k)*.7}" fill="none" stroke-linecap="round"/>`;}
   }});
  return svg('0 0 190 138',b+`<defs><radialGradient id="metal${side}" cx="29%" cy="24%"><stop stop-color="#fff3c5"/><stop offset=".36" stop-color="#d7b16c"/><stop offset=".8" stop-color="#916336"/><stop offset="1" stop-color="#5a3c24"/></radialGradient></defs><g stroke="#c3a46b" stroke-width=".8"><path d="M101 31v20M48 53v19"/><circle cx="101" cy="62" r="10" fill="url(#metal${side})"/><circle cx="48" cy="82" r="9" fill="url(#metal${side})"/></g><g fill="#e3bf7e"><rect x="98" y="49" width="6" height="4" rx="1"/><rect x="45" y="70" width="6" height="4" rx="1"/><circle cx="23" cy="34" r="2.7"/><circle cx="28" cy="39" r="2.5"/><circle cx="19" cy="40" r="2"/></g>`);
 }
 function ornament(type,id){let a=`<defs><linearGradient id="g${id}" x1="0" x2="1" y2="1"><stop stop-color="#fff1be"/><stop offset=".48" stop-color="#c9a05d"/><stop offset="1" stop-color="#77502a"/></linearGradient></defs>`;
  if(type==='star')a+=`<path d="M24 3 29 17 44 18 32 28 36 43 24 34 12 43 16 28 4 18 19 17Z" fill="url(#g${id})" stroke="#f4d899" stroke-width=".8"/><path d="M24 5v29M6 19l26 9M42 19 16 28" stroke="#fff0ba" opacity=".5" fill="none"/>`;
  if(type==='flake')a+=`<g stroke="#d9c391" stroke-width="1.6" fill="none" stroke-linecap="round">${Array.from({length:6},(_,i)=>`<g transform="rotate(${i*60} 24 24)"><path d="M24 24V3M24 13l-6-5m6 5 6-5M24 20l-8-6m8 6 8-6"/></g>`).join('')}<circle cx="24" cy="24" r="4"/></g>`;
  if(type==='bauble')a+=`<circle cx="24" cy="27" r="15" fill="url(#g${id})" stroke="#e7cc8b"/><rect x="20" y="8" width="8" height="5" rx="1" fill="#b4935d"/><path d="M10 26Q24 13 38 26M10 29Q24 42 38 29" fill="none" stroke="#fff1c2" opacity=".65"/><ellipse cx="18" cy="20" rx="3" ry="5" fill="#fff5d3" opacity=".55"/>`;
  return svg('0 0 48 48',a);
 }
 // Original, self-contained vector artwork; no emoji or external assets.
 function fallingCrystal(){
  const branches=Array.from({length:6},(_,i)=>`<g transform="rotate(${i*60} 30 30)"><path d="M30 30V5M30 14l-6-6m6 6 6-6M30 23l-10-8m10 8 10-8"/></g>`).join('');
  return svg('0 0 60 60',`<g fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="#507898" stroke-opacity=".65" stroke-width="4.2">${branches}</g><g stroke="#f7fcff" stroke-width="2.6">${branches}</g><path d="M30 24l5.2 3v6l-5.2 3-5.2-3v-6z" fill="#d8efff" stroke="#ffffff" stroke-width="1.3"/></g>`);
 }
 function goldenBell(id){
  return svg('0 0 64 72',`<defs><linearGradient id="bell${id}" x1="0%" y1="0%" x2="100%" y2="70%"><stop stop-color="#986023"/><stop offset=".22" stop-color="#e9b853"/><stop offset=".43" stop-color="#fff0aa"/><stop offset=".62" stop-color="#d6a13f"/><stop offset="1" stop-color="#8c511c"/></linearGradient><linearGradient id="ribbon${id}" x1="0%" y1="0%" x2="100%" y2="100%"><stop stop-color="#ed6370"/><stop offset=".5" stop-color="#b42b43"/><stop offset="1" stop-color="#751a2b"/></linearGradient></defs><g transform="rotate(-9 32 37)"><path d="M28 16V12a4 4 0 0 1 8 0v4" fill="none" stroke="#bd8a37" stroke-width="3"/><circle cx="32" cy="58" r="5.8" fill="#b87e27" stroke="#f3d17b" stroke-width="1.4"/><path d="M13 47c5-5 6-11 7-20 1-9 5-13 12-13s11 4 12 13c1 9 2 15 7 20l3 5H10Z" fill="url(#bell${id})" stroke="#b17b30" stroke-width="1.2"/><path d="M11 51q21-6 42 0v3q-21 7-42 0Z" fill="url(#bell${id})" stroke="#f6d786" stroke-width="1.1"/><path d="M22 26q-1 13-5 18" fill="none" stroke="#fff8d5" stroke-width="2.1" stroke-linecap="round" opacity=".8"/><path d="M13 47q19-4 38 0" fill="none" stroke="#fff1ad" stroke-width="1.5"/><g fill="url(#ribbon${id})" stroke="#8e2336" stroke-width=".8"><path d="M30 12C22 2 12 4 15 11c2 4 8 5 15 4l-8 11 7-3 2 5 3-12C42 19 52 12 48 6c-3-5-11 0-15 6Z"/><rect x="29" y="10" width="7" height="7" rx="2"/></g></g>`);
 }
 function festiveArt(kind,id){
  const gold='#e6bb67', red='#b93346', green='#326a55', white='#fff7e8';
  let art='';
  if(kind==='gift')art=`<rect x="9" y="26" width="42" height="28" rx="3" fill="${red}" stroke="#762b38"/><rect x="6" y="20" width="48" height="11" rx="3" fill="#d14c59"/><path d="M30 20V54" stroke="${gold}" stroke-width="8"/><path d="M30 20C8 20 12 3 22 10L30 20C49 3 56 18 30 20" fill="none" stroke="${gold}" stroke-width="4" stroke-linecap="round"/>`;
  if(kind==='candy')art=`<path d="M17 54V20a13 13 0 0 1 26 0v7" stroke="#93404a" stroke-width="13" stroke-linecap="round" fill="none"/><path d="M17 54V20a13 13 0 0 1 26 0v7" stroke="${white}" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M17 54V20a13 13 0 0 1 26 0v7" stroke="${red}" stroke-width="10" stroke-dasharray="8 9" fill="none"/>`;
  if(kind==='stocking')art=`<path d="M20 12h25v22q0 9-8 13l-18 8q-15 5-16-6-1-6 7-10l10-5Z" fill="${red}" stroke="#862d39" stroke-width="1.5"/><rect x="17" y="8" width="31" height="12" rx="4" fill="${white}"/><path d="M9 41q12-3 16 10" stroke="${gold}" stroke-width="2" fill="none"/><path d="M43 10V4q8-3 8 5" fill="none" stroke="${gold}" stroke-width="2"/>`;
  if(kind==='ginger')art=`<g fill="none" stroke="#b47b49" stroke-linecap="round" stroke-linejoin="round"><path d="M30 24V42M30 28 13 34M30 28 47 34M30 40 20 54M30 40 40 54" stroke-width="13"/><circle cx="30" cy="15" r="12" fill="#bd8752" stroke="none"/></g><g fill="${white}"><circle cx="26" cy="13" r="1.7"/><circle cx="34" cy="13" r="1.7"/><circle cx="30" cy="30" r="2"/><circle cx="30" cy="37" r="2"/></g><path d="M25 18q5 5 10 0M13 30l2 7m30-7-2 7M17 49l6 5m14-5 6 5" stroke="${white}" stroke-width="1.8" fill="none"/>`;
  if(kind==='santa')art=`<path d="M15 26Q12 5 31 4q13 0 22 18L43 28Z" fill="${red}"/><circle cx="51" cy="21" r="5" fill="${white}"/><circle cx="30" cy="33" r="17" fill="#efd0ad"/><path d="M11 33Q11 57 30 58q20 0 19-25l-8 4-11-3-11 3Z" fill="${white}"/><rect x="10" y="23" width="41" height="9" rx="4" fill="${white}"/><g fill="#49342e"><circle cx="24" cy="34" r="1.6"/><circle cx="36" cy="34" r="1.6"/></g><circle cx="30" cy="39" r="3" fill="#e4aa91"/><path d="M26 46q4 3 8 0" stroke="#ae5b51" fill="none" stroke-width="1.5"/>`;
  if(kind==='ball')art=`<defs><radialGradient id="ball${id}" cx="30%" cy="25%"><stop stop-color="#a8e2b9"/><stop offset=".45" stop-color="#4a9573"/><stop offset="1" stop-color="#1d4b3f"/></radialGradient></defs><circle cx="30" cy="34" r="21" fill="url(#ball${id})" stroke="#25634f"/><rect x="24" y="8" width="12" height="7" rx="2" fill="${gold}"/><path d="M30 8V3q5-2 5 3" stroke="${gold}" fill="none" stroke-width="2"/><path d="M11 28q19 13 38 0M13 43q17-11 34 0" stroke="${gold}" fill="none" stroke-width="4"/><ellipse cx="22" cy="23" rx="4" ry="6" fill="#fff" opacity=".34"/>`;
  return svg('0 0 60 60',art);
 }
 const treeArt=svg('0 0 80 106',`<path d="M37 84h7v17h-7z" fill="#88623e"/><path d="M40 9 19 39h10L10 65h14L2 92h76L56 65h14L51 39h10Z" fill="#326a55" stroke="#244d3f"/><path d="M40 15 24 38l16-5 16 5M40 42 16 65l24-7 24 7M40 68 8 90l32-8 32 8" fill="#a5bfb0"/><path d="M40 0l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1Z" fill="#e6bb67"/><g fill="#e6bb67"><circle cx="33" cy="40" r="3"/><circle cx="53" cy="69" r="3.5"/><circle cx="25" cy="77" r="3"/></g><g fill="#b93346"><circle cx="46" cy="53" r="3"/><circle cx="37" cy="66" r="3"/><circle cx="56" cy="83" r="3"/></g>`);
  const deer = `<g fill="#caa66a" stroke="#e9ce96" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M0 18q10-9 25-2l8-12 10 1 5 5-4 5-8-1-5 15-14 2-9-4-8 1z"/><path d="m9 27-9 13m15-10 8 12m4-14 14 7m-8-13 12 4M36 5l-5-10m5 10 5-12m-8 6-6-3m13 2 6-3" fill="none" stroke-width="2"/><circle cx="43" cy="9" r="1" fill="#33291d" stroke="none"/></g>`;
  const sleighArt = svg('0 0 300 83', `<g fill="none" stroke="#d9b575" stroke-width="1.5"><path d="M66 49Q120 65 159 35T250 30"/><path d="M3 67h78q17 0 15-10M16 67l8-15m43 15-5-13" stroke-width="2.8"/></g><path d="M6 38q10 18 19 15h49q14-3 18-19l-13 6H42L25 29 10 30Z" fill="#8c2834" stroke="#e2b970" stroke-width="1.6"/><path d="M19 51h53" stroke="#e6c487" stroke-width="1.5"/><path d="M17 35Q7 21 20 14q14-8 22 9l4 15Z" fill="#476454" stroke="#a9a681"/><g><circle cx="57" cy="19" r="8" fill="#efd9b7"/><path d="M48 18q-4-13 9-14l12 9-2 6z" fill="#9c303c"/><path d="M47 18h20" stroke="#fff1d9" stroke-width="3"/><circle cx="70" cy="13" r="3" fill="#fff1d9"/><path d="M50 21q1 15 12 11l6-10-8 4z" fill="#f6eee0"/><path d="M46 39q-2-12 9-11l12 5 7 10Z" fill="#a83240" stroke="#e2b970"/><path d="M63 34l12 3" stroke="#eecb95" stroke-width="3"/></g><g transform="translate(126 27)">${deer}</g><g transform="translate(204 16)">${deer}</g><g fill="#f7dfa6"><circle cx="4" cy="51" r="1.5"/><circle cx="12" cy="74" r="1"/><circle cx="99" cy="47" r="1.5"/></g>`);
  const snowmanArt = svg('0 0 80 115', `<g fill="#f2f0e7" stroke="#cad4cd"><circle cx="40" cy="79" r="29"/><circle cx="40" cy="43" r="20"/></g><path d="M18 30h44v5H18zm9 0V12h26v18" fill="#273e39"/><path d="M27 24h26" stroke="#bb9458" stroke-width="4"/><path d="M24 56q16 8 32 0l-1 9-10 1 1 17-8-2-3-14-11-3z" fill="#8b303b"/><g fill="#30423d"><circle cx="34" cy="40" r="2"/><circle cx="47" cy="40" r="2"/><circle cx="40" cy="75" r="2"/><circle cx="40" cy="86" r="2"/></g><path d="M40 44l13 5-13 2" fill="#c78b49"/><path d="M13 76 2 59m65 17 11-16" stroke="#8a7350" stroke-width="2"/>`);

 function init(){
  if(disposed||!cfg.enabled||!document.body||!Element.prototype.attachShadow||cfg.hideOnSaveData&&navigator.connection?.saveData)return;
  const inSeason=()=>seasonAt(Date.now())==='christmas';
  if(!inSeason())return;
  const small=matchMedia('(max-width: 767px)'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const host=document.createElement('div');host.id='aurora-christmas-overlay';host.setAttribute('aria-hidden','true');host.inert=true;
  host.style.cssText=`all:initial!important;position:fixed!important;inset:0!important;display:block!important;pointer-events:none!important;overflow:hidden!important;z-index:${Math.round(num(cfg.zIndex,0,2147483647,900))}!important;`;
  const root=host.attachShadow({mode:'open'});
  root.innerHTML=`<style>
   :host{--edge:0px;--green:${num(cfg.greenerySize,50,260,164)}px;--sleigh:${num(cfg.sleighSize,100,480,265)}px;--cycle:${num(cfg.sleighInterval,15,180,35)}s}
   *{box-sizing:border-box;pointer-events:none!important} #stage{position:absolute;inset:0;overflow:hidden}svg{display:block;width:100%;height:100%;overflow:visible}canvas{position:absolute;inset:0;width:100%;height:100%}
   #lights{position:absolute;top:var(--edge);left:0;width:100%;height:40px;overflow:hidden}.bulb{animation:twinkle 4.8s ease-in-out infinite alternate}@keyframes twinkle{0%,18%{opacity:.48}80%,100%{opacity:1}}
   .green{position:absolute;top:var(--edge);width:var(--green);height:calc(var(--green)*.73);opacity:.98}.left{left:0}.right{right:0;transform:scaleX(-1)}
   .orn{position:absolute;width:var(--size);height:var(--size);top:calc(var(--edge) + var(--hang));transform-origin:50% calc(-1 * var(--hang));animation:sway 6s ease-in-out infinite;filter:drop-shadow(0 2px 4px #4c341c35)}.orn:before{content:'';position:absolute;bottom:95%;left:50%;height:var(--hang);width:1px;background:#b9a476;opacity:.75}@keyframes sway{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg)}}
   #falling-decor{position:absolute;top:var(--edge);right:0;bottom:0;left:0;overflow:hidden;pointer-events:none}
   .falling-item{position:absolute;left:var(--x);top:0;width:var(--size);height:var(--size);opacity:var(--alpha);animation:aurora-fall var(--duration) linear infinite;animation-delay:var(--delay);will-change:transform}
   .falling-item svg{animation:aurora-crystal-turn var(--turn) linear infinite;filter:drop-shadow(0 1px 2px #203e6240)}
   .falling-item.icon svg{animation:aurora-bell-swing 5s ease-in-out infinite;filter:drop-shadow(0 2px 3px #51361945)}
   .falling-item.bell svg{animation:aurora-bell-swing 3.4s ease-in-out infinite;transform-origin:50% 18%;filter:drop-shadow(0 2px 3px #51361945)}
   @keyframes aurora-fall{0%{transform:translate3d(0,calc(-1 * var(--size) - 8px),0)}25%{transform:translate3d(var(--drift),calc(25vh - var(--size)),0)}50%{transform:translate3d(calc(-.35 * var(--drift)),50vh,0)}75%{transform:translate3d(var(--drift),75vh,0)}100%{transform:translate3d(0,calc(100vh + var(--size)),0)}}
   @keyframes aurora-crystal-turn{to{transform:rotate(360deg)}}
   @keyframes aurora-bell-swing{0%,100%{transform:rotate(-16deg)}50%{transform:rotate(16deg)}}
   @media(max-width:767px){.falling-item{width:calc(var(--size)*.66);height:calc(var(--size)*.66)}.falling-item.desktop-only{display:none}}
   @media(min-width:768px){.falling-item.mobile-only{display:none}}
   #sleigh{position:absolute;left:0;top:calc(var(--edge) + 63px);width:var(--sleigh);height:calc(var(--sleigh)*.277);animation:flight var(--cycle) linear infinite;filter:drop-shadow(0 3px 7px #291b1555)}
   @keyframes flight{0%{transform:translate3d(calc(-1 * var(--sleigh) - 90px),10px,0)}8%{transform:translate3d(16vw,0,0)}16%{transform:translate3d(50vw,-15px,0)}24%{transform:translate3d(84vw,-6px,0)}30%,100%{transform:translate3d(calc(100vw + 100px),9px,0)}}
   #sleigh:before{content:'';position:absolute;right:94%;top:64%;width:100px;height:23px;background:radial-gradient(ellipse at right,#f3d28b99,transparent 65%);filter:blur(2px)}
   #tree,#snowman{position:absolute;bottom:5px;width:${num(cfg.cornerSize,35,110,38)}px;height:calc(${num(cfg.cornerSize,35,110,38)}px * 1.3)}#tree{left:8px}#snowman{right:8px}#bank{position:absolute;bottom:0;left:0;width:100%;height:12px;overflow:hidden;opacity:.88}#bank svg{overflow:hidden}#mist{position:absolute;inset:0; background:linear-gradient(to right,rgba(205,229,249,.13),transparent 24px),linear-gradient(to left,rgba(205,229,249,.13),transparent 24px),linear-gradient(to top,rgba(220,239,255,.24),transparent 42px); } .paused *{animation-play-state:paused!important}
   @media(max-width:767px){:host{--green:min(${num(cfg.greenerySize,50,260,164)}px,96px);--sleigh:min(${num(cfg.sleighSize,100,480,265)}px,155px)}#lights{height:28px}.orn{scale:.68;transform-origin:50% 0}.orn.extra{display:none}#sleigh{top:calc(var(--edge) + 33px)}#tree,#snowman{width:26px;height:36px;bottom:3px}#bank{height:7px}#mist{opacity:.65}}
   @media(prefers-reduced-motion:reduce){#stage{display:none!important}}
  </style><div id="stage"></div>`;
  const stage=root.querySelector('#stage');
  const add=(id,cls,html)=>{const e=document.createElement('div');if(id)e.id=id;if(cls)e.className=cls;e.innerHTML=html;stage.append(e);return e;};
  if(cfg.frostMist)add('mist','','');
  let canvas=null,ctx=null;
  if(cfg.snow||cfg.constellation||cfg.sleigh){canvas=document.createElement('canvas');stage.append(canvas);ctx=canvas.getContext('2d');}
  const lights=cfg.lights?add('lights','',''):null;
  if(cfg.greenery){add('','green left',pine('L'));add('','green right',pine('R'));}
  if(cfg.ornaments){[['star',17,34,'left','10%'],['bauble',23,48,'right','10%'],['flake',18,78,'right','3%'],['flake',15,66,'left','4%']].forEach(([type,size,hang,side,offset],i)=>{const e=add('',`orn ${i>1?'extra':''}`,ornament(type,i));e.style.cssText=`--size:${size}px;--hang:${hang}px;${side}:${offset};animation-delay:-${i*1.4}s;`;});}
  if(cfg.largeSnowflakes||cfg.jingleBells||cfg.festiveIcons){
   const falling=add('falling-decor','','');
   const lanes=[4,88,20,73,11,93,43,60,28,81,6,95];
   function populate(kind,count,mobile){
    const total=Math.round(num(count,0,12,0));
    for(let i=0;i<total;i++){
     const isBell=kind==='bell', isIcon=kind==='icon', n=i+(isBell?5:isIcon?9:0), size=num(isBell?cfg.bellSize:isIcon?cfg.festiveIconSize:cfg.largeSnowflakeSize,18,72,46)*(0.72+rnd(n+78)*.28), duration=num(isBell?cfg.bellSeconds:isIcon?cfg.festiveIconSeconds:cfg.largeSnowflakeSeconds,8,65,22)*(.85+rnd(n+56)*.35);
     const item=document.createElement('div');item.className=`falling-item ${kind} ${mobile?'mobile-only':'desktop-only'}`;
     const x=isIcon?(mobile?[5,84][i%2]:[7,86,15,79,4,91][i%6]):mobile?[3,82,54,18,68,10][n%6]:lanes[n%lanes.length];
     item.style.cssText=`--x:${x}%;--size:${size.toFixed(1)}px;--duration:${duration.toFixed(2)}s;--delay:-${(duration*((i+.37)/(total||1))).toFixed(2)}s;--turn:${(10+rnd(n+55)*9).toFixed(1)}s;--drift:${(n%2?-1:1)*(12+rnd(n+19)*18)}px;--alpha:${isBell?.92:.83};`;
     item.innerHTML=isBell?goldenBell(`${mobile?'m':'d'}${i}`):isIcon?festiveArt(['gift','candy','stocking','ginger','santa','ball'][i%6],`${mobile?'m':'d'}${i}`):fallingCrystal();falling.append(item);
    }
   }
   if(cfg.largeSnowflakes){populate('crystal',cfg.largeSnowflakeCount,false);populate('crystal',cfg.mobileLargeSnowflakeCount,true);}
   if(cfg.jingleBells){populate('bell',cfg.bellCount,false);populate('bell',cfg.mobileBellCount,true);}
   if(cfg.festiveIcons){populate('icon',cfg.festiveIconCount,false);populate('icon',cfg.mobileFestiveIconCount,true);}
  }
  const sleigh=cfg.sleigh?add('sleigh','',sleighArt):null;
  if(cfg.tree)add('tree','',treeArt);
  if(cfg.snowman)add('snowman','',snowmanArt);
  if(cfg.snowbank)add('bank','',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 12" preserveAspectRatio="none" aria-hidden="true"><path fill="#dcecf7" d="M0 7 C100 3 170 8 270 6 S430 4 540 7 S720 8 850 5 S1050 8 1160 5 S1340 7 1440 4 V12 H0Z"/><path fill="#f8fcff" d="M0 9 C130 6 220 10 360 8 S570 9 720 8 S930 6 1080 9 S1320 7 1440 8 V12 H0Z"/></svg>`);
  document.body.append(host);
  const query=s=>{try{return s?document.querySelector(s):null;}catch{return null;}};
  let header=query(cfg.headerSelector),anchor=query(cfg.constellationAnchorSelector),edge=0,w=0,h=0,frame=0,last=0,elapsed=0,flakes=[],dots=[],trail=[],pointer={x:-9999,y:-9999},active=false;
  function position(){const next=Math.max(0,Math.min(innerHeight,(header?header.getBoundingClientRect().bottom:0)+num(cfg.lightsOffset,-300,300,0)));if(next!==edge){edge=next;host.style.setProperty('--edge',edge+'px');}}
  // Sample paths to build a small, independent morphing particle sculpture.
  const N=185;const shapes=[[],[],[]];
  for(let i=0;i<N;i++){
   let t=i/N,u=rnd(i+60),v=rnd(i+230);
   // layered triangular fir with trunk and star
   let tier=i%3,yy=-.76+tier*.43+u*.64,spread=(u*.54+.025)*(1+tier*.17),xx=(v*2-1)*spread;
   if(i<12){xx=(v-.5)*.17;yy=.58+u*.24;}else if(i<25){let a=i*.48;xx=Math.cos(a)*.12;yy=-.91+Math.sin(a)*.12;}
   shapes[0].push([xx,yy]);
   // sixfold crystal, including forked arms
   let arm=i%6,a=arm*Math.PI/3-Math.PI/2,rr=.12+u*.74,side=i%4===0?-1:i%4===1?1:0,off=side*v*.24;
   shapes[1].push([Math.cos(a)*rr-Math.sin(a)*off,Math.sin(a)*rr+Math.cos(a)*off]);
   // outline of an eight-point star, with fine inner points
   let seg=Math.floor(t*16),f=t*16-seg,a1=seg*Math.PI/8-Math.PI/2,a2=(seg+1)*Math.PI/8-Math.PI/2,r1=seg%2?.28:.86,r2=seg%2?.86:.28;
   shapes[2].push([(1-f)*Math.cos(a1)*r1+f*Math.cos(a2)*r2+(u-.5)*.045,(1-f)*Math.sin(a1)*r1+f*Math.sin(a2)*r2+(v-.5)*.045]);
  }
  function resize(){position();w=host.clientWidth;h=host.clientHeight;
   if(lights&&w){const step=num(cfg.lightSpacing,22,100,42),wave=step*6;let wire='M0 2',bulbs='';for(let x=0;x<w;x+=wave)wire+=` Q${x+wave/2} 30 ${x+wave} 2`;
    for(let x=step/2,i=0;x<w;x+=step,i++){let t=x%wave/wave,y=2+56*t*(1-t),c=colors[i%colors.length];bulbs+=`<g class="bulb" style="animation-delay:-${(i*.67)%4.8}s"><circle cx="${x}" cy="${y+10}" r="8" fill="${c}" opacity=".15"/><path d="M${x} ${y}v4" stroke="#7e8060" stroke-width="1.4"/><rect x="${x-2}" y="${y+3}" width="4" height="4" rx="1" fill="#8e7954"/><ellipse cx="${x}" cy="${y+10}" rx="3.2" ry="5" fill="${c}"/><ellipse cx="${x-1}" cy="${y+8}" rx=".85" ry="2" fill="#fff" opacity=".85"/></g>`;}
    lights.innerHTML=svg(`0 0 ${w} 40`,`<path d="${wire}" stroke="#63765b" stroke-width="1.3" fill="none"/>${bulbs}`).replace('<svg ','<svg preserveAspectRatio="none" ');}
   if(ctx){let dpr=Math.min(devicePixelRatio||1,1.5);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);flakes=Array.from({length:cfg.snow?Math.round(num(small.matches?cfg.mobileSnowCount:cfg.snowCount,0,200,64)):0},()=>({x:Math.random()*w,y:Math.random()*h,r:1.25+Math.random()**1.5*3.8,v:12+Math.random()*28,p:Math.random()*6.28,a:.55+Math.random()*.45}));dots=[];trail=[];}
  }
  function tick(t){frame=0;if(!active||!ctx)return;frame=requestAnimationFrame(tick);if(last&&t-last<30)return;const dt=last?Math.min(.08,(t-last)/1000):0;last=t;elapsed+=dt;ctx.clearRect(0,0,w,h);
   for(const f of flakes){f.y+=f.v*num(cfg.snowSpeed,.1,4,1)*dt;f.x+=Math.sin(f.p)*10*dt;f.p+=dt*.6;if(f.y>h+7){f.y=edge-7;f.x=Math.random()*w;}if(f.x<0)f.x=w;if(f.x>w)f.x=0;if(f.y<edge)continue;ctx.globalAlpha=f.a*num(cfg.snowOpacity,0,1,.75);ctx.fillStyle='#fffaf2';ctx.strokeStyle='rgba(100,130,160,.65)';ctx.lineWidth=.8;ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,6.283);ctx.fill();ctx.stroke();}
   // Decorative particle sculpture stays in a small edge zone, never replaces the site's logo.
   if(cfg.constellation&&!small.matches&&w>=1100&&h-edge>350){const size=num(cfg.constellationSize,65,190,125),cx=w-size*.57-16,cy=Math.max(edge+size*.6+20,Math.min(h-size*.56-23,(anchor&&anchor.getBoundingClientRect().bottom>edge+size*1.5?anchor.getBoundingClientRect().bottom:h)-size*.56-23)),period=num(cfg.constellationMorphSeconds,3,20,5),phase=elapsed/period,k=Math.floor(phase)%3,f=phase%1,m=Math.min(1,Math.max(0,(f-.57)/.43)),ease=m*m*(3-2*m);
    if(!dots.length)dots=shapes[k].map(([x,y])=>({x:cx+x*size*.5,y:cy+y*size*.5}));
    for(let i=0;i<N;i++){const a=shapes[k][i],b=shapes[(k+1)%3][i],d=dots[i];let x=cx+(a[0]+(b[0]-a[0])*ease)*size*.5+Math.sin(elapsed*2+i)*.9,y=cy+(a[1]+(b[1]-a[1])*ease)*size*.5+Math.cos(elapsed*1.7+i)*.9;
     if(cfg.pointerInteraction){let dx=x-pointer.x,dy=y-pointer.y,dist=Math.hypot(dx,dy);if(dist<56){let force=(1-dist/56)*26;x+=dx/(dist||1)*force;y+=dy/(dist||1)*force;}}
     d.x+=(x-d.x)*Math.min(1,dt*9);d.y+=(y-d.y)*Math.min(1,dt*9);ctx.fillStyle=colors[i%colors.length];ctx.globalAlpha=.48+.42*(.5+.5*Math.sin(elapsed*2+i));ctx.beginPath();ctx.arc(d.x,d.y,.65+rnd(i)*.85,0,6.283);ctx.fill();ctx.strokeStyle='rgba(110,100,82,.3)';ctx.lineWidth=.45;ctx.stroke();}
   }
   // A small, fading gold dust wake behind the sleigh.
   if(sleigh){let r=sleigh.getBoundingClientRect();if(r.right>0&&r.left<w&&r.top>edge){for(let i=0;i<2;i++)trail.push({x:r.left+10+Math.random()*18,y:r.top+r.height*.65+(Math.random()-.5)*15,life:1,r:.6+Math.random()*1.7});}}
   trail=trail.filter(p=>p.life>0);for(const p of trail){p.life-=dt*.85;p.x-=dt*21;p.y+=dt*5;ctx.globalAlpha=Math.max(0,p.life)*.65;ctx.fillStyle=colors[0];ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.283);ctx.fill();}ctx.globalAlpha=1;
  }
  function sync(){const hide=!inSeason()||reduce.matches||(!cfg.mobile&&small.matches)||!!query(cfg.pauseSelector);stage.style.display=hide?'none':'';stage.classList.toggle('paused',hide||document.hidden);active=!hide&&!document.hidden;if(frame)cancelAnimationFrame(frame);frame=0;last=0;if(ctx&&active)frame=requestAnimationFrame(tick);}
  const onResize=()=>{resize();sync();},move=e=>{pointer.x=e.clientX;pointer.y=e.clientY;},leave=()=>{pointer.x=pointer.y=-9999;};
  window.addEventListener('resize',onResize,{passive:true});window.addEventListener('scroll',position,{passive:true});document.addEventListener('visibilitychange',sync);small.addEventListener('change',onResize);reduce.addEventListener('change',sync);
  if(cfg.pointerInteraction){window.addEventListener('pointermove',move,{passive:true});document.documentElement.addEventListener('pointerleave',leave);}
  const ro=header&&typeof ResizeObserver!=='undefined'?new ResizeObserver(position):null;ro?.observe(header);
  // Watch menu/dialog state, but avoid reacting to our own animation styles.
  let pausedByUI=!!query(cfg.pauseSelector);const mo=new MutationObserver(()=>{const next=!!query(cfg.pauseSelector);if(next!==pausedByUI){pausedByUI=next;sync();}});if(cfg.pauseSelector)mo.observe(document.body,{subtree:true,attributes:true,attributeFilter:['aria-expanded','open','aria-modal'],childList:true});
  const timer=setInterval(sync,60000);
  cleanup=()=>{active=false;if(frame)cancelAnimationFrame(frame);clearInterval(timer);ro?.disconnect();mo.disconnect();window.removeEventListener('resize',onResize);window.removeEventListener('scroll',position);document.removeEventListener('visibilitychange',sync);small.removeEventListener('change',onResize);reduce.removeEventListener('change',sync);window.removeEventListener('pointermove',move);document.documentElement.removeEventListener('pointerleave',leave);host.remove();};
  resize();sync();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

}
function newyear(){
 if(!document.body||!Element.prototype.attachShadow||navigator.connection?.saveData)return;
 host=document.createElement('div');host.setAttribute('aria-hidden','true');host.inert=true;
 host.style.cssText='all:initial!important;position:fixed!important;inset:0!important;pointer-events:none!important;z-index:900!important;overflow:hidden!important;';
 const root=host.attachShadow({mode:'open'});
 root.innerHTML=`<style>
 *{box-sizing:border-box;pointer-events:none}.stage{position:absolute;inset:0;overflow:hidden}.edge{position:absolute;inset:0;background:radial-gradient(ellipse at 0% 30%,#e7b85a24,transparent 20%),radial-gradient(ellipse at 100% 65%,#b9d8ff20,transparent 20%),radial-gradient(ellipse at 50% 110%,#e7b85a28,transparent 35%)}
 .line{position:absolute;bottom:0;left:0;right:0;height:3px;background:linear-gradient(90deg,transparent,#d6ae64,#fff0c2,#d6ae64,transparent);box-shadow:0 0 14px #e9bf78}
 .mark{position:absolute;right:18px;bottom:20px;width:120px;height:78px;display:grid;place-content:center;text-align:center;border:1px solid #e9c77a99;border-radius:14px;background:linear-gradient(145deg,#101e31f5,#25384bf5);box-shadow:0 5px 25px #0004,inset 0 0 18px #e9c77a15;color:#ffe4a2;font:700 33px/36px system-ui;letter-spacing:3px}.mark small{font:600 8px/14px system-ui;letter-spacing:2px;color:#fff}.mark b{font:500 8px/12px system-ui;letter-spacing:1px;color:#e8c77f}
 .spark{position:absolute;left:var(--x);top:-20px;width:var(--s);height:var(--h);background:linear-gradient(135deg,#fff9,var(--c) 45%,#fff8);border-radius:var(--r);opacity:0;animation:fall var(--d) linear infinite;animation-delay:var(--delay)}
 @keyframes fall{0%{transform:translate(0,0) rotate(0);opacity:0}8%{opacity:.9}80%{opacity:.65}100%{transform:translate(var(--drift),110vh) rotate(680deg);opacity:0}}
 .burst{position:absolute;left:var(--x);top:var(--y);width:0;height:0}.ray{position:absolute;width:var(--s);height:2px;border-radius:100%;background:linear-gradient(90deg,transparent,var(--c),#fff);box-shadow:0 0 5px var(--c);opacity:0;animation:explode 5.8s cubic-bezier(.12,.65,.35,1) infinite;animation-delay:var(--delay);transform-origin:0 50%}
 @keyframes explode{0%{opacity:0;transform:rotate(var(--a)) translateX(0) scaleX(.2)}5%{opacity:1}30%{opacity:.85}58%,100%{opacity:0;transform:rotate(var(--a)) translateX(var(--dist)) scaleX(.25)}}
 .halo{position:absolute;width:110px;height:110px;left:-55px;top:-55px;border-radius:50%;background:radial-gradient(circle,#fff4c888,transparent 65%);animation:flash 5.8s infinite;animation-delay:var(--delay);opacity:0}@keyframes flash{0%,12%,100%{opacity:0}4%{opacity:.7}}
 .star{position:absolute;left:var(--x);top:var(--y);width:12px;height:12px;background:#fff1c2;clip-path:polygon(50% 0,59% 40%,100% 50%,59% 60%,50% 100%,41% 60%,0 50%,41% 40%);animation:twinkle 3s ease-in-out infinite;animation-delay:var(--delay)}@keyframes twinkle{0%,100%{opacity:.15;transform:scale(.45)}50%{opacity:.9;transform:scale(1.2)}}
 @media(max-width:767px){.desktop{display:none}.mark{width:86px;height:54px;font-size:23px;line-height:25px;right:8px;bottom:10px}.mark small,.mark b{font-size:6px;line-height:9px;letter-spacing:1px}.burst{scale:.6}} @media(prefers-reduced-motion:reduce){.spark,.burst,.star{display:none}} :host([data-paused]) .stage{display:none}:host([data-paused]) *{animation-play-state:paused!important}
 </style><div class="stage"><div class="edge"></div><div class="line"></div><div class="mark"><small>HAPPY NEW YEAR</small>2027<b>NEW POSSIBILITIES</b></div></div>`;
 const stage=root.querySelector('.stage'),colors=['#e8b95f','#fff0c4','#b8d6ee','#ffffff','#d9a6e7'];
 for(let i=0;i<104;i++){const p=document.createElement('i');p.className='spark'+(i>=36?' desktop':'');p.style.cssText=`--x:${(i*37.17)%100}%;--s:${2+i%5}px;--h:${i%3?3+i%7:2+i%5}px;--c:${colors[i%5]};--r:${i%3?'1px':'50%'};--d:${7+i%10}s;--delay:-${i*.83}s;--drift:${i%2?65:-65}px`;stage.append(p);}
 for(let i=0;i<6;i++){const b=document.createElement('div');b.className='burst'+(i>=2?' desktop':'');b.style.cssText=`--x:${i%2?91:9}%;--y:${[23,33,52,62,79,80][i]}%;--delay:-${i*.97}s`;const halo=document.createElement('i');halo.className='halo';b.append(halo);for(let j=0;j<40;j++){const r=document.createElement('i');r.className='ray';r.style.cssText=`--a:${j*9}deg;--c:${colors[(i+j%3)%5]};--dist:${35+(j*17)%66}px;--s:${8+j%9}px;--delay:-${i*.97+(j%2)*.12}s`;b.append(r);}stage.append(b);}
 for(let i=0;i<24;i++){const s=document.createElement('i');s.className='star'+(i>=10?' desktop':'');s.style.cssText=`--x:${i%2?88+(i*3)%10:2+(i*3)%10}%;--y:${12+(i*19)%76}%;--delay:-${i*.41}s`;stage.append(s);}
 document.body.append(host);
}
function sync(){if(stopped)return;const next=seasonAt(Date.now());if(next!==mode){window.AuroraChristmas?.destroy?.();host?.remove();host=null;mode=next;if(next==='christmas')christmas();if(next==='newyear')newyear();}if(host)host.toggleAttribute('data-paused',document.hidden||!!document.querySelector('.menu-toggle[aria-expanded="true"], .services-nav-toggle[aria-expanded="true"], dialog[open], [aria-modal="true"]'));clearTimeout(timer);const now=Date.now();const boundary=[christmasStart,christmasEnd,newYearStart,end].find(t=>t>now);if(boundary)timer=setTimeout(sync,Math.min(1000,Math.max(1,boundary-now)));}
window.SwyftSeasonal={destroy(){stopped=true;clearTimeout(timer);document.removeEventListener('visibilitychange',sync);document.removeEventListener('DOMContentLoaded',sync);window.AuroraChristmas?.destroy?.();host?.remove();}};
document.addEventListener('visibilitychange',sync);if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',sync,{once:true});else sync();
})();
