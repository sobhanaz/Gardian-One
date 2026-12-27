/* مدل سه‌بعدی ساختمان نمونه، داخل #building-3d در پروپوزال.
   ابعاد و جای تجهیزات فرضی است؛ فقط تعداد طبقه و تجهیزات از pricing.js می‌آید (check-prices.js برابری را چک می‌کند). */
const FLOORS=11, W=28, D=18, H=3.4;
const DEVICES={ // کلید: [نام، رنگ، نام قلم در pricing.js]
  face:['دوربین تشخیص چهره','#4dd7e6','دوربین تشخیص چهره'],
  cam:['دوربین نظارتی','#E8A317','دوربین نظارتی عمومی'],
  term:['ترمینال چهره و اثر انگشت','#3ddc84','ترمینال اسکنر'],
  gate:['گیت تردد','#ff6b6b','گیت تردد'],
  ble:['گیت‌وی مکان‌یابی','#c9a7ff','گیت‌وی/بیکن'],
};
// هر دستگاه: [نوع، طبقه (از ۰)، x، y از کف، z]
function layout(){
  const d=[];
  for(const x of [-4.5,-1.5,1.5,4.5]) d.push(['gate',0,x,.5,6],['face',0,x,2.7,7.2]);
  d.push(['face',0,0,2.7,3.4],['term',0,-7,1.3,6],['term',0,7,1.3,6]);
  for(const x of [-12,0,12]) d.push(['cam',0,x,2.9,-7.8],['cam',0,x||9,2.9,x?7.8:0]);
  for(const x of [-12,0,12]) for(const z of [-15,-20,-25]) d.push(['cam',0,x,4,z]); // پارکینگ
  for(let f=1;f<FLOORS;f++){
    for(const x of [-4.2,0,4.2]) d.push(['face',f,x,2.7,3.6]);
    for(const x of [-12.5,12.5]) for(const z of [-3.6,0,3.6]) d.push(['cam',f,x,2.9,z]);
    d.push(['term',f,-2.2,1.3,3]); if(f<=6) d.push(['term',f,2.2,1.3,3]);
  }
  for(let f=0;f<FLOORS;f++){
    d.push(['ble',f,-8,3,-4],['ble',f,8,3,-4]); if(f<8) d.push(['ble',f,0,3,6.5]);
  }
  return d;
}

