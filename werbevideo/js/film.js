/* Zeitachse des Werbevideos 2027, Fassung 2 (165 s). GSAP; die Zeiten der Szenen stehen in window.ZEIT (index.html).
 * Die Szenen des Entwurfs sind auf ihrer alten Zeit gebaut und werden als Abschnitte eingehängt (abschnitt(), master.add). */
(function(){
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
let seed=20261002; const rnd=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
let uid=0; const U=()=>'e'+(uid++);
/* ---------- Embleme (eigene Entwuerfe) ---------- */
const gr=(id,a,b)=>`<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const box=(p,a,b,inner,defs='')=>`<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><defs>${gr(p+'g',a,b)}<radialGradient id="${p}s" cx=".28" cy=".18" r=".85"><stop offset="0" stop-color="#fff" stop-opacity=".32"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/></radialGradient>${defs}</defs><rect width="200" height="200" rx="44" fill="url(#${p}g)"/>${inner}<rect width="200" height="200" rx="44" fill="url(#${p}s)"/><rect x="1.5" y="1.5" width="197" height="197" rx="43" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="3"/></svg>`;
const star=(cx,cy,R,r)=>{let s='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r:R;s+=(cx+q*Math.cos(a)).toFixed(1)+','+(cy+q*Math.sin(a)).toFixed(1)+' '}return s};
const EM={
 brain:p=>{const N=[[68,82],[94,60],[126,62],[148,88],[136,120],[106,132],[76,118],[100,96],[58,108],[124,94]],E=[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,0],[0,7],[7,2],[7,5],[8,0],[8,6],[9,3],[9,7],[9,4],[1,7]];
  return box(p,'#1d2748','#0b1020',`<path d="M100 26 L164 63 L164 137 L100 174 L36 137 L36 63Z" fill="none" stroke="#7c9cff" stroke-opacity=".55" stroke-width="4"/><g stroke="#7c9cff" stroke-opacity=".6" stroke-width="3">${E.map(([a,b])=>`<line x1="${N[a][0]}" y1="${N[a][1]}" x2="${N[b][0]}" y2="${N[b][1]}"/>`).join('')}</g>${N.map(([x,y],i)=>`<circle class="pls" cx="${x}" cy="${y}" r="${i==7?10:7}" fill="${i%2?'#a78bfa':'#6ee7d3'}"/>`).join('')}`)},
 workfloh:p=>box(p,'#ff4a3d','#b0110a',`<path class="draw" pathLength="1" d="M46 64 L74 146 L100 88 L126 146 L154 64" fill="none" stroke="#fff" stroke-width="19" stroke-linecap="round" stroke-linejoin="round"/><g class="hop" fill="#fff"><ellipse cx="150" cy="44" rx="11" ry="8"/><circle cx="163" cy="38" r="5"/><path d="M144 50 l-6 10 M152 51 l0 11 M158 48 l7 9" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>`),
 werbetechnik:p=>box(p,'#2b303d','#10131a',`<rect x="26" y="40" width="148" height="120" rx="18" fill="none" stroke="#5b6475" stroke-width="4" stroke-dasharray="10 8"/><path class="pls" d="M46 70 L72 136 L100 86 L128 136 L154 70" fill="none" stroke="#7c9cff" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" filter="url(#${p}b)"/><path class="draw" pathLength="1" d="M46 70 L72 136 L100 86 L128 136 L154 70" fill="none" stroke="#eaf0ff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,`<filter id="${p}b" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6"/></filter>`),
 sbkim:p=>box(p,'#161d33','#0a0e1a',`<circle cx="62" cy="100" r="32" fill="url(#${p}m)"/><circle cx="138" cy="100" r="32" fill="url(#${p}v)"/><path class="draw" pathLength="1" d="M90 100 C104 78 96 122 110 100" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><g class="pls" fill="#fff"><circle cx="100" cy="64" r="3"/><circle cx="84" cy="140" r="2.5"/><circle cx="120" cy="138" r="3"/></g>`,`<radialGradient id="${p}m" cx=".38" cy=".35" r=".7"><stop offset="0" stop-color="#e9fffa"/><stop offset=".45" stop-color="#6ee7d3"/><stop offset="1" stop-color="#1b6b60"/></radialGradient><radialGradient id="${p}v" cx=".38" cy=".35" r=".7"><stop offset="0" stop-color="#f3edff"/><stop offset=".45" stop-color="#a78bfa"/><stop offset="1" stop-color="#4a2d8c"/></radialGradient>`),
 jtresor:p=>box(p,'#6a7486','#262b35',`<circle cx="100" cy="100" r="68" fill="#353c49" stroke="#a8b3c4" stroke-width="6"/><circle cx="100" cy="100" r="52" fill="none" stroke="#6b7585" stroke-width="3"/><g class="spin" stroke="#d7dee9" stroke-width="7" stroke-linecap="round">${[0,60,120,180,240,300].map(a=>`<line x1="${100+26*Math.cos(a*Math.PI/180)}" y1="${100+26*Math.sin(a*Math.PI/180)}" x2="${100+46*Math.cos(a*Math.PI/180)}" y2="${100+46*Math.sin(a*Math.PI/180)}"/>`).join('')}<circle cx="100" cy="100" r="26" fill="none" stroke-width="5"/></g><circle class="pls" cx="100" cy="100" r="22" fill="#e6b450" opacity=".25"/><text x="100" y="111" text-anchor="middle" font-family="GeistMono,monospace" font-weight="700" font-size="30" fill="#ffd27a">{ }</text>`),
 mtresor:p=>{let t='';for(let i=0;i<24;i++){const a=i*15*Math.PI/180,r1=i%2?42:38;t+=`<line x1="${(100+r1*Math.cos(a)).toFixed(1)}" y1="${(100+r1*Math.sin(a)).toFixed(1)}" x2="${(100+48*Math.cos(a)).toFixed(1)}" y2="${(100+48*Math.sin(a)).toFixed(1)}"/>`}
  return box(p,'#3d4859','#141921',`<rect class="bolt" x="14" y="92" width="34" height="16" rx="6" fill="#6ee7d3"/><rect class="bolt" x="152" y="92" width="34" height="16" rx="6" fill="#6ee7d3"/><circle cx="100" cy="100" r="56" fill="#1d232c" stroke="#6ee7d3" stroke-width="5"/><g class="spin" stroke="#9fb3c8" stroke-width="3">${t}</g><circle cx="100" cy="100" r="24" fill="#2a323e" stroke="#c7d2df" stroke-width="3"/><path d="M100 36 l8 12 h-16z" fill="#6ee7d3"/><circle class="pls" cx="100" cy="100" r="7" fill="#6ee7d3"/>`)},
 ki:p=>box(p,'#1f56e0','#0a2a78',`<g class="spin">${Array.from({length:12},(_,i)=>{const a=i*30*Math.PI/180;return `<polygon points="${star(100+68*Math.cos(a),100+68*Math.sin(a),9,3.8)}" fill="#ffcc33"/>`}).join('')}</g><rect x="66" y="66" width="68" height="68" rx="12" fill="#0b1d4d" stroke="#ffcc33" stroke-width="4"/><g stroke="#ffcc33" stroke-width="4" stroke-linecap="round">${[80,100,120].map(v=>`<line x1="${v}" y1="56" x2="${v}" y2="64"/><line x1="${v}" y1="136" x2="${v}" y2="144"/><line x1="56" y1="${v}" x2="64" y2="${v}"/><line x1="136" y1="${v}" x2="144" y2="${v}"/>`).join('')}</g><text x="100" y="112" text-anchor="middle" font-family="Geist,sans-serif" font-weight="800" font-size="32" fill="#fff">KI</text>`),
 beutel:p=>box(p,'#2f9e6b','#14553a',`<path d="M58 78 H142 L150 162 Q151 172 141 172 H59 Q49 172 50 162Z" fill="#fffdf6"/><path class="draw" pathLength="1" d="M78 92 V66 Q78 40 100 40 Q122 40 122 66 V92" fill="none" stroke="#fffdf6" stroke-width="10" stroke-linecap="round"/><path class="draw" pathLength="1" d="M80 128l14 14 28-32" stroke="#2f9e6b" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`),
 sage:p=>box(p,'#114a47','#06181b',`<g class="draw2" stroke="#6ee7d3" stroke-opacity=".75" stroke-width="3" fill="none" stroke-linecap="round"><path class="draw" pathLength="1" d="M100 158 C80 166 60 162 34 176"/><path class="draw" pathLength="1" d="M100 158 C120 168 142 160 168 178"/><path class="draw" pathLength="1" d="M100 158 C96 172 104 180 98 194"/><path class="draw" pathLength="1" d="M70 165 C64 176 52 178 44 190"/><path class="draw" pathLength="1" d="M134 165 C144 178 150 182 160 192"/></g><ellipse cx="100" cy="92" rx="66" ry="40" fill="#6ee7d3" opacity=".25" filter="url(#${p}b)"/><path d="M88 104 Q86 140 80 158 L120 158 Q114 140 112 104Z" fill="#e8f6f1"/><path d="M48 106 Q100 22 152 106 Z" fill="url(#${p}c)"/><g fill="#eafff9" opacity=".85"><circle cx="82" cy="78" r="6"/><circle cx="112" cy="64" r="5"/><circle cx="126" cy="88" r="4"/></g><g class="rise" fill="#bff7ec">${[[62,52],[140,46],[100,30],[154,70],[46,72]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3"/>`).join('')}</g>`,`<linearGradient id="${p}c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8fff0"/><stop offset=".6" stop-color="#3fc7b4"/><stop offset="1" stop-color="#1c7f8a"/></linearGradient><filter id="${p}b" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="9"/></filter>`)
};
const logo=p=>`<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="${p}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6ee7d3"/><stop offset=".5" stop-color="#7c9cff"/><stop offset="1" stop-color="#a06bff"/></linearGradient></defs><rect width="64" height="64" rx="16" fill="url(#${p})"/><g fill="none" stroke="white" stroke-width="3.4" stroke-linecap="round"><path d="M20 42 L32 22 L44 42"/><path d="M20 42 L44 42"/></g><circle cx="32" cy="22" r="5" fill="white"/><circle cx="20" cy="42" r="5" fill="white"/><circle cx="44" cy="42" r="5" fill="white"/></svg>`;
const ICON={mycel:'mycel.png',bookledger:'bookledger-neu.png'};
EM.fplogo=p=>logo(p);
const ic=k=> EM[k]? EM[k](U()) : `<img src="assets/icons/${ICON[k]||k+'.png'}" alt="">`;
$$('[data-ic]').forEach(e=>e.innerHTML=ic(e.dataset.ic));
// Im Bild steht „40 PLUS“ und „über 40 Apps“. Gezählt am 01.01.2027: 41 Einträge in assets/config/listings.js auf main (zwei davon auf Wartung),
// dazu family-projekt.de selbst und Beutel (nur in PWA Toolpoint). Die 41 Kacheln hier sind die des Entwurfs; der alte Name des Notizblocks kommt nicht vor.
const M=(id,n)=>['m/'+id,n];
const APPS=[M('markt-rezeptbuch','Mein Rezeptbuch'),M('eigen-muttis-rezeptbuch','Muttis Rezeptbuch'),M('markt-mixarium','Mein Mixarium'),['bookledger','BookLedgerPro'],['mtresor','Mein Tresor'],['jtresor','Jasons Tresor'],M('markt-tomys-hub','Tomys Hub'),M('markt-perfect-skin-beauty','Perfect Skin Beauty'),M('markt-perfect-skin-fashion','Perfect Skin Fashion'),M('eigen-sage','Sage-Protokol'),M('markt-mycel-karte','Mycel-Karte'),M('markt-kim-bell','Kim-Bell'),M('markt-kimseek','Kimseek'),M('markt-kimboard','Kimboard'),M('eigen-kim-sync','Kim-sync'),M('markt-privat-brain','Private Brain V3'),M('markt-workfloh','WorkFloh'),['point','PWA Toolpoint'],M('markt-auslieferungspruefer','Auslieferungsprüfer'),M('eigen-sende-pruefer','Sende-Prüfer'),M('markt-ki-schulung','KI-Schulung'),M('markt-kim-hub-company','Kim Hub Company'),M('eigen-workflow-pdf','Workflow PDF'),M('eigen-sbkim-demo','SBKIM-Demo'),M('eigen-kimtool-point','SB·KIMTool·Point'),M('eigen-sage-suchtool','Such-Werkzeug'),M('eigen-sage-pinnwand','Pinnwand'),M('eigen-workfloh-page','Muster Werbetechnik'),M('eigen-company-brain','Company Brain'),M('eigen-notizblock','Notizblock'),M('eigen-fp-videos','Videos'),M('eigen-in-and-out','Mein In-and-Out-Book'),M('eigen-workflow-calculate','Workflow Calculate'),M('eigen-workflow-needs','Workflow Bedarfsanalyse'),M('eigen-bookledger-basic','BookLedger Basic'),M('eigen-private-akte','Private Akte'),M('eigen-familienakte','Meine Familienakte'),M('eigen-pseudodoc','PseudoDoc'),M('eigen-familienbuero','Familienbüro'),['fplogo','Family Projekt'],['beutel','Beutel']];
if(APPS.length<=40)throw new Error('Im Bild steht „40 PLUS“, die Liste hat aber nur '+APPS.length+' Apps');
if(APPS.some(a=>/k(ü|ue)chenzettel/i.test(a.join(' '))))throw new Error('Der alte Name des Notizblocks steht in der Liste');
window.FILM_APPS=APPS.map(a=>a[0]);
/* Logo + Titel */
$('#logoA').innerHTML=logo('lgA'); $('#logoH').innerHTML=[0,1,2,3].map(i=>`<div class="lsh" style="position:absolute;inset:0;clip-path:${['polygon(0 0,58% 0,46% 52%,0 44%)','polygon(58% 0,100% 0,100% 56%,46% 52%)','polygon(0 44%,46% 52%,40% 100%,0 100%)','polygon(46% 52%,100% 56%,100% 100%,40% 100%)'][i]}">${logo('lgH'+i)}</div>`).join('');
$$('#logoH .lsh svg').forEach(s=>{s.style.width='100%';s.style.height='100%';s.style.display='block'});
const letters=(el,txt)=>{el.innerHTML=[...txt].map(c=>`<span class="lt">${c===' '?'&nbsp;':c}</span>`).join('')};
letters($('#titleA'),'Family Projekt'); letters($('#titleH'),'Family Projekt');
$('#pillsH').innerHTML=['Netzwerk','Werkzeuge','Marktplatz'].map(t=>`<div class="pill" style="padding:12px 28px;border-radius:999px;border:1px solid rgba(124,156,255,.6);background:rgba(124,156,255,.12);font-size:28px">${t}</div>`).join('');
/* Licht-Pulse Sonne -> Erde */
for(let i=0;i<6;i++){const d=document.createElement('div');d.className='pulse';d.style.transform='translate(435px,556px)';$('#pulses').appendChild(d)}
/* Ring */
const ring=$('#ring');
APPS.forEach(([k],i)=>{const phi=i*360/APPS.length;const s=document.createElement('div');s.className='slot';s.style.transform=`rotateY(${phi}deg) translateZ(calc(var(--R) * 1px))`;s.innerHTML=`<div class="face" style="transform:rotateY(${-phi}deg)"><div class="bill"><div class="tile">${ic(k)}</div></div></div>`;ring.appendChild(s)});
for(let i=0;i<40;i++){const b=document.createElement('div');b.className='bub';const z=14+rnd()*46;b.style.width=b.style.height=z+'px';b.style.marginLeft=b.style.marginTop=(-z/2)+'px';b.dataset.x=((rnd()-.5)*1700).toFixed(0);b.dataset.y=((rnd()-.5)*900).toFixed(0);$('#bubs').appendChild(b)}
/* Szene E */
const GROUPS=[['Tresore',[['mtresor','Mein Tresor'],['jtresor','Jasons Tresor']],300],['Netzwerk',[['sage','Sage-Protokol'],['mycel','Mycel-Karte'],['sbkim','SBKIM-Demo'],['kimbell','Kim-Bell']],240],['Betrieb',[['workfloh','Mein WorkFloh'],['werbetechnik','Muster Werbetechnik'],['brain','Company Brain'],['bookledger','BookLedgerPro']],240],['Alltag & Lernen',[['m/eigen-notizblock','Notizblock'],['ki','KI-Schulung']],300]];
GROUPS.forEach(([lab,items,sz],g)=>{const w=document.createElement('div');w.className='full eg';w.id='eg'+g;w.style.opacity=g?0:1;let h=`<div class="grpLabel">${lab}</div>`;const gap=sz+120,x0=960-(items.length-1)*gap/2;
 items.forEach(([k,n],j)=>{h+=`<div class="emb" id="em${g}_${j}" style="left:${x0+j*gap-sz/2}px;top:${540-sz/2+20}px;width:${sz}px;height:${sz}px"><div class="glow"></div><div class="ico">${ic(k)}</div><div class="lbl" style="top:${sz+26}px">${n}</div></div>`});w.innerHTML=h;$('#cE').appendChild(w)});
/* Szene F */
const ROWS=[['m/markt-kimseek','Kimseek','31.12.2026'],['bookledger','BookLedgerPro','31.12.2026'],['m/eigen-familienbuero','Familienbüro','31.12.2026'],['m/markt-mycel-karte','Mycel-Karte','30.12.2026'],['m/eigen-sende-pruefer','Sende-Prüfer','30.12.2026'],['m/eigen-pseudodoc','PseudoDoc','29.12.2026'],['m/markt-privat-brain','Private Brain V3','28.12.2026']];
const strip=a=>`<div class="dg"><div class="st">${a.map(d=>`<span>${d}</span>`).join('')}</div></div>`;
ROWS.forEach(([k,n,d],i)=>{const r=document.createElement('div');r.className='row';r.style.top=(300+i*80)+'px';const ones=[];for(let j=0;j<=100;j++)ones.push(j%10);
 r.innerHTML=`<div class="ic">${ic(k)}</div><div class="nm">${n}</div><div class="track"><div class="fill"></div></div><div class="odo">${strip(['0','1'])}${strip([0,1,2,3,4,5,6,7,8,9,0])}${strip(ones)}</div><div class="dt">gemessen ${d}</div>`;$('#rows').appendChild(r)});
/* Szene H Kacheln */
APPS.forEach(([k],i)=>{const a=i/APPS.length*Math.PI*2-Math.PI/2,x=960+620*Math.cos(a),y=520+400*Math.sin(a);const t=document.createElement('div');t.className='ht';t.style.cssText=`position:absolute;left:${x-38}px;top:${y-38}px;width:76px;height:76px`;t.dataset.dx=(960-x).toFixed(0);t.dataset.dy=(520-y).toFixed(0);t.innerHTML=`<div class="tile" style="border-radius:18px">${ic(k)}</div>`;$('#hTiles').appendChild(t)});
const Z=window.ZEIT;
/* Private Akte: Bilder und Ausschnitt. Die Leiste „Einrichten“ (Backup, Spracherkennung, KI-Schlüssel) soll nicht im Bild stehen. */
const AKTE_BILDER=['akte-1','akte-2','akte-3','akte-4','akte-5','akte-6'], AKTE_FILM={src:'akte.mp4',ab:.25,d:6.2,von:0};

/* ---------- Zeitachse ---------- */
const master=gsap.timeline({paused:true});
let tl=master; // die Helfer unten schreiben immer in den Abschnitt, der gerade gebaut wird
const abschnitt=()=>{tl=gsap.timeline();return tl};
const fxFlash=(t,o=.9,d=.5)=>tl.fromTo('#flash',{opacity:o},{opacity:0,duration:d,ease:'power2.out',immediateRender:false},t);
const fxStreak=(t,y,s=1)=>{tl.set('#streak',{top:y},t);tl.fromTo('#streak',{opacity:1,scaleX:.3*s},{opacity:0,scaleX:1.25,duration:1.0,ease:'power2.out',immediateRender:false},t)};
const shake=(t,a=14)=>tl.to('#cam',{keyframes:[{x:a,y:-a*.6,duration:.04},{x:-a*.8,y:a*.5,duration:.05},{x:a*.5,y:a*.3,duration:.05},{x:-a*.3,y:-a*.2,duration:.06},{x:0,y:0,duration:.1}]},t);
const leak=(t,d)=>{tl.fromTo('#leak',{opacity:0,x:-160},{opacity:.9,x:0,duration:d*.45,ease:'sine.out',immediateRender:false},t);tl.to('#leak',{opacity:0,x:160,duration:d*.55,ease:'sine.in'},t+d*.45)};
const fadeIn=(sel,t,d=.6)=>tl.fromTo(sel,{opacity:0},{opacity:1,duration:d,ease:'sine.inOut',immediateRender:false},t);
const fadeOut=(sel,t,d=.6)=>tl.to(sel,{opacity:0,duration:d,ease:'sine.inOut'},t);
// Grain
// Grain
tl.fromTo('#grain',{backgroundPosition:'0px 0px'},{backgroundPosition:'576px 14256px',duration:165,ease:'steps(3960)'},0);

/* O: Observatorium (Sage-Clip). Am Ende geht der Blick durch das Fernrohr in den Kosmos. */
tl.fromTo('#oRahmen',{opacity:0},{opacity:1,duration:.9,ease:'sine.out'},.04);
tl.fromTo('#oZoom',{scale:1},{scale:1.06,duration:3.05,ease:'none'},.04);
tl.fromTo('#oText .o1',{y:60,opacity:0,filter:'blur(12px)'},{y:0,opacity:1,filter:'blur(0px)',duration:.7,ease:'power3.out'},.7);
tl.fromTo('#oText .o2',{y:24,opacity:0},{y:0,opacity:1,duration:.6,ease:'power2.out'},1.3);
tl.fromTo('#oCap',{opacity:0},{opacity:1,duration:.5},1.6);
tl.to(['#oText','#oCap'],{opacity:0,y:-20,duration:.4,ease:'power2.in'},2.9);
tl.to('#oZoom',{scale:10,filter:'blur(5px)',duration:.68,ease:'power3.in'},3.09);
tl.fromTo('#black',{opacity:0},{opacity:1,duration:.26,ease:'power1.in',immediateRender:false},3.5);
tl.set('#oZoom',{opacity:0},3.77); tl.to('#black',{opacity:0,duration:.3,ease:'power1.out'},3.78);

/* A: Sonne, Mycel-Nebel, Erde (gebaut auf 0–7,5 s, eingehängt bei Z.A) */
const tA=abschnitt();
tl.fromTo('#kosImg',{'--r':0},{'--r':2600,duration:1.5,ease:'sine.in'},.12);
tl.fromTo('#sunFlare .core',{scale:.2,opacity:0},{scale:1,opacity:1,duration:.8,ease:'power3.out'},0);
tl.fromTo('#sunFlare .stk',{scaleX:0,opacity:0},{scaleX:1,opacity:1,duration:1.0,ease:'expo.out'},.2);
tl.fromTo('#sunFlare .rays',{rotation:0,opacity:0},{rotation:28,opacity:1,duration:7.5,ease:'none'},0);
tl.to('#sunFlare .core',{scale:1.15,duration:1.2,ease:'sine.inOut',yoyo:true,repeat:4},.8);
tl.fromTo('#kosLayer',{x:0,y:0,scale:1},{x:-1050,y:-90,scale:1.15,duration:6.5,ease:'power1.inOut'},1.0);
$$('#pulses .pulse').forEach((p,i)=>{const t=1.2+i*.9;tl.fromTo(p,{x:435,opacity:0},{x:2400,duration:2.6,ease:'power1.inOut',immediateRender:false},t);tl.fromTo(p,{y:556},{y:556-60-30*(i%3),duration:1.3,ease:'sine.out',yoyo:true,repeat:1,immediateRender:false},t);tl.to(p,{keyframes:[{opacity:1,duration:.3},{opacity:1,duration:2.0},{opacity:0,duration:.3}]},t)});
const NODES=[['#n0',2.8125,-600,-400],['#n1',3.047,-700,500],['#n2',3.281,700,450]];
NODES.forEach(([s,t,dx,dy])=>tl.fromTo(s,{x:dx,y:dy,scale:.2,opacity:0},{x:0,y:0,scale:1,opacity:1,duration:.42,ease:'power3.out'},t-.3));
tl.fromTo('#tri .tl',{strokeDashoffset:1},{strokeDashoffset:0,duration:.3,stagger:.08,ease:'power2.out'},3.4);
tl.to('#tri',{scale:.3448,opacity:0,duration:.35,ease:'power3.in'},3.45);
tl.fromTo('#logoA',{scale:.2,opacity:0,rotation:-25},{scale:1,opacity:1,rotation:0,duration:.55,ease:'back.out(2.2)'},3.72);
tl.fromTo('#logoA',{filter:'drop-shadow(16px 0px 0px rgba(255,0,80,.85)) drop-shadow(-16px 0px 0px rgba(0,220,255,.85))'},{filter:'drop-shadow(0px 0px 0px rgba(255,0,80,0)) drop-shadow(0px 0px 0px rgba(0,220,255,0))',duration:.5,ease:'power2.out',immediateRender:false},3.75);
fxFlash(3.75,.55,.45); fxStreak(3.75,430); shake(3.75,10);
tl.fromTo('#titleA .lt',{y:80,opacity:0,rotationX:-80,filter:'blur(8px)'},{y:0,opacity:1,rotationX:0,filter:'blur(0px)',duration:.6,stagger:.035,ease:'power3.out'},4.45);
tl.fromTo('#subA',{y:24,opacity:0,scaleX:1.25},{y:0,opacity:1,scaleX:1,duration:.9,ease:'power3.out'},5.0);
tl.to('#cA',{},0); // Platzhalter nicht noetig, Clip-Laenge steuert Sichtbarkeit
tl.to(['#logoA','#titleA','#subA'],{scale:1.08,duration:1.875,ease:'power1.in'},5.625);
tl.to(['#logoA','#titleA','#subA'],{opacity:0,filter:'blur(10px)',duration:.45,ease:'power2.in'},7.05);
tl.fromTo('#aWarp',{scale:1,filter:'blur(0px)'},{scale:1.6,filter:'blur(8px)',duration:.6,ease:'power3.in'},6.9);
fxFlash(7.5,.95,.7); fxStreak(7.5,540); shake(7.5,16);
master.add(tA,Z.A); tl=master;

/* T: Werktruhe (Sage-Clip). Sie geht auf, die zwei Werkzeuge steigen heraus und fliegen an ihren Platz. */
fadeIn('#bgB .in',Z.T-.3,.45);
tl.fromTo('#wirbel',{scale:1.6,rotation:-8},{scale:1.1,rotation:0,duration:11.6,ease:'power2.out'},Z.T-.3);
tl.fromTo('#tRahmen',{opacity:0,scale:.9,y:40},{opacity:1,scale:1,y:0,duration:.8,ease:'power3.out'},Z.T+.05);
tl.fromTo('#tKick',{x:-60,opacity:0},{x:0,opacity:1,duration:.5,ease:'power3.out'},Z.T+.25);
tl.fromTo('#tHead',{y:50,opacity:0,filter:'blur(12px)'},{y:0,opacity:1,filter:'blur(0px)',duration:.7,ease:'power3.out'},Z.T+.4);
tl.fromTo('#tSub',{y:24,opacity:0},{y:0,opacity:1,duration:.6,ease:'power2.out'},Z.T+1.0);
tl.to(['#tKick','#tHead','#tSub'],{opacity:0,x:-80,duration:.4,ease:'power2.in'},Z.B-.45);
tl.to('#tRahmen',{opacity:0,scale:1.1,filter:'blur(8px)',duration:.55,ease:'power2.in'},Z.B-.2);
// Sende-Prüfer: aus der Truhe an seinen Platz (links oben); er geht mit seinem Text wieder ab
tl.fromTo('#g1',{x:1060,y:420,scale:.15,opacity:0,rotation:-30},{x:980,y:170,scale:.72,opacity:1,rotation:0,duration:.6,ease:'back.out(1.6)'},Z.T+2.85);
tl.to('#g1',{x:120,y:240,scale:1,duration:.75,ease:'power3.inOut'},Z.B-.05);
tl.to('#g1',{x:0,opacity:0,duration:.4,ease:'power2.in'},Z.B+3.45);
// Auslieferungsprüfer: wartet klein unten links, dann rückt er nach
tl.fromTo('#g2',{x:1130,y:430,scale:.15,opacity:0,rotation:30},{x:1170,y:170,scale:.72,opacity:1,rotation:0,duration:.6,ease:'back.out(1.6)'},Z.T+3.0);
tl.to('#g2',{x:120,y:842,scale:.46,opacity:.6,duration:.8,ease:'power3.inOut'},Z.B+.05);
tl.to('#g2',{x:120,y:240,scale:1,opacity:1,duration:.55,ease:'back.out(1.5)'},Z.B+3.7);
tl.to('#g2',{y:210,opacity:0,duration:.5,ease:'power2.in'},Z.B+6.9);

/* B: Werkzeuge (gebaut auf 7,5–15 s, eingehängt bei Z.B) */
const tB=abschnitt();
tl.fromTo('#cB .kicker',{x:-60,opacity:0},{x:0,opacity:1,duration:.5,ease:'power3.out'},7.6);
tl.fromTo('#winB',{rotationY:-35,x:300,opacity:0,transformPerspective:1600},{rotationY:0,x:0,opacity:1,duration:.8,ease:'power3.out'},7.6);
tl.fromTo('#capB',{opacity:0},{opacity:1,duration:.5},8.4);
const appIn=(g,t)=>{tl.fromTo(g+' .appic',{scale:0,rotation:-20,opacity:0},{scale:1,rotation:0,opacity:1,duration:.55,ease:'back.out(2)'},t);tl.fromTo(g+' .name',{x:-80,opacity:0,filter:'blur(10px)'},{x:0,opacity:1,filter:'blur(0px)',duration:.6,ease:'power3.out'},t+.22);tl.fromTo(g+' .desc',{y:24,opacity:0},{y:0,opacity:1,duration:.6,ease:'power2.out'},t+.6);tl.fromTo(g+' .badge',{scale:.6,opacity:0},{scale:1,opacity:1,duration:.5,ease:'back.out(2.5)'},t+1.0)};
appIn('#gB1',7.97);
const wipe=(img,t)=>{tl.fromTo(img,{clipPath:'inset(0% 100% 0% 0%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:1.2,ease:'power2.inOut',immediateRender:false},t);tl.fromTo('#scan',{x:0,opacity:1},{x:1000,duration:1.2,ease:'power2.inOut',immediateRender:false},t);tl.to('#scan',{opacity:0,duration:.2},t+1.2)};
wipe('#b1k',9.4); tl.set('#chipB',{textContent:'Was die KI sieht'},10.0);
tl.to('#gB1',{x:-120,opacity:0,duration:.4,ease:'power2.in'},10.95);
tl.set('#winTitle',{textContent:'Auslieferungsprüfer'},11.25); tl.set('#chipB',{textContent:'E-Mail'},11.25);
tl.set('#capB',{textContent:'Bildschirmfoto · eingebautes Testmaterial'},11.25);
tl.to(['#b1o','#b1k'],{opacity:0,duration:.35},11.1); tl.to('#b2o',{opacity:1,duration:.35},11.15); tl.set('#b2k',{opacity:1},11.3);
tl.fromTo('#winB',{rotationY:0},{keyframes:[{rotationY:12,duration:.25,ease:'power2.in'},{rotationY:0,duration:.45,ease:'power2.out'}],transformPerspective:1600},11.0);
tl.fromTo('#gB2',{opacity:0},{opacity:1,duration:.01,immediateRender:false},11.2); appIn('#gB2',11.25);
wipe('#b2k',12.4); tl.set('#chipB',{textContent:'Bild'},13.0);
leak(14.6,1.0);
tl.to('#cB .grpB, #cB .kicker',{opacity:0,y:-30,duration:.5,ease:'power2.in'},14.4);
tl.to(['#winB','#capB'],{opacity:0,scale:.92,duration:.5,ease:'power2.in'},14.45);
master.add(tB,Z.B-7.5); tl=master;

/* N: die neuen Apps. Je App ein Abschnitt mit drei Telefonen; dazwischen die Geschichte vom schwebenden Mikrofon (js/mikro.js). */
const NEU=[
  {t:Z.N1,d:Z.N2-Z.N1,ic:'m/eigen-private-akte',name:'Private Akte',desc:'Alles Wichtige an einem Ort: dein privater Aktenschrank.',feats:['Unterlagen in Akten, je Person','Fristen und Termine im Blick','Portemonnaie mit Bons und Posten','Suche: „Welche Unterlage brauchst du?“'],shots:AKTE_BILDER,video:AKTE_FILM,also:{ic:'m/eigen-familienakte',html:'Für alle zusammen: <b>Meine Familienakte</b>'}},
  {t:Z.N2,d:Z.MIK-Z.N2,pd:Z.N3-Z.N2,farbeBis:Z.N3,ic:'m/eigen-notizblock',name:'Notizblock',desc:'Kein normaler Notizblock: Er sortiert selbst ein, was du schreibst oder sagst.',feats:['Notizen, Termine, Einkauf, Portemonnaie','Schreiben oder sprechen','Prospekt aufs Notizblatt legen und markieren'],shots:['nb-start','nb-prospekt','nb-prospekt-markiert'],listen:[['nb-start','nb-prospekt','nb-prospekt-markiert'],['nb-kalender-tag','nb-einkauf'],['nb-geld','nb-notizen']]},
  {t:Z.N3,d:Z.N4-Z.N3,tisch:1,ic:'m/markt-rezeptbuch',name:'Mein Rezeptbuch',desc:'Im neuen Design: Rezepte sammeln, planen, einkaufen und kochen.',feats:['Wochenplan für sieben Tage','Einkaufsliste nach Laden und Abteilung','Mikrofon an jeder Abteilung','Kochmodus: Schritt für Schritt'],shots:['rezept-1','rezept-3','rezept-4','rezept-5'],video:{src:'rezeptbuch.mp4',ab:.25,d:6.7,von:.4}},
  {t:Z.N4,d:Z.K-Z.N4,ende:'wasser',ic:'m/markt-mixarium',name:'Mein Mixarium',desc:'Dein Getränke-Labor: Cocktails, Mocktails, Smoothies und mehr.',feats:['Mengen in ml, cl und oz','Portionen mit einem Tipp anpassen','Mixen Schritt für Schritt','Alkoholfrei klar gekennzeichnet'],shots:['mix-1','mix-2','mix-3','mix-4'],video:{src:'mixarium.mp4',ab:.25,d:7.2,von:.4}}
];
(function(){
  const phones=$('#phones'), cN=$('#cN'), rot=(a,n)=>a.map((_,j)=>a[(j+n)%a.length]);
  $('#nProg').innerHTML=NEU.map(()=>'<span><b></b></span>').join('');
  NEU.forEach((A,i)=>{
    const seg=document.createElement('div');seg.className='nseg';seg.id='ns'+i;
    const y=A.also?170:215, dl=A.zeilen||2, fy=y+262+dl*41+30;
    let h=`<div class="appic" style="top:${y}px;width:130px;height:130px;border-radius:30px">${ic(A.ic)}</div><div class="name" style="top:${y+156}px;max-width:760px;white-space:nowrap">${A.name}</div><div class="desc" style="top:${y+252}px;max-width:640px">${A.desc}</div>`;
    A.feats.forEach((f,j)=>h+=`<div class="feat" style="top:${fy+j*60}px"><i></i>${f}</div>`);
    if(A.also)h+=`<div class="also" style="top:${fy+A.feats.length*60+16}px"><img src="assets/icons/${A.also.ic}.png" alt=""><span>${A.also.html}</span></div>`;
    seg.innerHTML=h;cN.appendChild(seg);
    const st=document.createElement('div');st.className='pstage';st.id='pst'+i;
    st.innerHTML=[1,2,0].map(p=>`<div class="ph" id="ph${i}_${p}" style="z-index:${p?1:3}"><div class="vw">${(A.listen?A.listen[p]:rot(A.shots,p)).map((n,j)=>`<img src="assets/shots/${n}.jpg" alt="" class="sl" data-j="${j}" data-n="${n}"${A.lage&&A.lage[n]?` style="object-position:50% ${A.lage[n]}"`:''}>`).join('')}${p===0&&A.video?`<video id="nv${i}" src="assets/clips/${A.video.src}" muted playsinline data-start="${(A.t+A.video.ab).toFixed(3)}" data-duration="${A.video.d}" data-media-start="${A.video.von||0}" data-track-index="${i%2?4:1}" class="sv"></video>`:''}<div class="sh"></div><div class="glare"></div></div></div>`).join('');
    phones.appendChild(st);
  });
  fadeIn('#bgN',Z.N1-.4,.8);
  tl.fromTo('#nKick',{x:-60,opacity:0},{x:0,opacity:1,duration:.5,ease:'power3.out'},Z.N1+.1);
  tl.fromTo('#capN',{opacity:0},{opacity:1,duration:.5},Z.N1+1.4);
  tl.to('#capN',{opacity:0,duration:.3},Z.N2-.2); tl.fromTo('#capN2',{opacity:0},{opacity:1,duration:.4},Z.N2+.4); tl.to('#capN2',{opacity:0,duration:.3},Z.MIK-.3); tl.to('#capN',{opacity:1,duration:.4},Z.N3+.8);   // während der Mikrofon-Geschichte steht ihre eigene Unterzeile da
  NEU.forEach((A,i)=>{
    const t=A.t, te=A.t-.2, e=A.t+A.d, S='#ns'+i, P=k=>`#ph${i}_${k}`, wasser=A.ende==='wasser', n=A.shots.length;   // te: der Auftritt beginnt kurz vor dem Takt, damit kein leeres Bild steht
    // Hintergrundfarbe je App, Kuechentisch unter den beiden Kuechen-Apps
    tl.to('#nb'+i,{opacity:1,duration:.8,ease:'sine.inOut'},t-.3); if(!wasser)tl.to('#nb'+i,{opacity:0,duration:.8,ease:'sine.inOut'},(A.farbeBis||e)-.4);
    if(A.tisch===1)tl.to('#tisch',{opacity:.5,duration:.9,ease:'sine.inOut'},t-.3);
    tl.fromTo('#nProg span:nth-child('+(i+1)+') b',{scaleX:0},{scaleX:1,duration:A.pd||A.d,ease:'none'},t);
    // Text
    tl.fromTo(S,{opacity:0,x:0},{opacity:1,duration:.01,immediateRender:false},te-.02);
    tl.fromTo(S+' .appic',{scale:0,rotation:-20,opacity:0},{scale:1,rotation:0,opacity:1,duration:.55,ease:'back.out(2)'},te+.1);
    tl.fromTo(S+' .name',{x:-80,opacity:0,filter:'blur(10px)'},{x:0,opacity:1,filter:'blur(0px)',duration:.6,ease:'power3.out'},te+.3);
    tl.fromTo(S+' .desc',{y:24,opacity:0},{y:0,opacity:1,duration:.6,ease:'power2.out'},te+.65);
    const f0=te+1.25, fs=Math.min(.75,(A.d-3.4)/A.feats.length);
    tl.fromTo(S+' .feat',{x:-50,opacity:0},{x:0,opacity:1,duration:.45,stagger:fs,ease:'power3.out'},f0);
    tl.fromTo(S+' .feat i',{scale:0},{scale:1,duration:.4,stagger:fs,ease:'back.out(3)'},f0+.08);
    if(A.also)tl.fromTo(S+' .also',{y:30,opacity:0,scale:.9},{y:0,opacity:1,scale:1,duration:.55,ease:'back.out(1.8)'},f0+fs*A.feats.length+.15);
    if(!wasser)tl.to(S,{x:-110,opacity:0,duration:.4,ease:'power2.in'},e-.5);
    // Telefone
    tl.fromTo('#pst'+i,{opacity:0},{opacity:1,duration:.01,immediateRender:false},te-.05);
    tl.fromTo(P(0),{y:900,rotationX:18,rotation:8,opacity:0},{y:0,rotationX:0,rotation:0,opacity:1,duration:.85,ease:'power3.out'},te);
    [[1,-316,26],[2,316,-26]].forEach(([k,x,ry],q)=>{
      tl.fromTo(P(k),{x:0,y:120,scale:.6,rotationY:0,opacity:0},{x,y:26,scale:.8,rotationY:ry,opacity:1,duration:.9,ease:'power3.out'},te+.3+q*.12);
      tl.fromTo(P(k)+' .sh',{opacity:.55},{opacity:.28,duration:1.2,ease:'sine.out',immediateRender:false},te+.3);
      tl.to(P(k),{y:k===1?10:40,duration:(A.d-1.8)/2,ease:'sine.inOut',yoyo:true,repeat:1},t+1.2);
    });
    tl.to(P(0),{y:-12,duration:(A.d-1.8)/2,ease:'sine.inOut',yoyo:true,repeat:1},t+.9);
    // Bilderfolge: jedes Telefon blaettert im Takt weiter
    const step=(A.d-1.3)/n;
    [0,1,2].forEach(k=>{ const sk=(A.d-1.3)/(A.listen?A.listen[k].length:n); $$(P(k)+' .sl').forEach(im=>{const j=+im.dataset.j; if(!j)return;
      // ein Bild, dessen Name auf -markiert endet, ist dasselbe Bild mit Markierungen: es wird eingeblendet, nicht hereingeschoben
      if(/-markiert$/.test(im.dataset.n))tl.fromTo(im,{opacity:0},{opacity:1,duration:.55,ease:'sine.inOut'},t+.55+j*sk+k*.1);
      else tl.fromTo(im,{yPercent:100},{yPercent:0,duration:.6,ease:'power3.inOut'},t+.55+j*sk+k*.1)}); });
    for(let j=0;j<n;j++)tl.fromTo(P(0)+' .glare',{xPercent:0,opacity:0},{keyframes:[{xPercent:160,opacity:1,duration:.45,ease:'power1.in'},{xPercent:340,opacity:0,duration:.45,ease:'power1.out'}],immediateRender:false},t+1.0+j*step);
    if(A.video){tl.fromTo(P(0)+' .sv',{opacity:0},{opacity:1,duration:.3,immediateRender:false},t+A.video.ab+.05);if(!wasser)tl.to(P(0)+' .sv',{opacity:0,duration:.3},t+A.video.ab+A.video.d-.35)}
    // Abgang
    if(!wasser){
      tl.to(P(0),{x:-520,rotation:-14,opacity:0,duration:.5,ease:'power3.in'},e-.5);
      tl.to([P(1),P(2)],{x:'-=260',opacity:0,duration:.42,ease:'power2.in'},e-.55);
      tl.set('#pst'+i,{opacity:0},e+.02);
      fxStreak(e,540,.7);
    }else{
      // das Wasser steigt über die Szene (js/fx.mjs); ist es oben, wird darunter gewechselt
      tl.set(['#pst'+i,S,'#nKick','#capN','#nProg','#bgN'],{opacity:0},e+.02);
    }
  });
})();
window.baueMikro({tl,Z});


