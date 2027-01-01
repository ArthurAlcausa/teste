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
(T.etapas||[]).forEach(([n,t])=>$('ps').append(el('li',{},el('h3',{textContent:n}),el('p',{textContent:t}))));

// Juliana e rodapé
if(T.formacao)$('jt').append(el('p',{textContent:T.formacao}));
if(T.retrato){$('retrato').hidden=false;const f=el('img',{loading:'lazy',src:T.retrato,alt:'Juliana Choairy, sorrindo, ao lado de um abajur'});f.onerror=()=>{$('retrato').hidden=true;$('ju').classList.remove('foto')};$('retrato').append(f);$('ju').classList.add('foto');$('jt').prepend($('jh'))}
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

// movimento: cada valor persegue a rolagem com a mesma suavidade, em qualquer taxa de atualização da tela
const ws=[...$('org').children],porta=$('porta'),dia=$('dia'),fig=[...document.querySelectorAll('.id figure')],folhas=[...document.querySelectorAll('.folha')],V={};let on=false,t0=0,vivo=false,pp=1;
const vai=(k,x)=>{const a=V[k];if(a===undefined||Math.abs(x-a)<.0006)return V[k]=x;vivo=true;return V[k]=a+(x-a)*pp};
const run=t=>{on=false;vivo=false;pp=1-Math.exp(-Math.min(60,t-t0||16)/80);t0=t;const h=innerHeight,w=innerWidth;
// leitura primeiro, escrita depois, para não forçar o navegador a recalcular a página
const O=$('org').getBoundingClientRect(),m=$('morar').getBoundingClientRect(),F=fig.map(f=>f.getBoundingClientRect()),L=folhas.map(f=>f.getBoundingClientRect().top);
L.forEach((y,i)=>{if(y>-h&&y<h*1.2){const a=vai('l'+i,cl(1-y/(h*.9)));folhas[i].style.setProperty('--c',(1-a)*(w<760?50:26)+'vw')}});
if(O.bottom>-h&&O.top<h*1.5){const k=vai('o',(h*.82-O.top)/(O.height+h*.3));ws.forEach((e,i)=>e.style.opacity=.16+.84*cl(k*(ws.length+4)-i,0,4)/4)}
if(m.top<h&&m.bottom>0){const x=vai('m',-m.top/(m.height-2*h)),a=su(-.55,.62,x),o=su(.55,.8,x),p=porta.style;
p.clipPath=a>.999?'none':`inset(${16*(1-a)}% ${(w<760?12:30)*(1-a)}% 0 round ${(w<760?.38:.2)*w*(1-a)}px ${(w<760?.38:.2)*w*(1-a)}px 0 0)`;p.setProperty('--z',1.16-.16*a+.05*cl(x-1));p.setProperty('--o',o);dia.style.opacity=o;dia.style.transform=`translate3d(0,${(1-o)*34}px,0)`}
F.forEach((b,i)=>{if(b.top>h*1.1||b.bottom<-h*.1)return;const x=vai('f'+i,(h-b.top)/(h+b.height)),c=su(.02,.44,x);fig[i].style.clipPath=c>.999?'none':`circle(${18+132*c}% at ${['0% 100%','100% 100%','0% 0%'][i]})`;fig[i].firstChild.style.transform=`translate3d(0,${(x-.5)*-10}%,0) scale(1.14)`});
if(vivo)ask()};
const ask=()=>{if(!on){on=true;requestAnimationFrame(run)}};
if(calm)porta.style.cssText='--z:1;--o:1';else{addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);ask()}
}
