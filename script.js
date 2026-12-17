// ---- Owner-editable settings ----
const WA='917416707903';
const COL={pink:'#e8608f',red:'#d3202f',blue:'#2fb4e8',lilac:'#b58ae6',purple:'#7a32c9',white:'#fff8ee',yellow:'#f7c92b',orange:'#f08a24',light:'#f6a8c1'};
const PRODUCTS=[
 {id:'wedding',n:'Wedding Welcome Bouquet',p:99,occ:'wedding',t:'A warm welcome for your special guests. Colours can be customised.',note:'Bulk order discount available',cols:[]},
 {id:'birthday',n:'Birthday Gift Card',p:59,occ:'birthday',t:'A small card with a big message of love, finished with pearls.',note:'Custom colours available',cols:[]},
 {id:'newyear',n:'New Year Tulip Card',p:165,occ:'festive',t:'A handmade tulip card with your special message. Shipping extra.',note:'All tulip colours available',cols:['pink','yellow','light','lilac']},
 {id:'mini',n:'Mini Flower Bouquet (22 flowers)',p:250,occ:'festive wedding birthday',t:'A pipe cleaner bunch wrapped in pearl-edged tulle with a ribbon and tag.',note:'Choose your favourite colour',cols:['pink','red','blue','light','purple']},
 {id:'pot',n:'Christmas and New Year Flower Pot',p:249,occ:'festive',t:'A handmade decorative flower pot for home décor, return gifts and corporate gifting.',note:'10+ pots 10% off. 20+ pots 20% off.',cols:['lilac','pink','orange','yellow','blue','light']}
];
const SW=[['Rose pink','#e8608f'],['Red','#d3202f'],['Sky blue','#2fb4e8'],['Lilac','#b58ae6'],['Purple','#7a32c9'],['Ivory','#fff8ee'],['Yellow','#f7c92b']];
const RIB=[['Pink','#d4698a'],['Red','#c1121f'],['Blue','#2a7fc1'],['Lilac','#a77bd8'],['Gold','#c6a15b'],['White','#ffffff']];
// ---------------------------------
const $=s=>document.querySelector(s),cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const wa=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const rupee=n=>'\u20b9'+n.toLocaleString('en-IN');

