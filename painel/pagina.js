// Conteúdo e movimento das seções entre a casa e a joia
{
const $=i=>document.getElementById(i),calm=document.documentElement.classList.contains('calm'),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
$('org').innerHTML=$('org').textContent.split(' ').map(w=>`<span>${w}</span>`).join(' ');
const sv=[['Casas','Projeto completo, do terreno às chaves.','obra-0'],['Reformas','Novos espaços e nova luz em uma casa que já existe.','obra-2'],['Interiores','Materiais, cores, móveis e peças sob medida.','obra-1']];
$('sv').innerHTML=sv.map(([n,t],i)=>`<button id="sv${i}" aria-pressed="${!i}">${n}<small>${t}</small></button>`).join('');
$('fr').innerHTML=sv.map(([n,,m],i)=>`<img loading="lazy" src="img/${m}.webp" alt="${n}" class="${i?'':'on'}">`).join('');
const ps=i=>[...$('sv').children].forEach((b,j)=>{b.setAttribute('aria-pressed',i==j);$('fr').children[j].classList.toggle('on',i==j)});
[...$('sv').children].forEach((b,i)=>{b.onclick=()=>ps(i);b.onpointerenter=e=>e.pointerType=='mouse'&&ps(i)});
const et=[['Conversa','Entender a casa, a rotina e o que não pode faltar.'],['Estudo','Primeiros traços, volumes e a luz ao longo do dia.'],['Projeto','Materiais, detalhes e tudo o que a obra precisa.'],['Obra','Acompanhamento de perto, até a casa ficar pronta.']];
const D='M50 0V50A50 50 0 0 1 0 100A50 50 0 0 1 50 150A50 50 0 0 0 100 200A50 50 0 0 0 50 250A50 50 0 0 1 0 300A50 50 0 0 1 50 350V400';
$('ps').innerHTML=`<svg viewBox="-6 0 112 400" preserveAspectRatio="none" fill="none" aria-hidden="true"><path d="${D}" stroke="#2a1d1633" stroke-width="1.5" vector-effect="non-scaling-stroke"/><clipPath id="cp"><rect id="ln" x="-20" y="-5" width="140" height="${calm?410:0}"/></clipPath><path clip-path="url(#cp)" d="${D}" stroke="#a4512f" stroke-width="7" vector-effect="non-scaling-stroke"/></svg>`+et.map(([n,t],i)=>`<li><div style="grid-row:${i+1}"><h3>${n}</h3><p>${t}</p></div></li>`).join('');
const q=[['Tipo','O que você imagina?',['Casa nova','Reforma','Interiores']],['Quando','Quando pretende começar?',['Agora','Em 6 meses','Ainda sem data']],['Investimento','Já tem uma faixa de investimento?',['Já definida','Em definição','Ainda não sei']]],an={};
$('pn').innerHTML=q.map(([k,t,o])=>`<fieldset><legend>${t}</legend><div class="ch">${o.map(v=>`<button type="button" data-k="${k}" aria-pressed="false">${v}</button>`).join('')}</div></fieldset>`).join('')+'<button class="cta" id="cta">Apresentar meu projeto</button><p id="msg" aria-live="polite"></p>';
$('pn').onclick=e=>{const b=e.target.closest('[data-k]');if(b){an[b.dataset.k]=b.textContent;b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x==b));$('msg').textContent='';return}
if(e.target.id=='cta'){const f=q.find(([k])=>!an[k]);$('msg').textContent=f?`Falta responder: ${f[1]}`:`No site final, o WhatsApp dela abre com: “Olá, Juliana. Quero conversar sobre ${an.Tipo=='Interiores'?'interiores':an.Tipo=='Reforma'?'uma reforma':'uma casa nova'}. Início: ${an.Quando.toLowerCase()}. Investimento: ${an.Investimento.toLowerCase()}.”`}};
const ws=[...$('org').children];let on=false;
const run=()=>{on=false;const h=innerHeight,r=$('org').getBoundingClientRect(),k=(h*.82-r.top)/(r.height+h*.3);
ws.forEach((w,i)=>w.style.opacity=.16+.84*cl(k*(ws.length+4)-i,0,4)/4);
const s=$('ps').getBoundingClientRect();$('ln').setAttribute('height',5+400*cl((h*.66-s.top)/s.height))};
if(!calm){const ask=()=>{if(!on){on=true;requestAnimationFrame(run)}};addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);run()}
}
