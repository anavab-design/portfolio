/* Project Case Builder: motor da página de case. Lê window.CASE (dados do projeto) e monta as interações. */
(function(){
const P=window.CASE, B=window.BASE||'';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const DESK=matchMedia('(min-width: 901px)');
const brand=k=>`${B}assets/brand/${k}.svg`;
const HAS=new Set(['whatsapp','openai','n8n','meta','instagram','google-ads','google-drive','google-calendar','google-sheets','clickup','trello','php','python','nextjs','docker','typescript','react','tailwindcss','gsap','nginx','threejs','figma','javascript','google-analytics']);

/* ---------- telas ---------- */
function head(t,st,ic){return `<div class="ui-h">${ic&&HAS.has(ic)?`<img src="${brand(ic)}" alt="">`:''}<b>${esc(t)}</b><small>${esc(st||'online')}</small></div>`}
function ui(s){
 switch(s.ui){
 case 'shot':return `<div class="ui">${head(s.t||P.site_url||'',s.st||'no ar')}<img src="telas/${s.f}" alt="" style="display:block;width:100%;aspect-ratio:16/10;object-fit:cover;object-position:top"></div>`;
 case 'chat':{const msgs=P.chat.msgs.slice(0,s.n||P.chat.msgs.length);return `<div class="ui">${head(P.chat.nome,'online','whatsapp')}<div class="ui-b" style="justify-content:flex-end">${msgs.map(([w,t])=>w==='s'?`<div class="ev">${esc(t.replace(/^[^\wÀ-ú]+/,''))}</div>`:`<div class="m ${w==='ia'?'ia':''}">${esc(t)}</div>`).join('')}</div></div>`}
 case 'log':return `<div class="ui">${head('Eventos do sistema','ao vivo')}<div class="ui-b"><div class="log">${s.linhas.map(l=>`<div>${esc(l)}</div>`).join('')}</div></div></div>`;
 case 'fields':return `<div class="ui">${head('Ficha do lead','preenchida pela IA')}<div class="ui-b" style="gap:0">${s.campos.map(([a,b])=>`<div class="fld"><span>${esc(a)}</span><b>${esc(b)}</b><i>✓</i></div>`).join('')}</div></div>`;
 case 'kanban':return `<div class="ui">${head('Funil','atualizando')}<div class="ui-b"><div class="kb">${s.colunas.map(c=>`<div class="col"><small>${esc(c)}</small><div class="ghost"></div><div class="ghost" style="opacity:.5"></div></div>`).join('')}<div class="card" style="left:${(s.pos/s.colunas.length)*100}%"><b>Lead · ${esc(P.chat.nome.split('·')[0].trim())}</b>${esc(s.colunas[s.pos])}</div></div></div></div>`;
 case 'table':{const t=P.tabela;return `<div class="ui">${head(t.titulo||'Conferência de cadastros',t.estado||'sincronizado')}<div class="ui-b"><table class="tb"><thead><tr>${t.cols.map(c=>`<th>${esc(c.toUpperCase())}</th>`).join('')}</tr></thead><tbody>${t.rows.map(r=>`<tr><td>${esc(r[0])}</td>${[1,2,3].map(k=>`<td class="${(s.marcar!==false&&r[4]===k)?'x':''}">${esc(r[k])}</td>`).join('')}</tr>`).join('')}</tbody></table>${s.tarefa?`<div class="task">${HAS.has(t.ic||'clickup')?`<img src="${brand(t.ic||'clickup')}" alt="">`:''}${esc(t.tarefa.replace('ClickUp · ',''))}</div>`:''}</div></div>`}
 case 'rules':{const r=P.regras,n=s.n??r.itens.length;return `<div class="ui">${head(r.lead,'em análise','whatsapp')}<div class="ui-b" style="gap:0">${r.itens.slice(0,n).map(([a,v])=>`<div class="rw"><span>${esc(a)}</span><b>${esc(v)} ✓</b></div>`).join('')}${n>=r.itens.length?`<div class="verd">${esc(r.veredito)}</div>`:''}</div></div>`}
 case 'dash':{const d=P.dash;return `<div class="ui">${head(d.janela||'Portal do cliente',d.estado||'cifrado')}<div class="ui-b"><div class="kp">${d.kpis.map(([a,v])=>`<div><small>${esc(a.toUpperCase())}</small><b>${esc(v)}</b></div>`).join('')}</div><div class="br">${d.barras.map(h=>`<i style="--h:${h}%"></i>`).join('')}</div></div></div>`}
 case 'calendar':{const a=P.agenda;let c='';for(let d=1;d<=28;d++){const ev=a.eventos.filter(e=>e[0]===d);c+=`<div class="dy">${d}${ev.map(e=>`<em>${esc(e[1])}</em>`).join('')}</div>`}return `<div class="ui">${head('Agenda · '+a.mes,'sincronizado','google-calendar')}<div class="ui-b"><div class="cal">${['D','S','T','Q','Q','S','S'].map(x=>`<small>${x}</small>`).join('')}${c}</div></div></div>`}
 case 'catalog':{const c=P.catalogo;return `<div class="ui">${head('Cardápio · varejo','aberto')}<div class="ui-b" style="gap:0">${c.itens.map(([a,b,v])=>`<div class="pr"><i></i><div><b>${esc(a)}</b><small>${esc(b)}</small></div><em>${esc(v)}</em></div>`).join('')}</div></div>`}
 }
 return '';
}

/* ---------- hero: rede da arquitetura em profundidade ---------- */
function hero(){
 const cv=$('#net'),ctx=cv.getContext('2d');let W,H,dpr;
 const labels=P.fluxo.map(f=>f.t);
 const N=[];const rnd=(a,b)=>a+Math.random()*(b-a);
 // nós principais (o fluxo do projeto) em linha diagonal, mais nós de poeira
 const nar=innerWidth<900;labels.forEach((t,i)=>{const k=i/(labels.length-1||1);N.push({x:nar?.12+.76*k:.62+.32*k,y:nar?.08+((i%2)?.06:0):.14+.5*k+((i%2)?-.06:.06),z:rnd(.6,1),t,ic:P.fluxo[i].ic,main:1})});
 for(let i=0;i<70;i++)N.push({x:rnd(-.05,1.05),y:rnd(-.05,1.05),z:rnd(.15,.7)});
 const E=[];for(let i=0;i<labels.length-1;i++)E.push([i,i+1]);
 N.forEach((n,i)=>{if(n.main)return;let best=-1,bd=9;N.forEach((m,j)=>{if(j===i)return;const d=Math.hypot(m.x-n.x,m.y-n.y);if(d<bd&&d>.02){bd=d;best=j}});if(bd<.14)E.push([i,best])});
 const imgs={};N.forEach(n=>{if(n.ic&&HAS.has(n.ic)){const im=new Image();im.src=brand(n.ic);imgs[n.ic]=im}});
 const pulses=[];let mx=0,my=0,tx=0,ty=0,sc=0;
 const size=()=>{dpr=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)};
 size();addEventListener('resize',size);
 addEventListener('pointermove',e=>{tx=(e.clientX/W-.5);ty=(e.clientY/H-.5)});
 const A=getComputedStyle(document.documentElement).getPropertyValue('--a').trim()||'#ff7a3c';
 const pos=n=>{const k=n.z;return[(n.x+mx*.06*k)*W,(n.y+my*.06*k)*H-sc*120*k]};
 let t0=performance.now();
 const frame=t=>{
  mx+=(tx-mx)*.05;my+=(ty-my)*.05;sc=Math.min(1,scrollY/innerHeight);
  ctx.clearRect(0,0,W,H);
  E.forEach(([a,b])=>{const A1=pos(N[a]),B1=pos(N[b]);const main=N[a].main&&N[b].main;ctx.strokeStyle=main?`rgba(255,255,255,.28)`:`rgba(255,255,255,${.05*N[a].z})`;ctx.lineWidth=main?1.2:.6;ctx.beginPath();ctx.moveTo(...A1);ctx.lineTo(...B1);ctx.stroke()});
  if(!RM&&t-t0>520){t0=t;pulses.push({e:Math.floor(Math.random()*(labels.length-1)),p:0})}
  pulses.forEach(q=>{q.p+=.012;const[a,b]=E[q.e];const A1=pos(N[a]),B1=pos(N[b]);const x=A1[0]+(B1[0]-A1[0])*q.p,y=A1[1]+(B1[1]-A1[1])*q.p;const g=ctx.createRadialGradient(x,y,0,x,y,16);g.addColorStop(0,A);g.addColorStop(1,'transparent');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,16,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x,y,2,0,7);ctx.fill()});
  for(let i=pulses.length-1;i>=0;i--)if(pulses[i].p>=1)pulses.splice(i,1);
  N.forEach(n=>{const[x,y]=pos(n);if(!n.main){ctx.fillStyle=`rgba(255,255,255,${.12+.3*n.z})`;ctx.beginPath();ctx.arc(x,y,1.2*n.z+.4,0,7);ctx.fill();return}
   const r=26;ctx.fillStyle='#111217';ctx.strokeStyle='rgba(255,255,255,.16)';ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(x-r,y-r,r*2,r*2,12);ctx.fill();ctx.stroke();
   const im=imgs[n.ic];if(im&&im.complete&&im.naturalWidth){if(n.ic==='openai'||n.ic==='nextjs'||n.ic==='threejs')ctx.filter='invert(1)';ctx.drawImage(im,x-13,y-13,26,26);ctx.filter='none'}else{ctx.fillStyle=A;ctx.beginPath();ctx.arc(x,y,5,0,7);ctx.fill()}
   ctx.fillStyle='rgba(243,243,241,.85)';ctx.font='500 13px Geist, system-ui';ctx.textAlign='center';ctx.fillText(n.t,x,y+r+20)});
  requestAnimationFrame(frame)};
 requestAnimationFrame(frame);
}