/* K: Perfect Skin Beauty. Nur Logo und Name. Die App taucht aus dem Wasser auf: die große Blase platzt, die Kachel steht da. */
tl.set('#gl2wrap',{zIndex:45},Z.K-1.3);
tl.fromTo('#kGold',{scale:1.08},{scale:1.02,duration:2.9,ease:'sine.inOut'},Z.K+1.25);
tl.fromTo('#kKachel',{scale:.5,opacity:0},{scale:1,opacity:1,duration:.55,ease:'back.out(2.2)'},Z.K+.62);
tl.fromTo('#kRing',{scale:.7,opacity:1},{scale:1.95,opacity:0,duration:.7,ease:'power2.out',immediateRender:false},Z.K+.62);
tl.fromTo('#kName',{y:40,opacity:0,filter:'blur(12px)'},{y:0,opacity:1,filter:'blur(0px)',duration:.6,ease:'power3.out'},Z.K+1.0);
tl.fromTo('#kZeile',{y:20,opacity:0},{y:0,opacity:1,duration:.5,ease:'power2.out'},Z.K+1.45);
tl.to('#kKachel',{y:-10,duration:1.1,ease:'sine.inOut',yoyo:true,repeat:1},Z.K+1.2);
tl.to(['#kKachel','#kName','#kZeile'],{opacity:0,scale:.94,duration:.4,ease:'power2.in'},Z.L-.42);

