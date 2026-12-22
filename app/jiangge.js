import {winter,garland} from './dream.js'
const layer=document.createElement('canvas')
layer.id='aurora';document.querySelector('#scene').append(layer)
const g=layer.getContext('2d')
function resize(){layer.width=Math.min(1920,innerWidth);layer.height=Math.round(layer.width*innerHeight/innerWidth)}
addEventListener('resize',resize);resize()
const time=()=>performance.now()/1000
garland(time)
await import('./app.bundle.js')
document.querySelector('#scene').append(layer)
let last=-1
function tick(){
 if(time()-last>1/30){last=time();g.clearRect(0,0,layer.width,layer.height);winter(g,last,layer.width,layer.height)}
 requestAnimationFrame(tick)
}
tick()
