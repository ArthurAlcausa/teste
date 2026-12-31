// A planta se desenha, sobe e vira casa. Quadros prontos, escolhidos pela rolagem.
{
const $=i=>document.getElementById(i),calm=document.documentElement.classList.contains('calm'),cl=x=>Math.min(1,Math.max(0,x)),st=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const sec=$('processo'),cv=$('maq'),cx=cv.getContext('2d',{alpha:false}),N=60,VIZ=6;let set={},tipo='',f=-1,t0=0,run=false,perto=false,foco=-9,ult='',carregou=false;
const passos=[...$('ps').children];
const abre=i=>{const S=set,e=S[i];if(!e?.b||e.m||e.vai)return;e.vai=createImageBitmap(e.b).then(m=>{e.vai=null;if(S!=set||!perto||Math.abs(i-foco)>VIZ&&i%10)return m.close();e.m=m;ult='';go()}).catch(()=>{e.vai=null})};
const pega=i=>{const S=set;if(S[i])return S[i].pr;const e=S[i]={};return e.pr=fetch(`img/maq/${tipo}${String(i).padStart(2,0)}.webp`).then(r=>r.ok?r.blob():Promise.reject()).then(b=>{e.b=b;if(S==set&&(Math.abs(i-foco)<=VIZ||i%10==0))abre(i)}).catch(()=>{delete S[i]})};
const carrega=async()=>{const T=tipo,o=[];for(const s of[10,5,2,1])for(let i=calm?N-1:0;i<N;i+=s)if(!o.includes(i))o.push(i);if(!calm)o.splice(1,0,N-1);let k=0;const w=async()=>{while(k<o.length&&T==tipo)await pega(o[k++])};for(let i=0;i<5;i++)w()};
const solta=()=>{for(const k in set)if(set[k].m){set[k].m.close();set[k].m=null}ult=''};
const janela=i=>{foco=i;for(const k in set)if(set[k].m&&k%10&&Math.abs(k-i)>VIZ){set[k].m.close();set[k].m=null}for(let d=0;d<=VIZ;d++)for(const n of[i+d,i-d])if(n>=0&&n<N)abre(n);for(let n=0;n<N;n+=10)abre(n)};
const med=()=>{const w=cv.clientWidth,h=cv.clientHeight,d=Math.min(2,devicePixelRatio||1);if(!w)return;cv.width=w*d;cv.height=h*d;ult='';const t=w/h<.9?'m':'d';if(t!=tipo){solta();set={};tipo=t;if(carregou)carrega()}};
const quad=(e,a)=>{const W=cv.width,H=cv.height,w=W/e.width,s=tipo=='m'?w:Math.max(w,H/e.height);if(a==1){cx.fillStyle='#f0e9df';cx.fillRect(0,0,W,H)}
// em pé, a planta cabe inteira na largura; o papel continua na cor da página
cx.globalAlpha=a;cx.drawImage(e,(W-e.width*s)/2,tipo=='m'?Math.min(H*.05,H*.62-e.height*s*.5):(H-e.height*s)/2,e.width*s,e.height*s);cx.globalAlpha=1};
const mostra=x=>{const a=Math.floor(x);if(a!=foco)janela(a);let k=-1;for(let d=0;d<N&&k<0;d++){if(set[a-d]?.m)k=a-d;else if(set[a+d]?.m)k=a+d}if(k<0)return;const m=k==a&&set[a+1]?.m?st(.25,.75,x-a):0,id=k+':'+m.toFixed(2);if(id==ult)return;ult=id;quad(set[k].m,1);if(m>.03)quad(set[a+1].m,m)};
const C=[0,.27,.5,.76,1.2];
const tick=t=>{run=false;const h=innerHeight,r=sec.getBoundingClientRect(),q=calm?1:cl((-r.top+h*.25)/(r.height-h*1.1)),dt=Math.min(60,t-t0||16);t0=t;f=f<0?q:f+(q-f)*(1-Math.exp(-dt/90));if(Math.abs(q-f)<.0004)f=q;
mostra(f==q?Math.round(f*(N-1)):f*(N-1));
if(!calm)passos.forEach((e,i)=>{const o=(i?st(C[i]-.01,C[i]+.05,f):st(.02,.08,f))*(1-st(C[i+1]-.06,C[i+1]-.005,f));e.style.opacity=o;e.style.visibility=o>.01?'visible':'hidden';e.style.transform=`translate3d(0,${(f<C[i]+.08?1-o:o-1)*26}px,0)`});
if(f!=q&&perto)go()};
function go(){if(!run){run=true;requestAnimationFrame(tick)}}
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){carregou=true;med();carrega();o.disconnect()}},{rootMargin:'300% 0px'}).observe(sec);
new IntersectionObserver(e=>{perto=e[0].isIntersecting;if(perto){foco=-9;go()}else solta()},{rootMargin:'60% 0px'}).observe(sec);
addEventListener('scroll',()=>perto&&go(),{passive:true});new ResizeObserver(()=>{med();if(perto)go()}).observe(cv);
}