/* L: schwarzes Loch (Sage-Clip) mit Gravitationslinse (js/fx.mjs). Die App-Zeichen kreisen hinein. */
tl.set('#gl2wrap',{zIndex:12},Z.L-.5);
fadeIn('#bgL .in',Z.L-.4,.4); tl.set('#lErde',{scale:1.12},0);
tl.fromTo('#lLoch',{opacity:0,scale:.45},{opacity:1,scale:1,duration:1.1,ease:'power2.out'},Z.L+.05);
tl.fromTo('#lLoch',{rotation:0},{rotation:24,duration:3.75,ease:'none'},Z.L+.05);
tl.fromTo('#lText',{y:30,opacity:0},{y:0,opacity:1,duration:.55,ease:'power3.out'},Z.L+.55);
tl.to('#lText',{opacity:0,duration:.3},Z.D-.8);
(function(){ // jede Kachel sitzt an einem Arm, der sich dreht und kürzer wird; die Kachel dreht gegen, damit sie aufrecht bleibt
  const box=$('#lKacheln');
  APPS.forEach(([k],i)=>{ const a0=(i/APPS.length)*360+rnd()*12, R0=640+rnd()*330, dreh=300+rnd()*140, t0=Z.L+.25+i*.024, d=Z.D-.1-t0-(i%5)*.05;
    const arm=document.createElement('div'); arm.style.cssText='position:absolute;left:960px;top:540px;width:0;height:0'; arm.innerHTML=`<div class="lk"><div class="tile">${ic(k)}</div></div>`; box.appendChild(arm); const kach=arm.firstChild;
    tl.fromTo(arm,{rotation:a0},{rotation:a0+dreh,duration:d,ease:'power2.in'},t0);
    tl.fromTo(kach,{x:R0,rotation:-a0,scale:1},{x:0,rotation:-(a0+dreh),scale:.12,duration:d,ease:'power2.in'},t0);
    tl.fromTo(kach,{opacity:0},{opacity:1,duration:.35,ease:'sine.out'},t0); tl.to(kach,{opacity:0,duration:.22},t0+d-.22);
  });
})();
tl.to('#lLoch',{scale:1.6,opacity:0,duration:.28,ease:'power2.in'},Z.D-.2);

