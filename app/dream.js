import * as T from 'three'
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js'
let seed=418
const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const flakes=Array.from({length:560},()=>[random(),random(),random(),random()])
const {sin,cos,PI}=Math
function sparkle(g,x,y,r,a){
 g.save();g.translate(x,y);g.globalAlpha=a;g.fillStyle='#fff8ed'
 g.beginPath();g.moveTo(0,-r)
 for(let i=0;i<4;i++){g.quadraticCurveTo(0,0,r,0);g.rotate(PI/2)}
 g.fill();g.restore()
}
const sky=document.createElement('canvas');sky.width=800;sky.height=450
const p=sky.getContext('2d')
function mist(x,y,w,h,color){
 p.save();p.translate(x,y);p.scale(w,h);let m=p.createRadialGradient(0,0,0,0,0,1)
 m.addColorStop(0,color);m.addColorStop(1,'transparent');p.fillStyle=m;p.fillRect(-1,-1,2,2);p.restore()
}
export function winter(g,t,w,h){
 p.fillStyle='#090d28';p.fillRect(0,0,800,450);p.globalCompositeOperation='lighter'
 mist(620,225,390,230,'#482061');mist(100,152,310,200,'#123463')
 mist(407,363,448,92,'#1f3263'); mist(390,372,270,48,'#222053')
 for(let layer=0;layer<2;layer++){
 p.save();p.transform(1,0,-.23,1,0,0)
 let c=p.createLinearGradient(0,0,0,180)
 c.addColorStop(0,layer?'#ff82db':'#4bfce7');c.addColorStop(.16,layer?'#9041cc':'#5696ff');c.addColorStop(1,'transparent')
 p.fillStyle=c
 for(let x=0;x<920;x+=2){
 const y=127+sin(.011*x+t*.26+layer)*63+sin(x*.018-t*.19)*35+layer*40
 p.globalAlpha=(.11+.12*(.5+.5*sin(x*.23+t)))*(.52+.48*sin(.012*x+t*.28+1.5*layer))
 p.save();p.translate(x,y);p.scale(1,-1);p.fillRect(0,0,2.15,180);p.restore()
 }p.restore()}
 p.globalAlpha=1;p.globalCompositeOperation='source-over'
 g.save();g.scale(w/1600,h/900);g.globalCompositeOperation='screen';g.drawImage(sky,0,0,1600,900)
 for(let [u,v,z,k] of flakes){
 const moving=k<.48,x=1600*u+(moving?26*sin(t*.56+v*25):0),y=moving?(v*980+t*(11+z*z*37))%980-40:850*v
 let a=.3+.65*(.5+.5*sin(t*2+u*70))
 if(k>.95)sparkle(g,x,y,3+z*10,a)
 else{g.fillStyle='#cbeaff';g.globalAlpha=a*(moving?.8:.65);g.beginPath();g.arc(x,y,.4+z*z*(moving?2.6:1.1),0,2*PI);g.fill()}
 }
 for(let n=0;n<2;n++){
 const f=(t+2.3*n+.32)%5.2
 if(f>1.4)continue
 const x=1550-980*f-430*n,y=20+355*f-55*n,a=sin(PI*f/1.4)
 g.globalAlpha=a;let tail=g.createLinearGradient(x,y,x+220,y-80);tail.addColorStop(0,'#fff6df');tail.addColorStop(1,'transparent')
 g.strokeStyle=tail;g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.lineTo(x+220,y-80);g.stroke();sparkle(g,x,y,14,a)
 }
 g.restore()
}
export function garland(clock){
 const geo=new T.BufferGeometry(),pos=[],colors=[]
 for(let i=0;i<2300;i++){
 let v=random(),a=v*24.5,r=.16+v*2.53+(random()-.5)*.12
 pos.push(cos(a)*r,4.21-7.23*v+(random()-.5)*.14,sin(a)*r)
 colors.push(...(i%3?[1,.67,.35]:[1,.55,.94]))
 }
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 const mat=new T.PointsMaterial({size:.042,transparent:true,vertexColors:true,depthWrite:false,blending:T.AdditiveBlending})
 const ribbon=new T.Points(geo,mat),render=RenderPass.prototype.render
 RenderPass.prototype.render=function(...args){
 if(!ribbon.parent)this.scene.add(ribbon)
 let t=clock()
 ribbon.rotation.y=t*.47
 mat.opacity=document.querySelector('[data-shape="tree"].selected') ? .78 : 0
 return render.apply(this,args)
 }
}
