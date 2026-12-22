import {winter,garland} from '/dream.js'
import {card,garden,street,rand,pi,paper} from './art.js'
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js'
import * as T from 'three'
const send=(k,body)=>fetch('/'+k,{method:'POST',body}),log=x=>send('log',JSON.stringify(x))
let cam,scene,gl,t=0
const render=RenderPass.prototype.render
RenderPass.prototype.render=function(r,...args){
 cam=this.camera;scene=this.scene;gl=r.domElement
 const orig=this.camera;this.camera=pose(orig.clone());const ball=scene.children[3]?.children[15],saved=ball?.quaternion.clone()
 if(ball&&t>8&&t<18){
 const wp=ball.getWorldPosition(new T.Vector3()),parent=ball.parent.getWorldQuaternion(new T.Quaternion())
 const local=pos=>pos.clone().sub(wp).normalize().applyQuaternion(parent.clone().invert())
 const rot=new T.Quaternion().setFromUnitVectors(local(orig.position),local(this.camera.position))
 ball.quaternion.premultiply(new T.Quaternion().slerp(rot,ease(8,10.5)*(1-ease(16,18))))
 }
 try{return render.call(this,r,...args)}finally{this.camera=orig;if(ball)ball.quaternion.copy(saved)}
}
try{
 garland(()=>t); await import('/app.bundle.js')
 await new Promise(r=>setTimeout(r,2600))
 const W=1600,H=900,C=document.createElement('canvas');C.width=W;C.height=H
 const ctx=C.getContext('2d'),shot=async n=>send(n+'.jpg',await new Promise(r=>C.toBlob(r,'image/jpeg',.96)))
 await new Promise(r=>setTimeout(r,900))
 let tm=performance.now(),q=[]
 performance.now=()=>tm;window.requestAnimationFrame=f=>q.push(f)
 await new Promise(r=>setTimeout(r,120))
 function step(){tm+=1000/48;q.splice(0).forEach(f=>f(tm))}
 const text=paper(W,H),pen=text.getContext('2d')
 pen.textAlign='center';pen.fillStyle='#ffe7af';pen.font='bold 165px "Songti SC"';pen.letterSpacing='22px';pen.fillText('圣诞快乐',810,465)
 const mask=pen.getImageData(0,0,W,H).data,stars=[]
 for(let y=280;y<500;y+=3)for(let x=350;x<1250;x+=3)if(mask[(y*W+x)*4+3]>90){
 let a=rand()*2*pi,b=rand()**.45
 stars.push([x,y,800+16*Math.sin(a)**3*21*b,420-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))*19*b,rand(),rand()])
 }
 const dust=Array.from({length:470},()=>[rand(),rand(),rand(),rand()])
 const glow=paper(96,96),gg=glow.getContext('2d'),grad=gg.createRadialGradient(48,48,0,48,48,48)
 ;['#ffffee','#ffc86b99','#ffaf4522','#ffc96a00'].forEach((c,i)=>grad.addColorStop([0,.09,.35,1][i],c));gg.fillStyle=grad;gg.fillRect(0,0,96,96)
 function light(x,y,r){ctx.drawImage(glow,x-r,y-r,2*r,2*r)}
 function words(s,x,y,size,alpha,en=false){
 ctx.save();ctx.globalAlpha=alpha;ctx.textAlign='center';ctx.font=en?size+'px Georgia':size+'px "Songti SC"';ctx.fillStyle=en?'#f6ce89':'#fff2cf';ctx.letterSpacing=en?'6px':'4px';ctx.shadowBlur=14;ctx.shadowColor='#000';ctx.fillText(s,x,y);ctx.restore()}
 function draw(){
 ctx.globalAlpha=1;ctx.fillStyle='#020605';ctx.fillRect(0,0,W,H)
 ctx.globalAlpha=(.45+.55*ease(0,1.9))*(1-ease(23,25.2));ctx.drawImage(gl,0,0,W,H);ctx.globalAlpha=1;winter(ctx,t,W,H)
 ctx.globalAlpha=1
 const v=ctx.createRadialGradient(800,420,240,800,450,920)
 v.addColorStop(0,'#00000000');v.addColorStop(1,'#000705bb');ctx.fillStyle=v;ctx.fillRect(0,0,W,H)
 ctx.globalCompositeOperation='lighter'
 for(let [x,y,z,p] of dust){
 let depth=(z+5-t*.055-ease(2,5)*.55-ease(17,20)*.65)%1+.07
 let u=800+((x-.5)*1450+45*Math.sin(t*.5+p*6))/depth,w=450+((y-.5)*870+Math.sin(t*.35+p*6)*90)/depth
 ctx.globalAlpha=(.25+.65*p)*Math.min(1,(1.07-depth)*7)
 light(u,w,(1.8+6*p)/depth)
 }
 ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1
 let a=ease(3.7,4.6)*(1-ease(7,7.8))
 words('JIANGGE  •  CHRISTMAS',340,387,18,a,true)
 words('把回忆，挂上树',340,477,62,a)
 let b=ease(11.5,12.9)*(1-ease(16.5,18))
 if(b>0){
 ctx.fillStyle='rgba(0,9,11,'+.86*b+')';ctx.fillRect(0,0,W,H)
 ctx.save();ctx.translate(800+290*b,450+20*Math.sin(t*1.3)*b);ctx.rotate(.08*b-.36*(1-b));ctx.scale(b*.71,b*.71);ctx.shadowColor='#e8b04d66';ctx.shadowBlur=58;ctx.drawImage(card,-400,-500);ctx.restore()
 let k=ease(12.7,13.4)*(1-ease(16.1,16.9))
 words('SHANGHAI',400,315,22,k,true);words('轻轻一捏',400,404,68,k);words('又回到那场雪里',400,480,50,k)
 for(let i=0;i<2;i++){
 const a=ease(13.2+i*.28,13.95+i*.28)*(1-ease(16.1,16.8))
 ctx.save();ctx.globalAlpha=a;ctx.translate(285+i*225,652+40*(1-a));ctx.rotate(i?.09:-.1);ctx.drawImage(i?street:garden,-86,-107,172,215);ctx.restore()
 }
 }
 words('张开双手，让星光散落',800,805,46,ease(18.4,19)*(1-ease(20.25,21)))
 if(t>=22){
 let k=ease(22,23.9)*(1-ease(26.4,28))
 ctx.globalCompositeOperation='lighter'
 for(let [x,y,h,j,r,s] of stars){
 let f=ease(23.4+r*1.3,25.9+r*1.15),scatter=Math.sin(pi*f)
 let u=h+(x-h)*f+scatter*(r-.5)*650,w=j+(y-j)*f+scatter*(s-.5)*770
 ctx.globalAlpha=k*(.25+.65*Math.sin(t*4+s*6)**2);light(u,w,4+7*s+scatter*4)
 }
 ctx.globalCompositeOperation='source-over';ctx.globalAlpha=ease(26.1,27.4);ctx.drawImage(text,0,0)
 words('jiangge-christmas-tree',800,565,36,ease(26.6,27.6),true)
 words('愿你所盼，皆如期而至',800,773,26,ease(27.1,28))
 }
 ctx.globalAlpha=1
 }
 const test=location.search!=='?full'
 for(let i=0;i<720;i++){
 t=i/24
 if(i===432||i===492)document.querySelector('[data-shape='+(i===432?'cloud':'heart')+']').click()
 if(test&&i%12)continue
 if(t<25.3){step();step()}
 if(!test||[12,48,120,204,252,276,336,456,540,588,636,672].includes(i)){draw();await shot(i)}
 if(i%120===0)await log(i)
 }
 await send('done','ok')
}catch(e){await send('fail',e.stack)}
function ease(a,b){let x=Math.max(0,Math.min(1,(t-a)/(b-a)));return x*x*(3-2*x)}
function pose(c){
 const f=ease(1.5,5.6),b=ease(7,11.85),m=ease(11.8,14),u=ease(15.8,18.8)
 let focus=new T.Vector3(0,4.58*(1-f)+.24*f,0)
 const ball=scene.children[3].children[15].getWorldPosition(new T.Vector3())
 focus.lerp(ball,b*(1-u))
 let angle=-.9+t*.21+.54*f,lock=ease(7.1,11.25)
 let theta=Math.atan2(ball.x,ball.z)
 theta+=2*pi*Math.round((1.6-theta)/(2*pi))
 angle=(angle*(1-lock)+theta*lock)*(1-u)
 let d=(3.2+13.4*f-14.85*b)*(1-u)+u*(16.6-2*ease(20.6,23))
 c.position.copy(focus).add(new T.Vector3(Math.sin(angle)*d,(.15+1*f-1.35*b)*(1-u)+u*.85,Math.cos(angle)*d))
 c.lookAt(focus);c.setViewOffset(1600,900,-273*f*(1-b),0,1600,900)
 return c
}