// ---- 3D bouquet ----
const scenes=[];
function makeScene(cv,o){
 let R;try{R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true})}catch(e){cv.parentElement.classList.add('nogl');return null}
 R.setPixelRatio(Math.min(devicePixelRatio,2));
 const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(32,1,.1,50);C.position.set(0,.3,9.5);
 S.add(new THREE.HemisphereLight(0xfff4f6,0xd79ab0,1.05));
 const D=new THREE.DirectionalLight(0xffffff,.9);D.position.set(3,5,5);S.add(D);
 const G=new THREE.Group();G.position.y=.5;S.add(G);
 const M=(c,r=1,m=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});
 const pm=M(o.color||'#e8608f'),gr=M('#4f9d4a'),pe=M('#ffffff',.25,.15),rb=M(o.ribbon||'#d4698a',.4),
  tu=new THREE.MeshStandardMaterial({color:0xffffff,roughness:1,transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false});
 const Y=new THREE.Vector3(0,1,0),base=new THREE.Vector3(0,-1.6,0),P=[[0,1,0]];
 for(let i=0;i<6;i++){const a=i*Math.PI/3;P.push([Math.cos(a)*.85,.6,Math.sin(a)*.85])}
 for(let i=0;i<3;i++){const a=i*2.094+.5;P.push([Math.cos(a)*1.5,.0,Math.sin(a)*1.5])}
 const fl=P.map(p=>{
  const pos=new THREE.Vector3(...p),g=new THREE.Group();g.position.copy(pos);
  g.quaternion.setFromUnitVectors(Y,pos.clone().sub(base).normalize());
  [[6,.42,1,0],[6,.3,.8,.52]].forEach(([k,rd,s,off],L)=>{for(let j=0;j<k;j++){const a=j*Math.PI*2/k+off,m=new THREE.Mesh(new THREE.SphereGeometry(.3,14,10),pm);m.scale.set(1.25*s,.42,.95*s);m.position.set(Math.cos(a)*rd,L*.05,Math.sin(a)*rd);m.rotation.y=-a;g.add(m)}});
  const b=new THREE.Mesh(new THREE.SphereGeometry(.17,16,12),pe);b.position.y=.16;g.add(b);
  const d=pos.clone().sub(base),st=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,d.length(),6),gr);
  st.position.copy(base.clone().add(pos).multiplyScalar(.5));st.quaternion.setFromUnitVectors(Y,d.normalize());
  G.add(g,st);return{g,b,st,s:0}});
 const tl=new THREE.Mesh(new THREE.CylinderGeometry(1.95,.2,2,48,1,true),tu);tl.position.y=-.8;
 const rim=new THREE.Group();for(let i=0;i<44;i++){const a=i/44*Math.PI*2,s=new THREE.Mesh(new THREE.SphereGeometry(.06,8,6),pe);s.position.set(Math.cos(a)*1.95,.2,Math.sin(a)*1.95);rim.add(s)}
 const bow=new THREE.Group();[[-1,.5],[1,-.5]].forEach(([sx,rz])=>{const l=new THREE.Mesh(new THREE.SphereGeometry(.3,14,10),rb);l.scale.set(1.3,.6,.35);l.position.set(sx*.4,0,.25);l.rotation.z=rz*.8;bow.add(l);const t=new THREE.Mesh(new THREE.BoxGeometry(.1,.9,.03),rb);t.position.set(sx*.18,-.55,.25);t.rotation.z=sx*.18;bow.add(t)});
 const kn=new THREE.Mesh(new THREE.SphereGeometry(.13,12,10),rb);kn.position.z=.28;bow.add(kn);bow.position.y=-1.35;
 const hd=new THREE.Mesh(new THREE.CylinderGeometry(.13,.11,.9,10),gr);hd.position.y=-2.1;
 G.add(tl,rim,bow,hd);
 const E=t=>{t=cl(t);return 1+2.7*Math.pow(t-1,3)+1.7*Math.pow(t-1,2)};
 let p=o.p===undefined?1:o.p,cnt=10,drag=0,vel=0,ry=0,down=false,lx=0,tuS=0,rmS=0,bwS=0,vis=true;
 const api={set:v=>p=v,count:n=>cnt=n,color:c=>pm.color.set(c),ribbon:c=>rb.color.set(c),
  draw(dt){
   const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;
   if(cv.width!==Math.round(w*R.getPixelRatio())){R.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix()}
   fl.forEach((f,i)=>{const t=i<cnt?E((p-i*.025)/.08):0;f.s+=(t-f.s)*.14;const s=Math.max(f.s,.0001);f.g.scale.setScalar(s);f.g.visible=f.s>.01;f.st.visible=f.s>.05;f.b.scale.setScalar(.2+.8*cl((p-.28)/.12)*(o.p===undefined?1:1))});
   tuS+=(cl((p-.5)/.2)-tuS)*.12;rmS+=(cl((p-.52)/.2)-rmS)*.12;bwS+=(E((p-.75)/.15)-bwS)*.12;
   tu.opacity=tuS*.55;rim.scale.setScalar(Math.max(rmS,.001));rim.visible=rmS>.01;bow.scale.setScalar(Math.max(bwS,.001));
   if(!down){vel*=.95;drag+=vel}
   ry=(o.p===undefined?performance.now()*.0003:p*Math.PI*2)+drag;G.rotation.y=ry;G.position.y=.5+Math.sin(performance.now()*.0015)*.04;
   R.render(S,C)},
  get vis(){return vis},set vis(v){vis=v}};
 cv.addEventListener('pointerdown',e=>{down=true;lx=e.clientX;cv.setPointerCapture(e.pointerId)});
 cv.addEventListener('pointermove',e=>{if(!down)return;const d=(e.clientX-lx)*.01;lx=e.clientX;drag+=d;vel=d});
 ['pointerup','pointercancel'].forEach(n=>cv.addEventListener(n,()=>down=false));
 new IntersectionObserver(es=>api.vis=es[0].isIntersecting).observe(cv);
 scenes.push(api);return api}