/* D: Drop 1 – der Ring mit „40 PLUS“ (gebaut auf 22,5–30 s, eingehängt bei Z.D) */
const tD=abschnitt();
fadeIn('#bgD .in',22.3,.3); tl.fromTo('#erde',{scale:1.25},{scale:1.05,duration:8,ease:'power1.out'},22.3);
fxFlash(22.5,1,.8); fxStreak(22.5,560,1.4); shake(22.5,22);
tl.fromTo('#fluidWrap',{opacity:0},{opacity:.9,duration:.5,ease:'power2.out',immediateRender:false},22.4);
tl.fromTo('#shock',{scale:.2,opacity:1},{scale:6,opacity:0,duration:1.0,ease:'power2.out',immediateRender:false},22.5);
$$('#bubs .bub').forEach((b,i)=>{tl.fromTo(b,{x:0,y:0,scale:0,opacity:1},{x:+b.dataset.x,y:+b.dataset.y,scale:1,duration:1.1+rnd()*.6,ease:'expo.out',immediateRender:false},22.5+i*.006);tl.to(b,{y:'-=180',opacity:0,duration:2.2,ease:'sine.in'},24.0+rnd()*1.2)});
tl.fromTo('#ring',{'--R':0},{'--R':780,duration:1.05,ease:'expo.out'},22.55);
tl.fromTo('#ring',{rotationY:0},{rotationY:-220,duration:7.5,ease:'none'},22.5);
tl.fromTo('#ring .bill',{rotationY:0},{rotationY:220,duration:7.5,ease:'none'},22.5);
tl.fromTo('#ring .tile',{scale:0},{scale:1,duration:.7,stagger:.02,ease:'back.out(2)'},22.55);
tl.fromTo('#ringTilt',{rotationX:-10},{rotationX:-13,duration:1.2,ease:'power2.inOut'},26.25);
tl.to('#ring',{'--R':830,duration:1.2,ease:'power2.inOut'},26.25);
// „40 PLUS“: erst formen Sporen die Zahl (three.js), dann steht die Schrift scharf darüber
tl.fromTo('#d25',{opacity:0,filter:'blur(8px)'},{opacity:1,filter:'blur(0px)',duration:.45,ease:'power2.out'},23.62);
tl.fromTo('#dApps',{y:24,opacity:0},{y:0,opacity:1,duration:.5,ease:'power3.out'},23.95);
tl.fromTo('#dSub',{y:24,opacity:0},{y:0,opacity:1,duration:.5,ease:'power3.out'},24.3);
tl.to('#ringText',{opacity:0,scale:.8,duration:.5,ease:'power2.in'},28.6);
tl.to('#ring',{'--R':2600,duration:1.0,ease:'power3.in'},29.0);
tl.to('#ring .tile',{opacity:0,duration:.4,ease:'power1.in'},29.55);
leak(29.6,.8); fadeOut('#bgD .in',29.8,.6);
master.add(tD,Z.D-22.5); tl=master;

