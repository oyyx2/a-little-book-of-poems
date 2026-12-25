const cv=el('snow'),fg=cv.getContext('2d'),bg=el('vista').getContext('2d'),rnd=Math.random,tau=Math.PI*2
let W,H,D,fall=[],bank=[],drift=[],mask,targets=[],timer,px=0,py=0,dx=0,dy=0,prev=0
function resize(){
 W=innerWidth;H=innerHeight;D=Math.min(devicePixelRatio,2)
 for(let ctx of [fg,bg]){ctx.canvas.width=W*D;ctx.canvas.height=H*D;ctx.setTransform(D,0,0,D,0,0)}
 backdrop();fit();refreshSnow();fall=Array.from({length:reduce?0:Math.min(330,115+W*.123)},()=>flake(rnd()*H))
}
function backdrop(){
 let seed=9082,r=()=>((seed=seed*16807%2147483647)/2147483647)
 for(let j=0;j<W*H/2800;j++){let x=r()*W,y=r()*H,k=r();bg.fillStyle='rgba(255,226,168,'+(.14+.65*r())+')';bg.beginPath();bg.arc(x,y,.3+k*k,0,tau);bg.fill()
 if(k>.947){bg.fillRect(x-.36,y-4,.72,8);bg.fillRect(x-3,y-.36,6,.72)}}
 for(let j=0;j<4;j++){
 let x0=0;bg.beginPath();bg.moveTo(0,H)
 for(let x=0;x<=W+4;x+=3){x0=.9*x0+(r()-.5)*4;let u=x/W,y=H*(.68+j*.083+.046*Math.sin(8*u+1.7*j)+.08*Math.sin(u*3)-.09*Math.pow(Math.abs(u-.5)*2,5))+x0
 bg.lineTo(x,y)}
 bg.lineTo(W,H);bg.closePath();let g=bg.createLinearGradient(0,H*(.6+j*.08),0,H)
 g.addColorStop(0,['#37567566','#20405e83','#132c48','#07192b'][j]);g.addColorStop(1,'#051325');bg.fillStyle=g;bg.fill()
 bg.lineWidth=.65;bg.strokeStyle='#9cbcd033';bg.stroke()}
 for(let j=0;j<W*H/18;j++){bg.fillStyle=r()>.5?'#f6e7bc0b':'#03070f10';bg.fillRect(r()*W,r()*H,r()*1.8,r()*1.5)}
}
function refreshSnow(){
 clearTimeout(timer);mask=null;bank=[];targets=[];timer=setTimeout(inscribe,reduce?15:1140)
}
function inscribe(){
 if(active.querySelector(".copy").getAnimations().some(a=>a.playState==="running")){timer=setTimeout(inscribe,100);return}
 let v=document.createElement('canvas');v.width=W;v.height=H;let ctx=v.getContext('2d',{willReadFrequently:true})
 let rr=document.createRange(),rows=[]
 for(let p of active.querySelectorAll('h1,.poem,.by')){
 let st=getComputedStyle(p),size=parseFloat(st.fontSize),node=p.firstChild;if(!node)continue
 ctx.font=st.fontStyle+' '+st.fontWeight+' '+size+'px '+st.fontFamily
 let marker=document.createElement('span')
 marker.style.cssText='display:inline-block;width:0;height:0;vertical-align:baseline'
 p.append(marker);rr.setStart(node,node.length-1);rr.setEnd(node,node.length)
 let base=marker.getBoundingClientRect().top-rr.getBoundingClientRect().top;marker.remove()
 let last=-1,x=0,y=0,line=''
 function draw(){if(line.trim()){ctx.letterSpacing=st.letterSpacing==='normal'?'0px':st.letterSpacing;ctx.fillText(line,x,y);rows.push([y,size])}line=''}
 for(let i=0;i<node.length;i++){
 rr.setStart(node,i);rr.setEnd(node,i+1);let box=rr.getBoundingClientRect()
 if(box.top!==last){draw();last=box.top;x=box.x;y=box.y+base}
 line+=node.data[i]
 }draw()
 }
 let data=ctx.getImageData(0,0,W,H).data;mask=new Uint8Array(W*H)
 for(let [baseline,size] of rows){
 let top=Math.max(0,Math.floor(baseline-size*.94)),bottom=Math.min(H,Math.ceil(baseline-size*.18))
 for(let x=0;x<W;x++)for(let y=top;y<bottom;y++){
 let i=y*W+x
 if(data[i*4+3]>80){mask[i]=size>36?2:1;targets.push(i);if(size>36)targets.push(i,i);break}
 }
 }
}
function flake(y=-6){let z=rnd()**2;return {x:rnd()*W,y,v:10+z*28,r:.6+z*1.65,a:.25+rnd()*.57,p:rnd()*tau,z}}
function sweep(e){
 if(blocked())return
 let x=e.clientX,y=e.clientY;dx=2*x/W-1;dy=2*y/H-1
 let a=x-(sweep.x??x),b=y-(sweep.y??y);sweep.x=x;sweep.y=y
 for(let list of [fall,bank])for(let i=list.length-1;i>=0;i--){let f=list[i],u=f.x-x,v=f.y-y;if(u*u+v*v>2800)continue
 if(list===bank){bank.splice(i,1);drift.push({...f,vx:a*2+u*2+40*(rnd()-.5),vy:-35-rnd()*70+b,life:1})}
 else{if(f.aim)f.target+=u*.35;f.x+=u*.14+a*.25;f.y+=v*.1}}
}
function dot(x,y,r,a){fg.globalAlpha=a;fg.beginPath();fg.arc(x,y,r,0,tau);fg.fill()}
function frame(t){
 requestAnimationFrame(frame);if(document.hidden||t-prev<15)return
 let dt=Math.min(.045,(t-prev)/1000);prev=t
 let push=reduce?0:Math.max(0,1-(t-started)/1200)
 if(!reduce){let m=active.querySelector(".model");m.style.setProperty("--rx",2.2*Math.sin(t/3900)+"deg");m.style.setProperty("--ry",.85*Math.sin(t/2800)+"deg")}
 if(!reduce&&(Math.abs(px-dx)>.005||Math.abs(py-dy)>.005)){px+=(dx-px)*.055;py+=(dy-py)*.055;document.body.style.setProperty('--mx',px);document.body.style.setProperty('--my',py)}
 fg.clearRect(0,0,W,H);fg.fillStyle='#f5fcff'
 let cap=mobile()?165:400
 if(targets.length&&bank.length<cap&&!reduce&&rnd()<dt*36){
 let j=targets[Math.floor(rnd()*targets.length)],x=j%W,y=Math.floor(j/W)
 let f=flake();f.x=x;f.target=x;f.y=y-14-rnd()*36;f.v=20+rnd()*12;f.z=.4;f.r=.8+rnd()*1.1;f.aim=true;fall.push(f)}
 for(let i=fall.length-1;i>=0;i--){
 let f=fall[i],before=f.y;f.y+=dt*f.v
 f.x+=dt*((f.aim?.55:7)*Math.sin(t*.0012+f.p)+1.7-heading*push*push*(100+f.z*360))
 if(f.aim)f.x=f.target+.4+.33*Math.sin(t*.002+f.p);if(f.x>W)f.x-=W;if(f.x<0)f.x+=W
 let land=false
 if(mask&&bank.length<cap){for(let y=Math.floor(before);y<=Math.floor(f.y);y++){if(mask[y*W+Math.floor(f.x)]){f.y=y-.52;f.big=mask[y*W+Math.floor(f.x)]===2;f.r=f.big?1.6+rnd()*1.45:Math.min(mobile()?1:1.34,f.r);bank.push(f);land=true;break}}}
 if(land||f.y>H+6){if(f.aim)fall.splice(i,1);else fall[i]=flake();continue}
 if(f.z>.95&&!f.aim){fg.globalAlpha=.62;fg.strokeStyle='#ecf6ff';fg.lineWidth=.77;fg.beginPath();for(let k=0;k<6;k++){let theta=k*tau/6+t*.00036+f.p;fg.moveTo(f.x,f.y);fg.lineTo(f.x+Math.cos(theta)*4.7,f.y+Math.sin(theta)*4.7)}fg.stroke()}
 if(f.z>.85){dot(f.x,f.y,f.r*2.35,.065);dot(f.x,f.y,f.r*1.6,.12)}
 dot(f.x,f.y,f.r,f.a)
 }
 for(let f of bank){if(f.big){fg.globalAlpha=.87;fg.beginPath();fg.ellipse(f.x,f.y,f.r*1.65,f.r,0,0,tau);fg.fill()}else dot(f.x,f.y,f.r,.95);for(let k of [-2,2,3]){let n=Math.floor(f.x)+k+Math.round(f.y)*W;if(mask&&(mask[n]||mask[n+W]))dot(f.x+k,f.y+.2,f.r*(k===3?.57:.86),.92)}}
 for(let i=drift.length-1;i>=0;i--){let f=drift[i];f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=dt*170;f.life-=dt*1.22;if(f.life<0)drift.splice(i,1);else dot(f.x,f.y,f.r,f.life)}
}
addEventListener('pointermove',sweep);addEventListener('resize',resize);resize();document.fonts.ready.then(()=>{fit();refreshSnow()});requestAnimationFrame(frame)
