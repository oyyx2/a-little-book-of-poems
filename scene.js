const el=id=>document.getElementById(id),pad=n=>String(n).padStart(2,'0'),mobile=()=>innerWidth<=innerHeight,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
let cur=-1,active,started=0,heading=1,noise=0
const tags=['As evening falls','The little things','What the heart remembers','At the stroke of midnight','And yet, we believe']
const tones=[0,-23,3,-44,22,15,-16,-24,18,38,-6,-21,30,1,-42]
let custom={}
for(let n in sources){try{let a=JSON.parse(localStorage.getItem('poems26-'+n));if(a?.[1])custom[n]=a[1]}catch{}}
function element(tag,cl,txt){let o=document.createElement(tag);o.className=cl;if(txt)o.textContent=txt;return o}
function button(name,fn){let o=element('button','',name);o.onclick=fn;return o}
poems.forEach(([name],i)=>{
 let go=()=>{el('drawer').close();choose(i)}
 let d=button('',go);d.setAttribute('aria-label',name);d.title=name;el('track').append(d)
 let b=button(name,go);b.prepend(element('span','',pad(i+1)));el('contents').append(b)
})
function read(){
 let n=cur+1,[name,author,body]=poems[cur],f=el('full'),d=el('reader')
 f.replaceChildren(element('h2','',name),element('div','by',author),element('pre','',custom[n]||body))
 if(sources[n]){
 let a=element('a','more','Read in full ↗');a.href=sources[n];a.rel='noopener noreferrer';a.target='_blank';f.append(a)
 let edit=button('Personal edition',()=>{edit.remove();let area=element('textarea','');area.value=custom[n]||'';area.placeholder='Paste your English copy. Saved only on this device.'
 f.append(area,button('Save on this device',()=>{if(area.value.trim()){try{localStorage.setItem('poems26-'+n,JSON.stringify(['',area.value.trim()]))}catch{return};custom[n]=area.value.trim();read()}}))
 if(custom[n])f.append(button('Remove my copy',()=>{delete custom[n];localStorage.removeItem('poems26-'+n);read()}))
 area.focus()});f.append(edit)
 }
 if(!d.open)d.showModal();d.scrollTop=0
}
function choose(i,dir){
 i=(i+15)%15;if(i===cur)return
 heading=dir||(i<cur?-1:1);started=performance.now()
 if(active){let old=active;old.className='world leave';old.style.setProperty('--dir',heading);old.inert=true;setTimeout(()=>old.remove(),reduce?0:960)}
 cur=i
 let [name,author,body]=poems[i],world=element('section','world enter'),stage=element('div','stage'),copy=element('div','copy'+(i===1?' zh':''))
 world.style.setProperty('--dir',heading)
 buildTheatre(stage,i)
 let txt=body.split('\n\n')[0].split('\n').slice(0,4).join('\n')
 if(!i)txt=txt.replace('all that','\nall that').replace('back \n','back\n')
 let poem=element('div','poem',txt),h=element('h1',name.length>17?'long':'',name)
 copy.append(element('div','small',tags[Math.floor(i/3)]),h,element('div','by',author),poem)
 if(txt!==body&&i||sources[i+1]){let b=button(sources[i+1]?'Excerpt · Read poem ↗':'Read poem  ↗',read);b.className='more';copy.append(b)}
 world.append(stage,copy);el('space').append(world);active=world
 el('number').textContent=pad(i+1);el('sky').style.filter='hue-rotate('+tones[i]+'deg)'
 Array.from(el('track').children).forEach((o,j)=>{o.className=i===j?'current':'';o.setAttribute('aria-current',i===j?'true':'false')})
 fit();if(window.refreshSnow)refreshSnow()
}
function fit(){
 let v=active.querySelector('.copy'),p=v.querySelector('.poem');p.style.fontSize='';v.style.fontSize=''
 let k=0;while(v.offsetHeight>innerHeight*(mobile()?.40:.73)&&k++<25){p.style.fontSize=parseFloat(getComputedStyle(p).fontSize)*.95+'px'}
}
el('brand').onclick=()=>choose(0);el('list').onclick=()=>el('drawer').showModal()
el('prev').onclick=()=>choose(cur-1,-1);el('next').onclick=()=>choose(cur+1,1)
for(let d of document.querySelectorAll('dialog'))d.onclick=e=>{if(e.target===d){let b=d.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close()}}
let blocked=()=>!!document.querySelector('dialog[open]')
addEventListener('keydown',e=>{if(blocked())return;if(['ArrowRight','ArrowDown'].includes(e.key))el('next').click();if(['ArrowLeft','ArrowUp'].includes(e.key))el('prev').click()})
let gesture
addEventListener('pointerdown',e=>{if(!blocked()&&!e.target.closest('button,a,.copy')&&e.pointerType==='touch')gesture=[e.clientX,e.clientY,performance.now()]})
addEventListener('pointerup',e=>{if(!gesture)return;let [x,y,t]=gesture;gesture=null;if(!blocked()&&Math.abs(e.clientX-x)>innerWidth*.19&&Math.abs(y-e.clientY)<70&&performance.now()-t<720)el(e.clientX<x?'next':'prev').click()})
addEventListener('pointercancel',()=>gesture=null)
addEventListener('wheel',e=>{if(!blocked()&&Math.abs(e.deltaY)>32&&performance.now()-started>1300)el(e.deltaY>0?'next':'prev').click()},{passive:true})
let music=el('music');music.volume=.55
el('sound').onclick=async()=>{try{if(music.paused)await music.play();else music.pause()}catch{el('label').textContent='Retry'}}
function updateMusic(){el('sound').setAttribute('aria-pressed',String(!music.paused));el('sound').title=music.paused?'Play Winter Nocturne':'Pause Winter Nocturne';el('label').textContent=music.paused?'Music':'Pause'}
music.onplaying=music.onpause=updateMusic
choose(Math.min(14,parseInt(location.hash.slice(1),10)>>>0))
