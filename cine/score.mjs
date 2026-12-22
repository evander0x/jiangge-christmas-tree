import fs from 'node:fs'
const sr=48000,len=sr*30,mix=[new Float32Array(len),new Float32Array(len)],tau=Math.PI*2,s=Math.sin
function tone(at,n,vol,pan,kind='bell',dur=3){
 const f=440*2**((n-69)/12),start=Math.floor(sr*at)
 for(let i=0;i<dur*sr&&start+i<len;i++){
 let t=i/sr,x=t*tau*f,v
 if(kind==='bell')v=(1-Math.exp(-230*t))*Math.exp(-2.1*t)*(s(x)+.36*s(2.003*x)+.19*s(3.988*x)*Math.exp(-4*t)+.09*s(6.1*x)*Math.exp(-9*t))
 else if(kind==='strings'){
 let y=x+.075*s(t*31)
 v=Math.sin(Math.PI*t/dur)**1.4*(s(y)+.45*s(2*y)+.24*s(3*y)+.14*s(4*y)+.56*s(y*1.003)+.5*s(y*.997))
 }else if(kind==='bass')v=Math.min(1,t*4)*Math.exp(-.94*t)*(s(x)+.29*s(x*2))
 else v=Math.exp(-7*t)*s(x+32*(1-Math.exp(-20*t)))
 v*=vol*Math.min(1,(dur-t)*10)
 mix[0][start+i]+=v*(1-pan);mix[1][start+i]+=v*(1+pan)
 }}
const chords=[[50,57,62,66,69],[43,55,59,62,69],[47,54,59,62,66],[45,52,57,61,64],[43,55,59,62,66],[50,54,57,62,66],[40,52,55,59,62],[45,52,57,62,64],[43,55,59,62,69],[38,50,57,62,66]]
const lead=[[81,0,0,78,0,0,76,0],[74,0,78,0,81,0,83,0],[86,0,0,85,83,0,78,0],[76,0,81,0,0,0,73,0],[74,0,0,0,71,0,69,0],[66,0,69,0,74,0,0,0],[76,0,79,83,86,0,83,0],[81,0,88,0,86,0,85,0],[83,81,79,0,74,0,76,0],[74,0,0,0,0,0,0,0]]
chords.forEach(([root,...notes],j)=>{
 let a=j*3,l=[.42,.68,.84,.86,.55,.6,1,1,.9,.75][j]
 tone(a,root-12,.165*l,0,'bass',3.7)
 notes.forEach((n,i)=>tone(Math.max(0,a-.65+i*.04),n,.045*l,(i%2?1:-1)*.45,'strings',4.15))
 for(let i=0;i<8;i++){
 let n=lead[j][i],p=a+.375*i
 if(n)tone(p,n,.127*(j===0?.72:1),.17*s(p*5))
 if(j>0&&j<9)tone(p+.02,notes[[0,1,2,3,1,2,3,2][i]],.058*l,.45*s(p*2))
 }
 if([1,2,3,6,7,8,9].includes(j))tone(a,35,.16,0,'pulse',1)
})
for(let a of [2.4,11.4,17.4,23.4,26.4])for(let i=0;i<8;i++)tone(a+i*.075,[74,78,81,86,90,93,98,102][i],.034,-.65+i*.18)
let seed=123,noise=()=>((seed=seed*16807%2147483647)/2147483647-.5)
for(let a of [3,11.95,18,21,25,27])for(let c=0;c<2;c++){
 let k=0
 for(let i=0;i<sr*2;i++){let t=i/sr-1;k+=.065*(noise()-k);mix[c][Math.round((a+t)*sr)]+=.29*k*Math.exp(-Math.abs(t)*4)}
}
for(let j=0;j<8;j++){
 let d=Math.floor(sr*[.107,.149,.191,.281,.339,.417,.541,.615][j]),c=j%2
 for(let i=d;i<len;i++)mix[c][i]+=mix[1-c][i-d]*.138
}
let out=Buffer.alloc(len*4)
for(let i=0;i<len;i++)for(let c=0;c<2;c++)out.writeInt16LE(Math.round(30600*Math.tanh(1.8*mix[c][i])*Math.min(1,(len-i)/sr)),4*i+2*c)
fs.writeFileSync('score.pcm',out)