/* M: Pilze (drei Sage-Clips in echter Größe). Aus den Hüten steigen Sporen auf (three.js) und werden zu den Zeichen der nächsten Szene. */
fadeIn('#bgM .in',Z.M-.35,.5); tl.fromTo('#mWald',{scale:1.18},{scale:1.04,duration:4.4,ease:'power1.out'},Z.M-.35);
tl.fromTo('#mKick',{x:-60,opacity:0},{x:0,opacity:1,duration:.5,ease:'power3.out'},Z.M+.2);
['#pz0','#pz1','#pz2'].forEach((s,i)=>{
  tl.fromTo(s,{y:150,rotationX:-22,opacity:0,transformPerspective:1600},{y:0,rotationX:0,opacity:1,duration:.8,ease:'power3.out'},Z.M+.08+i*.14);
  tl.to(s,{y:-10,duration:1.4,ease:'sine.inOut',yoyo:true,repeat:1},Z.M+.95+i*.15);
  tl.to(s,{opacity:0,scale:.93,duration:.45,ease:'power2.in'},Z.E-.5+i*.05);
});
tl.fromTo('#mText',{y:36,opacity:0,filter:'blur(10px)'},{y:0,opacity:1,filter:'blur(0px)',duration:.6,ease:'power3.out'},Z.M+.75);
tl.to(['#mText','#mKick'],{opacity:0,duration:.35},Z.E-.45);
tl.set('#fluidWrap',{zIndex:35},Z.M+.5); tl.set('#fluidWrap',{zIndex:20},Z.E+.25);

