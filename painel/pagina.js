// Conteúdo e movimento das seções depois da abertura. Os textos editáveis ficam em dados.js.
{
const $=i=>document.getElementById(i),calm=document.documentElement.classList.contains('calm'),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),su=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const el=(t,p={},...f)=>{const e=Object.assign(document.createElement(t),p);e.append(...f);return e};
const T=typeof DADOS=='undefined'?{}:DADOS,num=(T.whatsapp||'').replace(/\D/g,''),ig=T.instagram||'juchoairyarquitetura';

$('org').replaceChildren(...$('org').textContent.split(' ').flatMap(w=>[el('span',{textContent:w}),' ']));

// serviços
(T.servicos||[]).forEach(([n,t,m],i)=>{const b=el('button',{type:'button'},n,el('small',{},el('span',{textContent:t})));b.setAttribute('aria-pressed',!i);b.onclick=()=>ps(i);b.onpointerenter=e=>e.pointerType=='mouse'&&ps(i);$('sv').append(b);$('fr').append(el('img',{loading:'lazy',decoding:'async',src:`img/${m}.webp`,alt:n,className:i?'':'on'}))});
const ps=i=>[...$('sv').children].forEach((b,j)=>{b.setAttribute('aria-pressed',i==j);$('fr').children[j].classList.toggle('on',i==j)});

// etapas
const D='M50 0V50A50 50 0 0 1 0 100A50 50 0 0 1 50 150A50 50 0 0 0 100 200A50 50 0 0 0 50 250A50 50 0 0 1 0 300A50 50 0 0 1 50 350V400';
$('ps').innerHTML=`<svg viewBox="-6 0 112 400" preserveAspectRatio="none" fill="none" aria-hidden="true"><path d="${D}" stroke="#2a1d1633" stroke-width="1.5" vector-effect="non-scaling-stroke"/><clipPath id="cp"><rect id="ln" x="-20" y="-5" width="140" height="${calm?410:0}"/></clipPath><path clip-path="url(#cp)" d="${D}" stroke="#a4512f" stroke-width="7" vector-effect="non-scaling-stroke"/></svg>`;
(T.etapas||[]).forEach(([n,t],i)=>{const d=el('div',{},el('h3',{textContent:n}),el('p',{textContent:t}));d.style.gridRow=i+1;$('ps').append(el('li',{},d))});

// Juliana e rodapé
if(T.formacao)$('jt').append(el('p',{textContent:T.formacao}));
if(T.retrato){$('retrato').hidden=false;$('retrato').append(el('img',{loading:'lazy',src:T.retrato,alt:'Juliana Choairy'}));$('ju').classList.add('foto');$('jt').prepend($('jh'))}
const fora=(t,h)=>el('a',{textContent:t,href:h,target:'_blank',rel:'noopener'});
$('lj').href=`https://www.instagram.com/${T.instagramJoias||'julianachoairy'}/`;
$('ct').replaceWith(...[T.cidade&&el('span',{textContent:T.cidade}),T.registro&&el('span',{textContent:T.registro}),T.email&&el('a',{textContent:T.email,href:'mailto:'+T.email}),fora('@'+ig,`https://www.instagram.com/${ig}/`)].filter(Boolean));

// contato: três respostas viram a primeira mensagem
const q=[['tipo','O que você imagina?',{'Casa nova':'uma casa nova','Reforma':'uma reforma','Interiores':'um projeto de interiores'}],['quando','Quando pretende começar?',{'Agora':'quero começar agora','Em até 6 meses':'pretendo começar em até 6 meses','Ainda sem data':'ainda não tenho data'}],['valor','Já tem uma faixa de investimento?',{'Já definida':'já tenho o investimento definido','Em definição':'estou definindo o investimento','Ainda não sei':'ainda não sei quanto investir'}]],an={};
for(const[k,t,o]of q){const c=el('div',{className:'ch'});for(const v in o){const b=el('button',{type:'button',textContent:v});b.setAttribute('aria-pressed',false);b.onclick=()=>{an[k]=o[v];[...c.children].forEach(x=>x.setAttribute('aria-pressed',x==b));$('msg').textContent='';liga()};c.append(b)}$('pn').append(el('fieldset',{},el('legend',{textContent:t}),c))}
const txt=()=>`Olá, Juliana. Quero conversar sobre ${an.tipo}: ${an.quando} e ${an.valor}.`;
const cta=el('a',{className:'cta',id:'cta',target:'_blank',rel:'noopener',textContent:num?'Conversar no WhatsApp':'Conversar no Instagram'}),msg=el('p',{id:'msg'});msg.setAttribute('aria-live','polite');$('pn').append(cta,msg);
const liga=()=>cta.href=num?`https://wa.me/${num}${q.every(([k])=>an[k])?'?text='+encodeURIComponent(txt()):''}`:`https://ig.me/m/${ig}`;liga();
cta.onclick=e=>{const f=q.find(([k])=>!an[k]);if(f){e.preventDefault();msg.textContent=`Falta responder: ${f[1]}`;return}
if(num)return;const ok=()=>msg.textContent='Sua mensagem foi copiada. É só colar na conversa.',no=()=>msg.textContent=`Envie esta mensagem na conversa: “${txt()}”`;try{navigator.clipboard.writeText(txt()).then(ok,no)}catch{no()}};

// movimento
const ws=[...$('org').children],porta=$('porta'),dia=$('dia'),fig=[...document.querySelectorAll('.id figure')];let on=false;
const run=()=>{on=false;const h=innerHeight,r=$('org').getBoundingClientRect(),k=(h*.82-r.top)/(r.height+h*.3);
if(r.bottom>-h&&r.top<h*1.5)ws.forEach((w,i)=>w.style.opacity=.16+.84*cl(k*(ws.length+4)-i,0,4)/4);
const m=$('morar').getBoundingClientRect();if(m.top<h&&m.bottom>0){const a=su(-.55,.62,-m.top/(m.height-h)),w=innerWidth,p=porta.style;
p.setProperty('--t',16*(1-a)+'%');p.setProperty('--l',(w<760?12:30)*(1-a)+'%');p.setProperty('--r',(w<760?.38:.2)*w*(1-a)+'px');p.setProperty('--z',1.16-.16*a);const o=su(.55,.8,-m.top/(m.height-h));p.setProperty('--o',o);dia.style.opacity=o;dia.style.transform=`translateY(${(1-o)*34}px)`}
for(const f of fig){const b=f.getBoundingClientRect();if(b.top>h*1.1||b.bottom<-h*.1)continue;const x=(h-b.top)/(h+b.height);f.style.setProperty('--c',18+132*su(.02,.46,x)+'%');f.style.setProperty('--y',(x-.5)*-10+'%')}
const s=$('ps').getBoundingClientRect();$('ln').setAttribute('height',5+400*cl((h*.66-s.top)/s.height))};
if(calm){porta.style.cssText='--t:0%;--l:0%;--r:0px;--z:1;--o:1'}else{const ask=()=>{if(!on){on=true;requestAnimationFrame(run)}};addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);run()}
}