/* ---------- montagem ---------- */
function build(){
 // telas do palco (versão móvel dentro de cada passo)
 $$('.step').forEach((el,i)=>{const m=$('.ui-m',el);if(m)m.innerHTML=ui(P.case.palco[i])});
 const stage=$('#stage .frame');
 const show=i=>{stage.innerHTML=`<span class="tag">${String(i+1).padStart(2,'0')} / ${P.case.palco.length} · simulação com dados fictícios</span>`+ui(P.case.palco[i]);$$('.step').forEach((s,j)=>s.classList.toggle('on',j===i));
  if(!RM&&window.gsap){gsap.from(stage.querySelectorAll('.m,.log div,.fld,.rw,.ev,.tb tr,.pr,.dy em,.kp div,.br i'),{opacity:0,y:12,duration:.5,stagger:.08,ease:'power2.out'})}};
 show(0);
 // documentação: índice ativo
 const links=$$('.docs nav a');
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){links.forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}}),{rootMargin:'-40% 0px -55% 0px'});
 $$('.docs article section').forEach(s=>io.observe(s));
 // antes / depois
 const ba=$('.ba');if(ba){const set=x=>{const r=ba.getBoundingClientRect();const p=Math.max(4,Math.min(96,(x-r.left)/r.width*100));ba.style.setProperty('--x',p+'%')};
  let drag=false;ba.addEventListener('pointerdown',e=>{drag=true;set(e.clientX);ba.setPointerCapture(e.pointerId)});ba.addEventListener('pointermove',e=>drag&&set(e.clientX));ba.addEventListener('pointerup',()=>drag=false);
  const hb=$('.ba .handle button');hb.addEventListener('keydown',e=>{const cur=parseFloat(getComputedStyle(ba).getPropertyValue('--x'))||50;if(e.key==='ArrowLeft')ba.style.setProperty('--x',Math.max(4,cur-5)+'%');if(e.key==='ArrowRight')ba.style.setProperty('--x',Math.min(96,cur+5)+'%')})}
 // diagrama: alternar estático
 const tg=$('#dg-still');if(tg)tg.addEventListener('click',()=>{const d=$('.arch .dg');const st=d.hasAttribute('data-dg-still');st?d.removeAttribute('data-dg-still'):d.setAttribute('data-dg-still','');tg.textContent=st?'Pausar animação':'Animar';location.hash='';});
 hero();
 if(RM||!window.gsap)return;
 gsap.registerPlugin(ScrollTrigger);
 const lenis=new Lenis({lerp:.1});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
 $$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const h=a.getAttribute('href');if(h.length>1&&$(h)){e.preventDefault();lenis.scrollTo(h,{offset:-70})}}));
 gsap.to('.prog',{scaleX:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:.3}});
 // hero: entrada do título por máscara, depois o hero recua com a rolagem
 gsap.from('.hero h1 .ln>span',{yPercent:110,duration:1.1,ease:'expo.out',stagger:.09,delay:.15});
 gsap.from('.hero .row>*,.hero .mono',{opacity:0,y:20,duration:.9,ease:'power3.out',stagger:.08,delay:.5});
 gsap.to('.hero .wrap',{yPercent:-18,opacity:0,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
 // problema: as palavras acendem com a rolagem
 gsap.to('.prob .big .w',{opacity:1,stagger:.05,ease:'none',scrollTrigger:{trigger:'.prob .big',start:'top 80%',end:'bottom 45%',scrub:true}});
 $$('.agit div').forEach((d,i)=>gsap.fromTo(d,{'--w':'0%'},{'--w':'100%',ease:'none',scrollTrigger:{trigger:d,start:'top 85%',end:'top 55%',scrub:true}}));
 gsap.from('.sol p',{opacity:0,y:40,duration:1,ease:'power3.out',scrollTrigger:{trigger:'.sol',start:'top 75%'}});
 // palco: cada passo troca a tela; o trilho enche
 ScrollTrigger.matchMedia({'(min-width: 901px)':()=>{
  $$('.step').forEach((s,i)=>ScrollTrigger.create({trigger:s,start:'top 55%',end:'bottom 55%',onToggle:self=>self.isActive&&show(i)}));
  gsap.to('.rail i',{scaleY:1,ease:'none',scrollTrigger:{trigger:'.steps',start:'top 55%',end:'bottom 55%',scrub:true}});
  // decisões em rolagem horizontal
  const tr=$('.hz .track');const dist=()=>tr.scrollWidth-innerWidth;
  gsap.to(tr,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:'.hz',start:'top top',end:()=>'+='+dist(),pin:true,scrub:.6,invalidateOnRefresh:true}});
  gsap.utils.toArray('.dcard .n').forEach(n=>gsap.from(n,{xPercent:40,ease:'none',scrollTrigger:{trigger:'.hz',start:'top top',end:()=>'+='+dist(),scrub:true}}));
 }});
 // telas reais: a tela de baixo recua e escurece quando a próxima sobe
 const sfs=$$('.sf');sfs.forEach((s,i)=>{const nx=sfs[i+1];if(!nx)return;gsap.to(s.querySelector('.bwf'),{scale:.92,opacity:.35,ease:'none',scrollTrigger:{trigger:nx,start:'top bottom',end:'top 20%',scrub:true}})});
 if(sfs.length)gsap.from(sfs[0].querySelector('.bwf'),{y:80,rotateX:10,opacity:0,ease:'none',transformPerspective:1200,scrollTrigger:{trigger:sfs[0],start:'top 95%',end:'top 45%',scrub:true}});
 // arquitetura: o painel cresce ao entrar
 gsap.from('.arch .panel',{scale:.9,opacity:.3,borderRadius:60,ease:'none',scrollTrigger:{trigger:'.arch .panel',start:'top 95%',end:'top 35%',scrub:true}});
 // benefícios: entram em cascata lateral
 gsap.from('.bn',{x:-30,opacity:0,stagger:.12,duration:.8,ease:'power3.out',scrollTrigger:{trigger:'.res .grid',start:'top 80%'}});
 // CTA: título em escala, botão magnético
 gsap.from('.cta h2',{scale:.86,opacity:.2,transformOrigin:'0 100%',ease:'none',scrollTrigger:{trigger:'.cta',start:'top 90%',end:'top 30%',scrub:true}});
 $$('.mag').forEach(m=>{m.addEventListener('pointermove',e=>{const r=m.getBoundingClientRect();gsap.to(m,{x:(e.clientX-r.left-r.width/2)*.3,y:(e.clientY-r.top-r.height/2)*.4,duration:.4})});m.addEventListener('pointerleave',()=>gsap.to(m,{x:0,y:0,duration:.6,ease:'elastic.out(1,.4)'}))});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();