/* E: Zeichen formen sich aus Sporen und zerfallen wieder (gebaut auf 30–45 s, eingehängt bei Z.E; Sporen: js/fx.mjs) */
const tE=abschnitt();
fadeIn('#bgE .in',29.8,.5);
const ET=[30,33.75,37.5,41.25],DIS=2.34375;
ET.forEach((t,g)=>{const d=t+DIS;
  if(g){tl.to(`#bgE .e${g}`,{opacity:1,duration:.6,ease:'sine.inOut'},t-.4);tl.set(`#eg${g}`,{opacity:1},t-.4)}
  tl.fromTo(`#eg${g} .grpLabel`,{y:-40,opacity:0,scaleX:1.3},{y:0,opacity:1,scaleX:1,duration:.5,ease:'power3.out',immediateRender:false},t+.25);
  $$(`#eg${g} .emb`).forEach((em,j)=>{const id='#'+em.id,tt=t+.5+j*.06;
    tl.fromTo(id+' .ico',{opacity:0,scale:.96},{opacity:1,scale:1,duration:.3,ease:'sine.inOut',immediateRender:false},tt);
    tl.to(id+' .ico',{opacity:0,scale:1.04,duration:.22,ease:'sine.in'},d+j*.03);
    tl.fromTo(id+' .glow',{scale:.3,opacity:0},{scale:1,opacity:1,duration:.6,ease:'power2.out',immediateRender:false},tt);tl.to(id+' .glow',{opacity:0,duration:.3},d);
    tl.fromTo(id+' .lbl',{y:20,opacity:0},{y:0,opacity:1,duration:.4,ease:'power2.out',immediateRender:false},tt+.2);tl.to(id+' .lbl',{opacity:0,duration:.25},d);
    if(document.querySelector(id+' .draw'))tl.fromTo(id+' .draw',{strokeDashoffset:1},{strokeDashoffset:0,duration:.8,stagger:.06,ease:'power2.out',immediateRender:false},tt+.1);
    if(document.querySelector(id+' .spin'))tl.fromTo(id+' .spin',{rotation:-120},{rotation:0,svgOrigin:'100 100',duration:1.2,ease:'power3.out',immediateRender:false},tt+.05);
    if(document.querySelector(id+' .pls'))tl.fromTo(id+' .pls',{opacity:.25},{opacity:1,duration:.18,stagger:.05,ease:'none',yoyo:true,repeat:3,immediateRender:false},tt+.2);
    if(document.querySelector(id+' .hop'))tl.fromTo(id+' .hop',{y:0},{y:-16,duration:.2,ease:'power2.out',yoyo:true,repeat:3,immediateRender:false},tt+.4);
    if(document.querySelector(id+' .bolt'))tl.fromTo(id+' .bolt',{x:0},{x:(i,el)=>el.getAttribute('x')<100?10:-10,duration:.25,yoyo:true,repeat:1,ease:'power2.inOut',immediateRender:false},tt+.8);
    if(document.querySelector(id+' .rise'))tl.fromTo(id+' .rise',{y:10,opacity:0},{y:-18,opacity:1,duration:1.1,ease:'sine.out',immediateRender:false},tt+.2);
  });
  tl.to(`#eg${g} .grpLabel`,{opacity:0,y:-30,duration:.3,ease:'power2.in'},d);
  shake(t+.55,6);
});
fxFlash(30.0,.6,.4); fxStreak(37.5,540,.8);
leak(44.3,1.0); fadeOut('#bgE .in',44.8,.5);
master.add(tE,Z.E-30); tl=master;

/* Q: Schlüssel und Tür (Sage-Clips). Die Tür geht ins Licht auf; aus dem Licht kommt die nächste Szene. */
fadeIn('#bgQ .in',Z.Q-.3,.4); tl.fromTo('#qGrund',{opacity:0},{opacity:1,duration:.4,ease:'sine.inOut'},Z.Q-.3);
tl.fromTo('#qKey',{opacity:0,scale:1.25},{opacity:1,scale:1,duration:.5,ease:'power2.out'},Z.Q-.22);
tl.to('#qKey',{opacity:0,scale:.82,duration:.35,ease:'power2.in'},Z.Q+1.18);
tl.fromTo('#qT1',{y:40,opacity:0,filter:'blur(10px)'},{y:0,opacity:1,filter:'blur(0px)',duration:.5,ease:'power3.out'},Z.Q+.05);
tl.to('#qT1',{opacity:0,y:-20,duration:.3},Z.Q+1.2);
tl.fromTo('#vTuer',{opacity:0},{opacity:1,duration:.35,ease:'sine.inOut'},Z.Q+1.17);
tl.fromTo('#vTuer',{scale:1},{scale:1.08,duration:2.8,ease:'power1.in',immediateRender:false},Z.Q+1.17);
tl.fromTo('#qT2',{y:40,opacity:0,filter:'blur(10px)'},{y:0,opacity:1,filter:'blur(0px)',duration:.5,ease:'power3.out'},Z.Q+1.65);
tl.to('#qT2',{opacity:0,duration:.4},Z.P-.65);