async function mountBuilding(root){
  const T=await import('https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js');
  const fa=n=>n.toLocaleString('fa-IR'), all=layout();
  const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true}); // بدون WebGL خطا می‌دهد و عکس ثابت می‌ماند
  const scene=new T.Scene(); scene.background=new T.Color('#0b1f38'); scene.fog=new T.Fog('#0b1f38',90,190);
  const cam=new T.PerspectiveCamera(32,16/10,1,400), world=new T.Group(); scene.add(world);
  scene.add(new T.HemisphereLight('#cfe9ff','#10243d',1.7));
  const sun=new T.DirectionalLight('#fff',2.2); sun.position.set(30,60,40); scene.add(sun);

  const M=(color,o={})=>new T.MeshStandardMaterial({color,roughness:.7,...o});
  const mat={slab:M('#7f9fbf'),core:M('#2b5a8c'),wall:M('#56779a'),glass:M('#5cc7dc',{transparent:true,opacity:.12,roughness:.15,depthWrite:false}),
    post:M('#1d4470'),ground:M('#12304f'),road:M('#0d2440'),line:M('#5f7f9f'),car:M('#3d6592'),tree:M('#1f7a55')};
  const box=(p,m,w,h,d,x,y,z)=>{const b=new T.Mesh(new T.BoxGeometry(w,h,d),m);b.position.set(x,y,z);p.add(b);return b;};
  box(world,mat.ground,64,.4,66,0,-.4,-5); box(world,mat.road,64,.1,7,0,-.15,20); box(world,mat.road,34,.1,17,0,-.15,-20);
  for(let i=0;i<9;i++){const x=-14+i*3.5; box(world,mat.line,.12,.04,5,x,-.06,-25); if(i%3!==1&&i<8) box(world,mat.car,1.8,1.2,4,x+1.75,.5,-25);}
  for(const [x,z] of [[-22,12],[-22,2],[-22,-8],[22,12],[22,2],[22,-8]]){box(world,mat.post,.4,2,.4,x,.8,z);const t=new T.Mesh(new T.IcosahedronGeometry(2.1,1),mat.tree);t.position.set(x,3.4,z);world.add(t);}

  const floors=[];
  for(let f=0;f<FLOORS;f++){
    const g=new T.Group(); g.position.y=f*H; world.add(g);
    box(g,mat.slab,W+1,.35,D+1,0,0,0); box(g,mat.core,8,H-.35,5,0,H/2,0);
    if(f) for(const z of [-1,1]) for(let i=0;i<6;i++) box(g,mat.wall,.15,H-1,3.8,-12.5+i*5,H/2-.3,z*6.8);
    else box(g,mat.wall,5,1.1,1.2,-9,.75,3);
    for(const x of [-W/2,-W/6,W/6,W/2]) for(const z of [-D/2,D/2]) box(g,mat.post,.35,H,.35,x,H/2,z);
    const skin=new T.Group(); g.add(skin);
    for(const z of [-D/2,D/2]) box(skin,mat.glass,W,H-.4,.08,0,H/2,z);
    for(const x of [-W/2,W/2]) box(skin,mat.glass,.08,H-.4,D,x,H/2,0);
    const c=document.createElement('canvas'); c.width=c.height=96; const k=c.getContext('2d');
    k.font='800 60px Vazirmatn,Tahoma'; k.fillStyle='#cdeef4'; k.textAlign='center'; k.textBaseline='middle'; k.fillText(fa(f+1),48,50);
    const s=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),depthTest:false})); s.scale.set(2.6,2.6,1); s.position.set(W/2+2.6,H/2,D/2); g.add(s);
    floors.push({g,skin});
  }
  const roof=new T.Group(); roof.position.y=FLOORS*H; world.add(roof);
  box(roof,mat.slab,W+1,.35,D+1,0,0,0); box(roof,mat.core,8,2.4,5,0,1.3,0); box(roof,mat.post,5,1.4,3,-9,.9,-3); box(roof,mat.post,5,1.4,3,9,.9,-3);
  const canopy=box(world,mat.core,14,.3,3.4,0,3,D/2+1.9);

  const geo={face:new T.SphereGeometry(.42,16,12),cam:new T.ConeGeometry(.42,.8,12),term:new T.BoxGeometry(.5,1.1,.5),gate:new T.BoxGeometry(.6,1.1,2.4),ble:new T.OctahedronGeometry(.5)};
  const marks=all.map(([t,f,x,y,z])=>{
    const m=new T.Mesh(geo[t],mat[t]||(mat[t]=M(DEVICES[t][1],{emissive:DEVICES[t][1],emissiveIntensity:.75}))); m.position.set(x,f*H+y,z); m.renderOrder=2; world.add(m); return {m,t,f};});

  // کنترل‌ها
  root.querySelector('.b3-stage').append(renderer.domElement); root.classList.add('ready');
  const canvas=renderer.domElement, sel=root.querySelector('select'), info=root.querySelector('.b3-info'), keys=root.querySelector('.b3-keys');
  canvas.tabIndex=0; canvas.setAttribute('role','img'); canvas.setAttribute('aria-label','مدل سه‌بعدی ساختمان ۱۱ طبقه؛ با کلیدهای جهت بچرخانید');
  sel.innerHTML='<option value="-1">همهٔ طبقات</option>'+floors.map((_,f)=>`<option value="${f}">طبقهٔ ${fa(f+1)}${f?'':' (لابی و پارکینگ)'}</option>`).join('');
  keys.innerHTML=Object.entries(DEVICES).map(([t,[n,c]])=>`<label><input type="checkbox" checked value="${t}"><i style="background:${c}"></i>${n} <b></b></label>`).join('');

  let yaw=-.6, tilt=.32, y=FLOORS*H/2, dist=104, spin=!matchMedia('(prefers-reduced-motion: reduce)').matches, visible=true;
  function update(){
    const f=+sel.value;
    floors.forEach((o,i)=>{o.g.visible=f<0||i<=f;o.skin.visible=i!==f;}); roof.visible=canopy.visible=f<0;
    for(const t in DEVICES) mat[t].depthTest=f>=0; // در نمای کل، تجهیزات از پشت دیوارها هم دیده شوند
    const on=[...keys.querySelectorAll('input')].filter(i=>i.checked).map(i=>i.value);
    marks.forEach(o=>o.m.visible=on.includes(o.t)&&(f<0||o.f===f));
    keys.querySelectorAll('label').forEach(l=>l.querySelector('b').textContent=fa(marks.filter(o=>o.t===l.firstChild.value&&(f<0||o.f===f)).length));
    info.textContent=f<0?'کل ساختمان':`طبقهٔ ${fa(f+1)}`;
    draw();
  }
  function draw(){
    const f=+sel.value, Y=f<0?FLOORS*H/2:f*H+1.5, R=f<0?104:f?62:92, S=f<0?.32:.75;
    if(!drag) {y+=(Y-y)*.12; dist+=(R-dist)*.12; if(!held) tilt+=(S-tilt)*.12;}
    cam.position.set(Math.sin(yaw)*Math.cos(tilt)*dist,y+Math.sin(tilt)*dist,Math.cos(yaw)*Math.cos(tilt)*dist); cam.lookAt(0,y,0);
    renderer.render(scene,cam);
  }
  let drag=null, held=false;
  canvas.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY];spin=false;held=true;canvas.setPointerCapture(e.pointerId);});
  canvas.addEventListener('pointermove',e=>{if(!drag)return;yaw-=(e.clientX-drag[0])*.008;tilt=Math.min(1.35,Math.max(.05,tilt+(e.clientY-drag[1])*.006));drag=[e.clientX,e.clientY];});
  for(const n of ['pointerup','pointercancel']) canvas.addEventListener(n,()=>drag=null);
  canvas.addEventListener('keydown',e=>{const k={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,.08],ArrowDown:[0,-.08]}[e.key];if(!k)return;e.preventDefault();spin=false;held=true;yaw+=k[0];tilt=Math.min(1.35,Math.max(.05,tilt+k[1]));});
  sel.addEventListener('change',()=>{held=false;update();}); keys.addEventListener('change',update);
  const size=()=>{const w=root.querySelector('.b3-stage').clientWidth,h=Math.max(320,Math.min(560,w*.72));renderer.setPixelRatio(Math.min(2,devicePixelRatio));renderer.setSize(w,h);cam.aspect=w/h;cam.fov=w<520?40:32;cam.updateProjectionMatrix();};
  new ResizeObserver(size).observe(root.querySelector('.b3-stage')); size();
  new IntersectionObserver(e=>visible=e.at(-1).isIntersecting).observe(root);
  renderer.setAnimationLoop(()=>{if(!visible)return;if(spin)yaw+=.0014;draw();});
  update();
}

if(typeof document!=='undefined'){
  const root=document.getElementById('building-3d');
  // three.js فقط وقتی بارگذاری می‌شود که خواننده به این بخش نزدیک شود
  new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){o.disconnect();mountBuilding(root).catch(err=>console.warn('3D:',err));}},{rootMargin:'600px'}).observe(root);
}
if(typeof module!=='undefined') module.exports={layout,DEVICES,FLOORS};