(function loop(){requestAnimationFrame(loop);scenes.forEach(s=>s.vis&&s.draw())})();
const hero=makeScene($('#c1'),{});
const story=makeScene($('#c2'),{p:0});
const build=makeScene($('#c3'),{});

// ---- hero petals ----
$('#petals').innerHTML=reduce?'':Array.from({length:16},()=>`<i style="left:${Math.random()*100}%;--dx:${Math.random()*160-80}px;animation-duration:${9+Math.random()*9}s;animation-delay:-${Math.random()*14}s;background:${['#d4698a','#f2a0b8','#fff'][Math.random()*3|0]}"></i>`).join('');

// ---- pinned story ----
const sec=$('#story'),caps=[...document.querySelectorAll('.cap')];let sp=0;
function storyFrame(){const r=sec.getBoundingClientRect(),tot=r.height-innerHeight,t=cl(-r.top/tot);sp+=(t-sp)*.1;
 if(story)story.set(sp);
 caps.forEach(c=>{const a=+c.dataset.a,b=+c.dataset.b,o=cl(Math.min((sp-a)/.04,(b-sp)/.04)),first=a===0?1:o,v=a===0?cl((b-sp)/.04):o;c.style.opacity=v;c.style.transform=`translateY(${(1-v)*22}px)`;c.style.pointerEvents=v>.6?'auto':'none'});
 const n=Math.min(4,Math.floor(sp*4)+1);$('#pn').textContent='0'+n;$('#pb').style.width=sp*100+'%'}
if(!reduce)(function f(){storyFrame();requestAnimationFrame(f)})();else if(story)story.set(1);