/* P: für alle Betriebssysteme (gebaut auf 67,5–82,5 s, eingehängt bei Z.P). Zahlen: Update-Server family-projekt.de/updates/, gezählt am 01.01.2027. */
const tP=abschnitt();
(function(){
  const PRO=[['private-akte','Private Akte Pro',0],['familienakte','Familienakte Pro',1],['notizblock-pro','Notizblock Pro',1],['rezeptbuch-pro','Mein Rezeptbuch Pro',0],['mixarium-pro','Mein Mixarium Pro',0],['privat-brain-pro','Private Brain Pro',0],['workflow-pdf-pro','Workflow PDF Pro',0],['bookledger-pro','BookLedger Pro',1],['datei-organizer','Datei-Organizer Pro',1],['pseudodoc-pro','PseudoDoc Pro',1],['familienbuero-pro','Familienbüro Pro',0]];
  const nA=PRO.length, nW=PRO.filter(p=>p[2]).length;
  const st='fill="none" stroke="#6ee7d3" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"';
  const ART={
    web:`<svg class="art" viewBox="0 0 200 170"><g ${st}><rect class="draw" pathLength="1" x="14" y="18" width="172" height="134" rx="16"/><path class="draw" pathLength="1" d="M14 52H186"/><circle class="draw" pathLength="1" cx="100" cy="102" r="34" stroke="#7c9cff"/><path class="draw" pathLength="1" d="M66 102H134M100 68C82 84 82 120 100 136M100 68C118 84 118 120 100 136" stroke="#7c9cff"/></g><g fill="#6ee7d3"><circle cx="34" cy="35" r="5"/><circle cx="52" cy="35" r="5"/><circle cx="70" cy="35" r="5"/></g></svg>`,
    android:`<svg class="art" viewBox="0 0 200 170"><g ${st}><rect class="draw" pathLength="1" x="58" y="8" width="84" height="154" rx="18"/><path class="draw" pathLength="1" d="M88 24H112"/><path class="draw" pathLength="1" d="M78 92l16 16 30-36" stroke="#7c9cff" stroke-width="8"/></g><circle cx="100" cy="144" r="5" fill="#6ee7d3"/></svg>`,
    windows:`<svg class="art" viewBox="0 0 200 170"><g ${st}><rect class="draw" pathLength="1" x="12" y="14" width="176" height="112" rx="12"/><path class="draw" pathLength="1" d="M100 126V150M64 152H136"/><rect class="draw" pathLength="1" x="42" y="38" width="116" height="66" rx="8" stroke="#7c9cff"/><path class="draw" pathLength="1" d="M42 56H158" stroke="#7c9cff"/></g></svg>`};
  const DEV=[['web','Im Browser','Jede Web-App startet sofort.<br>Auch auf iPhone und iPad.',['m/eigen-private-akte','m/eigen-notizblock','m/markt-rezeptbuch','m/markt-mixarium','m/eigen-familienakte']],
             ['android','Android',`<b class="cnt" data-n="${nA}" style="color:#6ee7d3;font-size:34px">0</b> Apps als eigene App<br>zum Installieren`,['pro/private-akte','pro/notizblock-pro','pro/rezeptbuch-pro','pro/mixarium-pro','pro/privat-brain-pro']],
             ['windows','Windows',`<b class="cnt" data-n="${nW}" style="color:#a78bfa;font-size:34px">0</b> Apps als eigenes Programm<br>für den PC`,PRO.filter(p=>p[2]).map(p=>'pro/'+p[0])]];
  $('#pDevs').innerHTML=DEV.map(([k,n,sub,ics],i)=>`<div class="dev" id="dev${i}" style="left:${150+i*560}px">${ART[k]}<div class="dn">${n}</div><div class="ds">${sub}</div><div class="di">${ics.map(c=>`<img src="assets/icons/${c}.png" alt="">`).join('')}</div></div>`).join('');
  const W=404,G=24,X0=(1920-4*W-3*G)/2;
  $('#pGrid').innerHTML=PRO.map(([k,n,w],i)=>{const r=Math.floor(i/4),c=i%4,off=r===2?(W+G)/2:0;return `<div class="pcard" style="left:${X0+off+c*(W+G)}px;top:${286+r*164}px"><img src="assets/icons/pro/${k}.png" alt=""><div class="pn" style="font-size:26px">${n}</div><div class="pb"><span class="os a">Android</span>${w?'<span class="os w">Windows</span>':''}</div></div>`}).join('')
    +`<div id="pSum" style="position:absolute;left:0;right:0;top:812px;display:flex;justify-content:center;gap:26px;font-size:36px;font-weight:700"><span class="os a" style="font-size:32px;padding:14px 30px">${nA} × Android</span><span class="os w" style="font-size:32px;padding:14px 30px">${nW} × Windows</span><span class="os" style="font-size:32px;padding:14px 30px;border:1px solid rgba(124,156,255,.6);background:rgba(124,156,255,.12);color:#dbe4ff">Web-App: jeder Browser</span></div>`;

  fadeIn('#bgP .in',67.1,.5); tl.fromTo('#pErde',{scale:1.3,rotation:3},{scale:1.05,rotation:0,duration:15.6,ease:'power1.out'},67.1);
  fxFlash(67.5,1,.75); fxStreak(67.5,420,1);   // aus dem Licht der offenen Tür
  tl.fromTo('#pKick',{x:-60,opacity:0},{x:0,opacity:1,duration:.5,ease:'power3.out'},67.55);
  tl.fromTo('#pHead',{y:50,opacity:0,filter:'blur(12px)'},{y:0,opacity:1,filter:'blur(0px)',duration:.7,ease:'power3.out'},67.6);
  DEV.forEach((d,i)=>{const D='#dev'+i,t=67.95+i*.42;
    tl.fromTo(D,{y:120,rotationX:-28,opacity:0,transformPerspective:1400},{y:0,rotationX:0,opacity:1,duration:.75,ease:'power3.out'},t);
    tl.fromTo(D+' .draw',{strokeDashoffset:1},{strokeDashoffset:0,duration:.9,stagger:.1,ease:'power2.out'},t+.2);
    tl.fromTo(D+' .dn',{scale:1.5,opacity:0},{scale:1,opacity:1,duration:.45,ease:'power4.out'},t+.35);
    tl.fromTo(D+' .ds',{y:16,opacity:0},{y:0,opacity:1,duration:.5,ease:'power2.out'},t+.55);
    tl.fromTo(D+' .di img',{scale:0,opacity:0},{scale:1,opacity:1,duration:.4,stagger:.07,ease:'back.out(2.4)'},t+.85);
    const c=document.querySelector(D+' .cnt'); if(c){const o={v:0};tl.to(o,{v:+c.dataset.n,duration:.9,ease:'power2.out',onUpdate:()=>{c.textContent=Math.round(o.v)}},t+.6)}
    tl.to(D,{y:-10,duration:1.6,ease:'sine.inOut',yoyo:true,repeat:1},t+1.4+i*.2);
  });
  tl.fromTo('#pCapA',{opacity:0},{opacity:1,duration:.5},70.4);
  tl.to('#pA',{opacity:0,y:-50,scale:.96,duration:.5,ease:'power2.in'},74.45);
  fxStreak(75,540,.9);
  tl.fromTo('#pB',{opacity:0},{opacity:1,duration:.01,immediateRender:false},74.95);
  tl.fromTo('#pHeadB',{x:-80,opacity:0,filter:'blur(10px)'},{x:0,opacity:1,filter:'blur(0px)',duration:.6,ease:'power3.out'},75.0);
  tl.fromTo('#pGrid .pcard',{y:60,scale:.85,opacity:0},{y:0,scale:1,opacity:1,duration:.5,stagger:.075,ease:'back.out(1.6)'},75.25);
  tl.fromTo('#pGrid .pcard .os',{scale:0,opacity:0},{scale:1,opacity:1,duration:.32,stagger:.045,ease:'back.out(3)'},75.75);
  tl.fromTo('#pSum .os',{y:30,opacity:0},{y:0,opacity:1,duration:.5,stagger:.25,ease:'back.out(2)'},77.4);
  tl.fromTo('#pCapB',{opacity:0},{opacity:1,duration:.5},78.2);
  tl.fromTo('#pGrid .pcard',{filter:'brightness(1)'},{filter:'brightness(1.35)',duration:.22,stagger:.05,yoyo:true,repeat:1,ease:'sine.inOut',immediateRender:false},79.4);
  tl.to(['#pB','#pKick'],{opacity:0,scale:1.04,duration:.5,ease:'power2.in'},81.85);
  leak(81.9,.9); fadeOut('#bgP .in',82.3,.5);
})();
master.add(tP,Z.P-67.5); tl=master;
/* S: Stadt-Filme mit den Figuren (gebaut auf 82,5–97,5 s, eingehängt bei Z.S), ohne Sprache, je Ausschnitt ein Thema als Schrift */
const tS=abschnitt();
(function(){
  fadeIn('#bgS .in',82.2,.5); tl.fromTo('#sGold',{scale:1.25},{scale:1.05,duration:15.6,ease:'none'},82.2);
  tl.fromTo('#sFrame',{scale:.84,y:60,rotationX:10,opacity:0,transformPerspective:1800},{scale:1,y:0,rotationX:0,opacity:1,duration:.8,ease:'power3.out'},82.45);
  tl.fromTo('#sKick',{x:-40,opacity:0},{x:0,opacity:1,duration:.5,ease:'power3.out'},83.0);
  tl.fromTo('#sCapF',{opacity:0},{opacity:1,duration:.5},83.4);
  for(let i=0;i<4;i++){const t=82.5+i*3.75, v='#sv'+i, c='#sc'+i;
    tl.fromTo(v,{opacity:0},{opacity:1,duration:i?.4:.01,ease:'sine.inOut',immediateRender:false},t-(i?.2:.1));
    tl.fromTo(v,{scale:1.0},{scale:1.07,duration:4.1,ease:'none',immediateRender:false},t-.2);
    if(i<3)tl.to(v,{opacity:0,duration:.01},t+3.75+.25);
    tl.fromTo(c,{opacity:0},{opacity:1,duration:.01,immediateRender:false},t+.3);
    tl.fromTo(c+' .s1',{y:50,opacity:0,filter:'blur(10px)'},{y:0,opacity:1,filter:'blur(0px)',duration:.55,ease:'power3.out',immediateRender:false},t+.3);
    tl.fromTo(c+' .s2',{y:24,opacity:0},{y:0,opacity:1,duration:.5,ease:'power2.out',immediateRender:false},t+.6);
    tl.to(c,{opacity:0,y:-20,duration:.3,ease:'power2.in'},t+3.4);
    if(i)fxFlash(t,.22,.35);
  }
  tl.to(['#sFrame','#sCapF'],{opacity:0,scale:.93,duration:.5,ease:'power2.in'},97.0);
  leak(96.9,.9); fadeOut('#bgS .in',97.3,.5);
})();
master.add(tS,Z.S-82.5); tl=master;
/* F, G, H: nachprüfbar, Drop 2, Schluss (gebaut auf 37,5–60 s, eingehängt bei Z.F) */
const tF=abschnitt();
/* F: Nachpruefbar */
fadeIn('#bgF .in',37.2,.5);
tl.fromTo('#cF .kicker',{x:-60,opacity:0},{x:0,opacity:1,duration:.5,ease:'power3.out'},37.5);
tl.fromTo('#fHead',{y:40,opacity:0,filter:'blur(10px)'},{y:0,opacity:1,filter:'blur(0px)',duration:.6,ease:'power3.out'},37.55);
$$('#rows .row').forEach((r,k)=>{const t=37.6+k*.234,id=r;
  tl.fromTo(r,{x:-80,opacity:0},{x:0,opacity:1,duration:.4,ease:'power3.out'},t-.15);
  tl.fromTo(r.querySelector('.fill'),{scaleX:0},{scaleX:1,duration:.6,ease:'power2.out'},t);
  tl.fromTo(r.querySelector('.fill'),{backgroundPosition:'100% 0'},{backgroundPosition:'0% 0',duration:2.2,ease:'none'},t);
  const st=r.querySelectorAll('.odo .st');[[st[0],1],[st[1],10],[st[2],100]].forEach(([e,n])=>tl.fromTo(e,{y:0},{y:-46*n,duration:.6,ease:'power2.out'},t));
  tl.fromTo(r.querySelector('.dt'),{opacity:0},{opacity:1,duration:.3},t+.5);
});
tl.fromTo('#fPill',{scale:.6,opacity:0},{scale:1,opacity:1,duration:.5,ease:'back.out(2.5)'},39.84);
tl.fromTo('#fFoot',{opacity:0},{opacity:1,duration:.5},40.2);
tl.fromTo('#rows .fill',{filter:'brightness(1)'},{filter:'brightness(1.8)',duration:.25,stagger:.06,yoyo:true,repeat:1,ease:'sine.inOut',immediateRender:false},41.6);
// die Zeilen bleiben bis zum Schlag stehen und fliegen erst mit ihm weg: kein leeres Bild vor Drop 2
tl.to('#rows .row',{scale:1.12,opacity:0,filter:'blur(8px)',duration:.62,stagger:.045,ease:'power2.in'},44.12);
tl.to(['#fHead','#cF .kicker','#fPill','#fFoot'],{opacity:0,duration:.45,ease:'power2.in'},44.55);

