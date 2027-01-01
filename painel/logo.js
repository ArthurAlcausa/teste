// Abertura: o logo se desenha no aço, ganha relevo e gira com a rolagem.
// Os quadros já vêm prontos; aqui só se escolhe qual mostrar. As lacunas carregam aos poucos, do espaçado ao fino.
{
const $=i=>document.getElementById(i),R=document.documentElement,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=x=>Math.min(1,Math.max(0,x)),st=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
R.classList.toggle('calm',calm);
const casa=$('casa'),esc=$('escala'),cv=$('fita'),cx=cv.getContext('2d',{alpha:false}),jx=$('jc').getContext('2d');
const N=72,R0=10,M=28,joia=[];let set={},w,h,tipo,p=-1,q=-1,run=false,calmo=false,ini=-1,uj=-1,ud='';
// set[i]={b:arquivo, m:imagem decodificada}. Só ficam decodificados os vizinhos do quadro atual e um a cada oito.
const fixo=i=>i<1||i==R0||i%8==0;let foco=0;
const abre=i=>{const S=set,e=S[i];if(!e?.b||e.m||e.vai)return e?.vai;return e.vai=createImageBitmap(e.b).then(m=>{e.vai=null;if(S!=set||!fixo(i)&&Math.abs(i-foco)>9)return m.close();if(longe&&i)return m.close();e.m=m;ud='';if(calm||Math.abs(i-foco)<2)go()}).catch(()=>{e.vai=null})};
const pega=i=>{const S=set;if(S[i])return S[i].pr;const e=S[i]={};return e.pr=fetch(`img/logo/${tipo}${i<0?'x':String(i).padStart(2,0)}.webp`).then(r=>r.ok?r.blob():Promise.reject()).then(b=>{e.b=b;if(S==set&&(fixo(i)||Math.abs(i-foco)<=6))return abre(i)}).catch(()=>{})};
const janela=(i,d)=>{foco=i;for(const k in set)if(!fixo(+k)&&set[k].m&&Math.abs(k-i)>9){set[k].m.close();set[k].m=null}for(let k=0;k<=7;k++)for(const n of k?[i+k*d,i-k*d]:[i])if(n>=0&&n<N&&(k<4||n==i+k*d))abre(n)};
const ordem=()=>{const o=[];for(const s of[8,4,2,1])for(let i=0;i<N;i+=s)if(!o.includes(i))o.push(i);return o};
const carrega=async()=>{const T=tipo;await Promise.all([pega(-1),pega(0),pega(R0)]);ud='';go();if(calm)return;for(let i=1;i<R0;i++)pega(i);const o=ordem();let k=0;const f=async()=>{while(k<o.length&&T==tipo)await pega(o[k++])};for(let i=0;i<6;i++)f()};
const med=()=>{w=cv.clientWidth;h=cv.clientHeight;const d=Math.min(2,devicePixelRatio||1);cv.width=w*d;cv.height=h*d;ud='';const t=w/h<.8?'m':'d';if(t!=tipo){tipo=t;set={};carrega()}};
const quad=(e,a=1,c=cx)=>{const W=cv.width,H=cv.height,s=Math.max(W/e.width,H/e.height),x=e.width*s,y=e.height*s;c.globalAlpha=a;c.drawImage(e,(W-x)/2,(H-y)/2,x,y);c.globalAlpha=1};
const perto=i=>{for(let d=0;d<N;d++){if(set[i-d]?.m&&i-d>=0)return i-d;if(set[i+d]?.m&&i+d<N)return i+d}return-2};
const mostra=f=>{if(calmo)f=Math.round(f);const a=Math.floor(f);if(a!=foco)janela(a,a<foco?-1:1);const t=st(.3,.7,f-a),k=set[a]?.m?a:perto(a),m=t>.04&&k==a&&set[a+1]?.m,id=k+(m?':'+t.toFixed(2):'');if(k<0||id==ud)return;ud=id;quad(set[k].m);if(m)quad(set[a+1].m,t)};
// desenho do traço: a chapa vazia, e por cima o primeiro quadro recortado pelo caminho do logo
const G={d:{w:1440,h:900,u:114.71,x:720,y:380.2},m:{w:780,h:1560,u:176.04,x:390,y:620.5}},off=document.createElement('canvas'),ox=off.getContext('2d');
const traco=(t)=>{const e=set[0]?.m,b=set[-1]?.m;if(!e||!b)return;const W=off.width=cv.width,H=off.height=cv.height,g=G[tipo],s=Math.max(W/g.w,H/g.h),u=g.u*s,X=(W-g.w*s)/2+g.x*s,Y=(H-g.h*s)/2+g.y*s;
quad(b);ox.lineWidth=u*.172;ox.lineCap='butt';ox.strokeStyle='#000';const pt=[];
const lin=(f,len,k)=>{if(k<=0)return;ox.beginPath();const n=Math.ceil(60*k);for(let i=0;i<=n;i++){const a=f(i/n*k);i?ox.lineTo(X+a[0]*u,Y-a[1]*u):ox.moveTo(X+a[0]*u,Y-a[1]*u)}ox.stroke();if(k<1){const a=f(k);pt.push([X+a[0]*u,Y-a[1]*u,len?1:st(0,.12,k)])}};
const Q=Math.PI/2,L1=1.14,L=L1+2*Q,A=t*L,B=cl((t-.32)/.68);
lin(k=>[0,2.075-1.14*k],0,cl(A/L1));lin(k=>[-1+Math.cos(-Q*k),.935+Math.sin(-Q*k)],1,cl((A-L1)/Q));lin(k=>[-1+Math.cos(Q-Q*k),-1.065+Math.sin(Q-Q*k)],1,cl((A-L1-Q)/Q));lin(k=>[1+Math.cos(Q+2*Q*k),-1.065+Math.sin(Q+2*Q*k)],0,B);
ox.globalCompositeOperation='source-in';quad(e,1,ox);ox.globalCompositeOperation='source-over';cx.drawImage(off,0,0);
cx.globalCompositeOperation='lighter';for(const[x,y,o]of pt){cx.globalAlpha=o*(1-st(.9,1,t));const r=u*.75,z=cx.createRadialGradient(x,y,0,x,y,r);z.addColorStop(0,'rgba(255,226,180,.95)');z.addColorStop(.12,'rgba(255,170,90,.55)');z.addColorStop(1,'rgba(255,110,30,0)');cx.fillStyle=z;cx.fillRect(x-r,y-r,2*r,2*r)}cx.globalCompositeOperation='source-over';cx.globalAlpha=1;ud=''};
const show=(e,o,y=0)=>{e.style.opacity=o;e.style.visibility=o>.002?'visible':'hidden';e.style.transform=`translateY(${y}px)`};
const D=2100,S=1500;let t0=0,longe=false;const tam=()=>casa.offsetHeight-h*(calm?1:2);
const pinta=()=>{const t=ini<0?0:performance.now()-ini,sobe=st(D-150,D+S,t);
if(p<.004&&t<D){if(ini>=0){const k=t/D;traco(k*k*(3-2*k))}}else{const f=R0*Math.max(sobe,st(0,.04,p))+(N-1-R0)*cl((p-.05)/.83);mostra(f)}
const a=(p>.02?1:st(D+100,D+1100,t))*(1-st(.05,.12,p));show($('marca'),a,(1-a)*18*(p>.02?-1:1));
const b=st(.36,.43,p)*(1-st(.58,.65,p));show($('f1'),b,p<.5?(1-b)*34:-(1-b)*34);const c=st(.88,.95,p);show($('f2'),c,(1-c)*30);return t<D+S+200};
const jo=i=>{for(let d=0;d<M;d++)for(const k of[i-d,i+d])if(joia[k]?.ok){if(k!=uj){uj=k;jx.clearRect(0,0,672,960);jx.drawImage(joia[k],0,0)}return}};
const cj=()=>{for(const i of calm?[12]:[...Array(M).keys()].sort((a,b)=>(a%4>0)-(b%4>0))){const e=joia[i]=new Image();e.src=`img/joia/${String(i).padStart(2,0)}.webp`;e.decode().then(()=>{e.ok=true;jo(calm?12:Math.round(cl(q)*(M-1)))}).catch(()=>{})}};
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){cj();o.disconnect()}},{rootMargin:'200% 0px'}).observe(esc);
const tick=t=>{const pp=1-Math.exp(-Math.min(60,t-t0||16)/85);t0=t;if(calm){run=false;if(set[R0]?.m)mostra(R0);return}
const a=cl(scrollY/tam()),b=cl((scrollY-esc.offsetTop+h*.5)/(esc.offsetHeight-h*.5));const A=p<0?a:p+(a-p)*pp,B=q<0?b:q+(b-q)*pp,fim=Math.abs(a-A)<.0003&&Math.abs(b-B)<.0005;
p=fim?a:A;calmo=Math.abs(a-p)<.0012&&performance.now()-ini>3700;const fora=scrollY>casa.offsetHeight+h*.5;if(fora!=longe){longe=fora;if(fora)for(const k in set)if(+k&&set[k].m){set[k].m.close();set[k].m=null}if(!fora){for(const k in set)if(fixo(+k))abre(+k);janela(foco,-1);ud=''}}
const c=cl((scrollY-tam())/h);cv.style.transform=c?`scale(${1+c*.07})`:'';const viva=!fora?pinta():false;if(B!=q||fim){q=fim?b:B;jo(Math.round(q*(M-1)));$('azul').style.clipPath=`circle(${st(.12,.46,q)*135}% at ${w<=760||w<=h?50:66}% 42%)`;const j=st(.46,.6,q);show($('joia'),j,(1-j)*36)}
if(fim&&!viva)run=false;else requestAnimationFrame(tick)};
function go(){if(!run){run=true;requestAnimationFrame(tick)}}
med();Promise.all([pega(-1),pega(0),document.fonts?.ready]).then(()=>{ini=performance.now()-(scrollY>40?1e5:0);go()});
addEventListener('scroll',go,{passive:true});new ResizeObserver(()=>{med();go()}).observe(cv);
}
