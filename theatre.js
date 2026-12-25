function ground(i,shadows){
 const dark=[6,9,10,11,14].includes(i),sea=[6,10,11].includes(i),night=i===9||i===14
 let uid='isle'+i+'_'+Math.round(performance.now()*100)
 let random=()=>((seed=seed*16807%2147483647)/2147483647),seed=i+22
 let contour=''
 for(let k=0;k<164;k++){let a=k*Math.PI/82,r=468+9*Math.sin(7*a+i)+12*Math.cos(3*a)+random()*5;contour+=(k?'L':'M')+(500+r*Math.cos(a)).toFixed(1)+' '+(500+r*Math.sin(a)).toFixed(1)}
 contour+='Z'
 let defs='<path id="'+uid+'" d="'+contour+'"/><clipPath id="'+uid+'c"><use href="#'+uid+'"/></clipPath><linearGradient id="'+uid+'g" x2=".3" y2="1"><stop stop-color="'+(dark?'#416582':'#486381')+'"/><stop offset=".68" stop-color="'+(dark?'#204064':'#d2ddec')+'"/><stop offset="1" stop-color="'+(dark?'#112741':'#fff3dd')+'"/></linearGradient><radialGradient id="'+uid+'s"><stop stop-color="#03132c" stop-opacity=".69"/><stop offset="1" stop-color="#021533" stop-opacity="0"/></radialGradient>'
 let face='<use href="#'+uid+'" fill="url(#'+uid+'g)"/>'
 if(!night&&!sea)for(let j=0;j<6;j++)face+='<path d="M0 '+(260+104*j)+' q200 '+(120*Math.sin(i+j))+' 450 0t550 0V1000H0Z" fill="#fff9ee30" stroke="#f6fbff8c" stroke-width="3"/>'
 if([0,1,2,7,8,9].includes(i))face+='<path d="M560 205 Q350 270 540 360T480 500T440 730Q650 815 505 998L830 990 Q833 835 573 722T560 529T600 348T560 205" fill="'+(i===1?'#286382':i===9?'#dba662':'#7e96b7')+'" opacity=".85" stroke="#f8cf83" stroke-width="4"/>'
 for(let n=0;n<520;n++){let x=random()*1000,y=random()*1000;face+='<path d="M'+(x|0)+' '+(y|0)+'h'+(sea?10+random()*60|0:random()*10|0)+'" stroke="'+(n%6?'#fff7eb':'#ffd18b')+'" opacity="'+(sea?.42:.28)+'" stroke-width="'+(1+random()*4|0)+'"/>'}
 for(let [x,z,w] of shadows)face+='<ellipse cx="'+(500+(x-50)*10.63+w*.48)+'" cy="'+(500+z*9.61)+'" rx="'+w*5.6+'" ry="'+Math.min(105,w*2.4)+'" fill="url(#'+uid+'s)"/>'
 let svg=(body,depth)=>'<svg viewBox="0 0 1000 1000" preserveAspectRatio="none" style="transform:translateZ('+depth+'cqw)">'+body+'</svg>'
 return svg('<defs>'+defs+'</defs><use href="#'+uid+'" fill="#12223a" stroke="#b89563" stroke-width="4"/>',-2.25)+svg('<use href="#'+uid+'" fill="#c5b085" stroke="#1a3452" stroke-width="6"/>',-1.16)+svg('<g clip-path="url(#'+uid+'c)">'+face+'</g><use href="#'+uid+'" fill="none" stroke="#e2c693" stroke-width="3"/>',0)
}
const peaks=[4,50,-43,102,39,'distant'],town=[7,52,-27,85,29,'middle'],sprig=[8,32,32,26,13,'near'],foam=[9,47,32,61,14,'near'],star=['star',69,-51,17,17,'skyStar',18],bay=[2,51,-41,100,50,'distant']
const sets=[
[bay,star,[3,67,-16,49,43,'middle'],[1,30,1,47,57],[0,52,15,33,46,'',67.5,[82,62]],[8,70,33,27,14,'near']],
[['p2',49,-42,101,42,'distant'],['p1',76,-22,34,39,'middle'],['p0',41,-9,45,43,'',67.5,[49,56]],['p3',23,10,36,40],['p5',64,14,46,23],['p4',42,34,28,25,'near']],
[peaks,town,[5,28,-11,49,54,'middle'],[6,78,1,31,53],[14,51,14,42,39],sprig,[5,78,26,23,29,'near']],
[peaks,town,[6,23,-8,27,46,'middle'],[5,78,-4,33,41,'middle'],[12,48,7,58,65,'',67.5,[50,10]],[13,62,32,29,23,'near'],sprig],
[peaks,town,[6,29,-5,42,61],[6,75,-2,37,63],[15,50,12,48,46,'',59],[5,75,23,24,27],sprig],
[peaks,town,[5,25,-4,38,47,'middle'],['5',52,5,64,63],[11,62,31,29,24,'near'],sprig],
[bay,star,[18,26,-15,30,34,'middle'],[9,49,-3,80,16],[17,57,11,53,50],foam],
[town,[6,75,-9,35,53,'middle'],['7',49,3,65,65],[10,25,16,33,39],[8,68,29,22,12,'near']],
[peaks,star,[5,23,-12,39,49,'middle'],['8',53,2,60,58],[1,73,16,30,33],sprig],
[town,[6,24,-9,36,58,'middle'],[22,53,2,49,60,'',67.5,[50,52]],[23,32,23,35,32,'near'],[21,68,27,16,24,'near']],
[bay,[17,69,-14,33,32,'middle'],[9,56,-1,73,15],[18,36,13,46,57,'',67.5,[50,18]],foam],
[peaks,star,[17,27,-16,30,30,'middle'],[9,49,-5,78,16],[16,54,8,54,54],foam],
[peaks,[19,54,-26,48,46,'',55],[7,51,-14,82,25,'middle'],[1,26,6,43,44],[10,71,19,31,32,'near'],sprig],
[peaks,town,[5,30,-6,48,54,'middle'],[6,74,1,36,51],[20,52,18,54,46],sprig],
[town,[6,26,-10,45,58,'middle'],['14',52,4,63,63],[11,45,31,33,29,'near'],[8,74,27,23,12,'near']]
]
function buildTheatre(stage,i){
 const back=[1].includes(i)?[[4,49,-32,82,18,"distant"]]:[]
 const shadows=[],layers=[...back,...sets[i]].map(([id,x,z,w,h,cl='',y=67.5,light])=>{
 if(y===67.5&&z>-40)shadows.push([x,z,w])
 let isStar=id==='star',src=typeof id==='number'?'l'+id:id
 if(isStar)light=[50,50]
 let inside=isStar?'<svg viewBox="0 0 80 80"><use href="#spark"/></svg>':''
 if(light)inside+='<div class="aura" style="left:'+light[0]+'%;top:'+light[1]+'%"></div>'
 return '<div class="sheet '+cl+'" style="left:'+(x-w/2)+'%;top:'+(y-h)+'%;width:'+w+'%;height:'+h+'%;--z:'+z+'cqw;--lag:'+((z+55)*.005)+'s"><div class="fold" style="'+(isStar?'':'background-image:url('+src+'.webp)')+'">'+inside+'</div></div>'
 }).join('')
 stage.innerHTML='<div class="luminous"></div><div class="lens"><div class="model"><div class="board">'+ground(i,shadows)+'</div>'+layers+'</div></div>'
}
