// Shared scroll cinematography. The specimen geometry and materials remain species-specific.
export function mountSpecimen({renderer,canvas,camera,model,composer,center,azimuth,fullDistance,portraitDistance,scrollDistance=2300,motionScale=1,softBloom=false}) {
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const clamp=x=>Math.min(1,Math.max(0,x));
  const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
  const mix=(a,b,t)=>a+(b-a)*t;
  // Sample the real growing wood, not the mature bounding-box centre.
  // Detail anchors are selected once at the start; no geometry inspection per frame.
  function detailAt(age,level,lateral){
    model.setGrowth(age);
    const pos=model.object.children.find(o=>o.isMesh)?.geometry.getAttribute('position');
    if(!pos)return [0,center*level,0];
    const points=[],stride=Math.max(1,Math.floor(pos.count/12000));
    let top=0;
    for(let i=0;i<pos.count;i+=stride){
      const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
      if(!Number.isFinite(x+y+z)||y<.01)continue;
      top=Math.max(top,y);points.push([x,y,z]);
    }
    const y=top*level,band=points.filter(p=>Math.abs(p[1]-y)<Math.max(.15,top*.095));
    if(!band.length)return [0,y,0];
    // Pick a real surface point on a side branch for oblique detail shots.
    band.sort((a,b)=>a[0]-b[0]);
    const q=band[Math.floor((band.length-1)*lateral)];
    return [q[0],q[1],q[2]];
  }
  const trunk=detailAt(.31,.43,.58);
  const branch=detailAt(.66,.72,.72);
  const crown=detailAt(.96,.83,.80);
  model.setGrowth(0);
  // Progress, physical growth, actual specimen point, relative distance, azimuth, elevation.
  // Each fact has a slow lateral arc followed by a longer flight to the next feature.
  const shots=[
    [0,0,[0,0,0],.115,-.43,.04],
    [.035,0,[0,0,0],.12,-.43,.05],
    [.11,.082,[0,0,0],.185,-.59,.22],
    [.165,.31,trunk,.22,-.57,.14],
    [.30,.39,trunk,.19,-.23,.20],
    [.415,.66,branch,.25,.19,.04],
    [.56,.73,branch,.23,.47,.12],
    [.685,.96,crown,.28,.46,.12],
    [.81,1,crown,.30,.15,.22],
    [1,1,[0,center,0],1,0,.025]
  ];
  // Shape-preserving cubic track, with one continuous tangent at every shot.
  // Unlike independently eased intervals, it doesn't brake and accelerate at every key.
  // Zoom is interpolated logarithmically so apparent magnification varies gently.
  const keys=shots.map(([p,g,focus,d,az,el])=>[p,g,...focus,Math.log(d),az,el]);
  const tangents=keys.map((key,i)=>key.map((v,k)=>{
    if(k===0||i===0||i===keys.length-1)return 0;
    const left=keys[i-1],right=keys[i+1],h0=key[0]-left[0],h1=right[0]-key[0];
    const d0=(v-left[k])/h0,d1=(right[k]-v)/h1;
    if(d0*d1<=0)return 0;
    const w0=2*h1+h0,w1=h1+2*h0;
    return (w0+w1)/(w0/d0+w1/d1);
  }));
  function sampleTrack(p){
    let i=1;while(i<keys.length-1&&p>keys[i][0])i++;
    const a=keys[i-1],b=keys[i],h=b[0]-a[0],t=clamp((p-a[0])/h),t2=t*t,t3=t2*t;
    const h00=2*t3-3*t2+1,h10=t3-2*t2+t,h01=-2*t3+3*t2,h11=t3-t2;
    return a.map((v,k)=>h00*v+h10*h*tangents[i-1][k]+h01*b[k]+h11*h*tangents[i][k]);
  }
  let goal=0,growth=0,orbit=0,desiredOrbit=0,drag=null,last=0,applied=-1,quality=1,avg=16,slow=0,fast=0,lastReport=-1,lastReportAt=0;
  let width=1,height=1,mobile=false;
  const coarse=matchMedia('(pointer:coarse)');
  // Touch travel: roughly three viewport heights instead of the desktop's six.
  const scrollSpan=()=>mobile?height*2.65/motionScale:Math.max(scrollDistance,height*6.45)/motionScale;
  function setResolution(){
    const base=mobile
      ? Math.min(devicePixelRatio||1,2.2,Math.sqrt(1670000/(width*height)))
      : Math.min(devicePixelRatio||1,1.15,Math.sqrt(1350000/(width*height)));
    // Keep fine branch edges at Retina-scale resolution, and save GPU work on the soft halo.
    const ratio=mobile?Math.max(Math.min(base,1.45),base*quality):base*quality;
    renderer.setPixelRatio(ratio);renderer.setSize(width,height,false);
    composer.setPixelRatio(ratio);composer.setSize(width,height);
    if(mobile){
      const bloom=composer.passes.find(pass=>pass.renderTargetsHorizontal&&pass.renderTargetBright);
      if(bloom)bloom.setSize(Math.round(width*ratio*(softBloom?.78:.62)),Math.round(height*ratio*(softBloom?.78:.62)));
    }
  }
  function resize(){
    width=innerWidth;height=innerHeight;mobile=width<=650||(coarse.matches&&width<=1024);
    camera.aspect=width/height;camera.updateProjectionMatrix();setResolution();
  }
  // No multisample targets: preserve the sculptural bloom, reduce GPU bandwidth.
  composer.renderTarget1.samples=0;composer.renderTarget2.samples=0;
  resize();addEventListener('resize',resize);
  function setGoal(v){goal=clamp(v)}
  canvas.style.touchAction='none';canvas.style.width='100vw';canvas.style.height='100vh';
  canvas.setAttribute('aria-label','Interactive tree. Scroll to grow; rotate horizontally after growth.');
  canvas.addEventListener('wheel',e=>{if(e.ctrlKey)return;e.preventDefault();setGoal(goal+e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?height:1)/scrollSpan())},{passive:false});
  canvas.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button!==0)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,mode:null,lastMove:e.timeStamp,velocity:0};canvas.setPointerCapture(e.pointerId)});
  canvas.addEventListener('pointermove',e=>{
    if(!drag||e.pointerId!==drag.id)return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(!drag.mode&&Math.abs(dx)+Math.abs(dy)>4)drag.mode=e.pointerType==='touch'&&Math.abs(dy)>Math.abs(dx)?'grow':'orbit';
    if(drag.mode==='grow'){
      const dt=Math.max(8,e.timeStamp-drag.lastMove);
      drag.velocity=mix(drag.velocity,-dy/scrollSpan()/dt,.55);
      setGoal(goal-dy/scrollSpan())
    }
    else if(drag.mode==='orbit'&&growth>.995&&goal===1){desiredOrbit-=dx*5/width}
    drag.x=e.clientX;drag.y=e.clientY;drag.lastMove=e.timeStamp;
  });
  canvas.addEventListener('pointerup',e=>{
    if(drag?.id===e.pointerId&&drag.mode==='grow'&&e.timeStamp-drag.lastMove<100&&!reduced.matches){
      // A restrained flick, not an abrupt jump: the camera still settles into its normal track.
      setGoal(goal+Math.max(-.15,Math.min(.15,drag.velocity*150)));
    }
    drag=null;
  });
  canvas.addEventListener('pointercancel',()=>drag=null);
  canvas.addEventListener('lostpointercapture',()=>drag=null);
  canvas.addEventListener('contextmenu',e=>e.preventDefault());
  addEventListener('keydown',e=>{
    if(e.key==='Home')setGoal(0);
    if(e.key==='End')setGoal(1);
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();setGoal(goal+(e.key==='ArrowDown'?1:-1)*40/scrollSpan())}
    if(growth>.995&&goal===1&&(e.key==='ArrowLeft'||e.key==='ArrowRight'))desiredOrbit+=(e.key==='ArrowLeft'?.15:-.15);
    if(e.key==='Escape')parent.postMessage({type:'lumen-back'},location.origin);
  });
  addEventListener('message',e=>{
    if(e.source!==parent||e.origin!==location.origin)return;
    if(e.data?.type==='lumen-set-growth')setGoal(Number(e.data.growth)||0);
    if(e.data?.type==='lumen-scroll-delta'&&Number.isFinite(e.data.delta))setGoal(goal+e.data.delta/scrollSpan());
  });
  function moveCamera(p){
    const [,physical,x,y,z,logDistance,shotAz,el]=sampleTrack(p);
    const end=smooth((p-.81)/.19),mobile=camera.aspect<.93;
    const base=Math.max(fullDistance,portraitDistance/camera.aspect);
    const dist=base*Math.exp(logDistance);
    const az=azimuth+shotAz+orbit*end;
    camera.position.set(x+dist*Math.sin(az)*Math.cos(el),y+dist*Math.sin(el),z+dist*Math.cos(az)*Math.cos(el));
    camera.lookAt(x,y,z);
    camera.projectionMatrix.elements[8]=mobile?0:-.43*smooth(p/.14)*(1-end);
    camera.projectionMatrix.elements[9]=mobile?-.27*smooth(p/.14)*(1-end):0;
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    return clamp(physical);
  }
  function frame(now){
    requestAnimationFrame(frame);
    if(document.hidden){last=0;return}
    const elapsed=last?now-last:16,dt=Math.min(mobile?.075:.045,elapsed/1000);last=now;
    const moving=Math.abs(goal-growth)>.00013;
    const step=(goal-growth)*(1-Math.exp(-(mobile?4.7:3.0)*motionScale*dt));
    const cap=(mobile?.64:.34)*motionScale*dt;
    growth=reduced.matches||!moving?goal:growth+Math.max(-cap,Math.min(cap,step));
    if(growth<.83){orbit=0;desiredOrbit=0}
    orbit=reduced.matches?desiredOrbit:mix(orbit,desiredOrbit,1-Math.exp(-10*dt));
    const physical=moveCamera(growth);
    // Avoid repeatedly rebuilding CPU cage and normals for imperceptible changes.
    if(applied<0||Math.abs(physical-applied)>.00075||(growth===goal&&applied!==physical)){
      model.setGrowth(physical);applied=physical;
    }
    model.setTime(reduced.matches?0:now/1000);
    composer.render();
    if(now-lastReportAt>35&&(Math.abs(growth-lastReport)>.0005||growth!==lastReport&&growth===goal)){
      lastReport=growth;lastReportAt=now;parent.postMessage({type:'lumen-growth',growth},location.origin);
    }
    // Adaptive GPU pixel budget. Hysteresis prevents resize oscillation.
    avg=avg*.94+Math.min(elapsed,75)*.06;
    if(avg>23){slow++;fast=0}else if(avg<17.5){fast++;slow=0}else{slow=0;fast=0}
    const floor=mobile?.70:.64;
    if(slow>(mobile?38:18)&&quality>floor){quality=Math.max(floor,quality-.10);slow=0;setResolution()}
    if(fast>(mobile?120:210)&&quality<1&&!moving){quality=Math.min(1,quality+.08);fast=0;setResolution()}
    canvas.style.cursor=growth>.995&&goal===1?(drag?'grabbing':'grab'):'default';
  }
  requestAnimationFrame(frame);
}
