let seed=123
const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296),pi=Math.PI
function paper(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c}
function dot(g,x,y,r,color){g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,pi*2);g.fill()}
async function photograph(n,x,y,w){
 const img=new Image();img.src='/photos/'+n+'.jpg';await img.decode()
 const frame=paper(800,1000),g=frame.getContext('2d')
 g.fillStyle='#fff1d6';g.fillRect(0,0,800,1000)
 g.drawImage(img,x,y,w,w*1.25,14,14,772,965)
 return frame
}
const [card,garden,street]=await Promise.all([photograph(1,0,0,508),photograph(0,0,0,508),photograph(2,0,56,508)])
export {card,garden,street,rand,pi,paper}