/* G: Drop 2 */
fadeIn('#bgG .in',45,.2); fxFlash(45,1,.8); fxStreak(45,540,1.4); shake(45,22);
tl.fromTo('#bgG .g0',{scale:1.5},{scale:1.05,duration:2.6,ease:'power2.out'},45);
tl.to('#bgG .g1',{opacity:1,duration:.5},47.0); tl.fromTo('#bgG .g1',{scale:1.4,rotation:-4},{scale:1.05,rotation:0,duration:3.4,ease:'power1.out'},47.0);
tl.to('#bgG .g2',{opacity:1,duration:.5},49.8); tl.fromTo('#bgG .g2',{scale:1.3},{scale:1.08,duration:3.2,ease:'power1.out'},49.8);
[['#w1',45.3],['#w2',46.0],['#w3',46.7]].forEach(([s,t])=>{tl.fromTo(s,{scale:2.6,opacity:0,filter:'blur(14px) drop-shadow(0px 0px 0px rgba(255,0,80,0)) drop-shadow(0px 0px 0px rgba(0,220,255,0))'},{scale:1,opacity:1,filter:'blur(0px) drop-shadow(10px 0px 0px rgba(255,0,80,.8)) drop-shadow(-10px 0px 0px rgba(0,220,255,.8))',duration:.28,ease:'power4.in',immediateRender:false},t);tl.to(s,{filter:'blur(0px) drop-shadow(0px 0px 0px rgba(255,0,80,0)) drop-shadow(0px 0px 0px rgba(0,220,255,0))',duration:.35,ease:'power2.out'},t+.28);shake(t+.28,9)});
[['#w1',-1400,-200],['#w2',1500,80],['#w3',-1300,300]].forEach(([s,x,y],i)=>tl.to(s,{x,y,rotation:x>0?18:-18,opacity:0,filter:'blur(12px) drop-shadow(0px 0px 0px rgba(255,0,80,0)) drop-shadow(0px 0px 0px rgba(0,220,255,0))',duration:.5,ease:'power3.in'},48.6+i*.05));
tl.fromTo('#card',{x:300,rotationY:-30,opacity:0,transformPerspective:1600},{x:0,rotationY:0,opacity:1,duration:.8,ease:'power3.out'},49.0);
tl.fromTo('#cardImg',{scale:1.0},{scale:1.07,duration:3.6,ease:'none'},49.0);
['#k1','#k2','#k3'].forEach((s,i)=>tl.fromTo(s,{x:-120,opacity:0,filter:'blur(10px)'},{x:0,opacity:1,filter:'blur(0px)',duration:.5,ease:'power3.out'},49.2+i*.42));
tl.to(['#k1','#k2','#k3','#card'],{opacity:0,y:-40,duration:.4,ease:'power2.in'},52.1);
leak(52.2,.7); fadeOut('#bgG .in',52.5,.4);

/* H: Finale */
fadeIn('#bgH .in',52.3,.5); fxFlash(52.5,.6,.5); shake(52.5,12);
tl.fromTo('#kos2',{x:-400,scale:1.08},{x:-160,scale:1,duration:11.4,ease:'power1.out'},52.3);
tl.fromTo('#fluidWrap',{opacity:0},{opacity:1,duration:.5,ease:'power2.out',immediateRender:false},52.6);
tl.to('#fluidWrap',{opacity:0,duration:.3},56.1);
$$('#hTiles .ht').forEach((t,i)=>{tl.fromTo(t,{scale:0,opacity:0},{scale:1,opacity:1,duration:.4,ease:'back.out(2)',immediateRender:false},52.6+i*.02);tl.to(t,{x:+t.dataset.dx,y:+t.dataset.dy,scale:.1,rotation:180,opacity:0,filter:'blur(6px)',duration:1.2,ease:'power3.in'},53.4+i*.045)});
$$('#logoH .lsh').forEach((s,k)=>{const sx=k%2?1:-1,sy=k<2?-1:1;tl.fromTo(s,{x:sx*260,y:sy*220,rotation:sx*sy*50,opacity:0},{x:0,y:0,rotation:0,opacity:1,duration:.45,ease:'power4.out',immediateRender:false},56.0)});
fxFlash(56.25,.8,.6); fxStreak(56.25,340,1.2); shake(56.25,14);
tl.fromTo('#logoH',{filter:'drop-shadow(0px 0px 0px rgba(110,231,211,0))'},{filter:'drop-shadow(0px 0px 40px rgba(110,231,211,.8))',duration:.4,yoyo:true,repeat:1,ease:'sine.inOut',immediateRender:false},56.25);
tl.fromTo('#titleH .lt',{y:70,opacity:0,filter:'blur(8px)'},{y:0,opacity:1,filter:'blur(0px)',duration:.5,stagger:.03,ease:'power3.out'},56.45);
tl.fromTo('#tagH',{y:20,opacity:0},{y:0,opacity:1,duration:.6,ease:'power3.out'},56.9);
tl.fromTo('#urlH',{scale:.7,opacity:0,scaleX:1.4},{scale:1,opacity:1,scaleX:1,duration:.7,ease:'power3.out'},57.2);
tl.fromTo('#pillsH .pill',{y:30,opacity:0},{y:0,opacity:1,duration:.45,stagger:.2,ease:'back.out(2)'},57.4);
tl.fromTo('#capH',{opacity:0},{opacity:1,duration:.5},57.9);
fxStreak(58.5,700,1);
// der Schluss bleibt stehen: leichtes Atmen, zwei Lichtstreifen, dann ins Schwarz
tl.to(['#logoH','#titleH','#tagH','#urlH','#pillsH','#capH'],{y:-8,duration:2.2,ease:'sine.inOut',yoyo:true,repeat:1,stagger:.04},58.6);
tl.fromTo('#urlH',{filter:'drop-shadow(0px 0px 0px rgba(110,231,211,0))'},{filter:'drop-shadow(0px 0px 26px rgba(110,231,211,.9))',duration:.5,yoyo:true,repeat:1,ease:'sine.inOut',immediateRender:false},60.3);
fxStreak(60.3,700,.9); fxStreak(61.9,340,.7);
tl.fromTo('#black',{opacity:0},{opacity:1,duration:.95,ease:'power1.in',immediateRender:false},62.72);
master.add(tF,Z.F-37.5); tl=master;
// Szenen mit Videos sind nicht getaktet (das Werkzeug liest die Zeiten der Videos absolut): hier werden sie sichtbar geschaltet
[['#cO',0,4.4],['#cT',Z.T-.1,Z.B+.65],['#cL',Z.L-.1,Z.D+.15],['#cM',Z.M-.1,Z.E+.15],['#cQ',Z.Q-.3,Z.P+.75]].forEach(([s,a,b])=>{master.set(s,{opacity:1},a);master.set(s,{opacity:0},b)});
master.set({},{},Z.ENDE);
window.FILM_ZEITACHSE=master;   // angemeldet wird sie in index.html
})();