// ---- collection ----
let occ='all';
const CH=[['all','All'],['wedding','Wedding'],['birthday','Birthday'],['festive','Festive']];
$('#chips').innerHTML=CH.map(([k,v])=>`<button data-k="${k}" class="${k==='all'?'on':''}">${v}</button>`).join('');
const sel={};
function grid(){$('#grid').innerHTML=PRODUCTS.filter(p=>occ==='all'||p.occ.includes(occ)).map(p=>{sel[p.id]=sel[p.id]||p.cols[0]||'';return`<article class="card"><div class="im"><img src="assets/${p.id}.jpg" alt="${p.n}" loading="lazy"></div><div class="bd"><h3>${p.n}</h3><p class="pr">${rupee(p.p)}</p><small>${p.t}<br>${p.note}</small>${p.cols.length?`<div class="dots" data-id="${p.id}">${p.cols.map(c=>`<button aria-label="${c}" style="background:${COL[c]}" data-c="${c}" class="${sel[p.id]===c?'on':''}"></button>`).join('')}</div>`:''}<button class="btn rose add" data-id="${p.id}">Add to my order</button></div></article>`}).join('')}
grid();
$('#chips').onclick=e=>{const b=e.target.closest('button');if(!b)return;occ=b.dataset.k;document.querySelectorAll('#chips button').forEach(x=>x.classList.toggle('on',x===b));grid()};
// card tilt
if(!reduce)$('#grid').addEventListener('pointermove',e=>{const c=e.target.closest('.card');if(!c)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(800px) rotateY(${x*8}deg) rotateX(${-y*8}deg) translateY(-4px)`});
$('#grid').addEventListener('pointerleave',()=>document.querySelectorAll('.card').forEach(c=>c.style.transform=''),true);

// ---- order drawer ----
const q=new Map(),key=(id,c)=>id+'|'+c;
const prod=id=>PRODUCTS.find(p=>p.id===id);
function price(p,n){let t=p.p*n;if(p.id==='pot')t*=n>=20?.8:n>=10?.9:1;return Math.round(t)}
function render(){
 const it=[...q.entries()].map(([k,n])=>{const [id,c]=k.split('|');return{k,id,c,n,p:prod(id)}});
 $('#count').textContent=it.reduce((a,b)=>a+b.n,0);$('#empty').hidden=it.length>0;
 $('#items').innerHTML=it.map(i=>`<li><img src="assets/${i.id}.jpg" alt=""><div><b>${i.p.n}</b>${i.c?`<br><small>Colour: ${i.c}</small>`:''}</div><div class="q"><button data-m="${i.k}" aria-label="Less">&minus;</button>${i.n}<button data-pl="${i.k}" aria-label="More">+</button></div></li>`).join('');
 const tot=it.reduce((a,i)=>a+price(i.p,i.n),0);
 $('#est').textContent=it.length?`Estimated total ${rupee(tot)}. Shipping and final price are confirmed on WhatsApp.`:'';
 const lines=it.map(i=>`- ${i.p.n}${i.c?' ('+i.c+')':''} x ${i.n}`).join('\n');
 const msg=`Hello Petal & Pearl Crafts, I'd like to order:\n${lines||'(please share your catalogue)'}\n${$('#nm').value?'Name: '+$('#nm').value+'\n':''}${$('#dt').value?'Needed by: '+$('#dt').value+'\n':''}${$('#nt').value?'Note: '+$('#nt').value:''}`;
 $('#send').href=wa(msg);$('#footWa').href=wa('Hello Petal & Pearl Crafts, I would like to know more about your products.')}
const open=()=>{$('#drawer').hidden=false;$('#scrim').hidden=false},close=()=>{$('#drawer').hidden=true;$('#scrim').hidden=true};
$('#openBasket').onclick=open;$('#closeBasket').onclick=close;$('#scrim').onclick=close;addEventListener('keydown',e=>e.key==='Escape'&&close());
document.addEventListener('click',e=>{
 const d=e.target.closest('.dots button');if(d){const id=d.parentElement.dataset.id;sel[id]=d.dataset.c;d.parentElement.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===d))}
 const a=e.target.closest('.add');if(a){const k=key(a.dataset.id,sel[a.dataset.id]||'');q.set(k,(q.get(k)||0)+1);render();open()}
 const m=e.target.closest('[data-m]');if(m){const n=q.get(m.dataset.m)-1;n<1?q.delete(m.dataset.m):q.set(m.dataset.m,n);render()}
 const pl=e.target.closest('[data-pl]');if(pl){q.set(pl.dataset.pl,q.get(pl.dataset.pl)+1);render()}});
['nm','dt','nt'].forEach(i=>$('#'+i).addEventListener('input',render));render();

// ---- design your bouquet ----
let fc=SW[0],rc=RIB[0];
const sw=(id,arr,cur,fn)=>{$(id).innerHTML=arr.map(([n,c],i)=>`<button aria-label="${n}" title="${n}" style="background:${c}" data-i="${i}" class="${i===0?'on':''}"></button>`).join('');$(id).onclick=e=>{const b=e.target.closest('button');if(!b)return;$(id).querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));fn(arr[b.dataset.i]);upd()}};
function upd(){const n=+$('#nF').value;$('#nOut').textContent=n;if(build){build.color(fc[1]);build.ribbon(rc[1]);build.count(n)}
 $('#sendDesign').href=wa(`Hello Petal & Pearl Crafts, I'd like a custom bouquet: ${fc[0]} flowers, ${rc[0]} ribbon, ${n} flowers. Please share the price and delivery time.`)}
sw('#swF',SW,fc,v=>fc=v);sw('#swR',RIB,rc,v=>rc=v);$('#nF').oninput=upd;upd();
