// The leaking capillary on Home. Draws one frame from trajectory position t (0 to 1) and a flow clock.
// Leak and volume follow the same illustrative curves as the disease trajectory. Never uses patient values.
const vessel=(()=>{
 const INK='#3b0413',BLOOD='#cf0a2c',DEEP='#8a0520',CELL='#7d0319',DIP='#a90a27',TISSUE='#ffb3c0',WALL='#ff6f86',PLASMA='#ffe6a3'
 const rand=i=>{const x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x)}
 const mix=(a,b,k)=>'rgb('+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-k)+parseInt(b.substr(i,2),16)*k)).join(',')+')'
 // Curve values run 0 (top) to 17 (bottom); return 0 to 1.
 function curve(row,t){
  const a=roundUI.trend[row][4],j=Math.min(5,Math.floor(t*6)),u=t*6-j,e=u*u*(3-2*u)
  return 1-(a[j]+(a[j+1]-a[j])*e)/17
 }
 const pool=t=>{const s=(a,b)=>{const u=Math.max(0,Math.min(1,(t-a)/(b-a)));return u*u*(3-2*u)};return s(.3,.64)*(1-.85*s(.7,.98))}
 function draw(canvas,t,clock){
  const box=canvas.getBoundingClientRect(),w=box.width,h=box.height,ratio=Math.min(2,devicePixelRatio||1)
  if(!w||!h)return
  if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio)}
  const c=canvas.getContext('2d');c.setTransform(ratio,0,0,ratio,0,0)
  const leak=curve(3,t),volume=curve(4,t),fill=pool(t),back=t>.68,k=h/210
  c.fillStyle=TISSUE;c.fillRect(0,0,w,h)
  // Pooled plasma in the tissue
  const level=h-fill*h*.27
  if(fill>.01){
   c.fillStyle=PLASMA;c.beginPath();c.moveTo(0,h)
   for(let x=0;x<=w+12;x+=12)c.lineTo(x,level+Math.sin(x*.03+clock*1.1)*3*k)
   c.lineTo(w,h);c.fill()
  }
  // Lumen: narrower and darker as volume falls
  const mid=h*.35,half=h*(.2+.06*volume),wall=13*k,cw=74*k,gap=(2+leak*21)*k
  c.fillStyle=mix(BLOOD,DEEP,leak*.75);c.fillRect(0,mid-half,w,half*2)
  // Red cells: the same number in less plasma, so they crowd together
  const n=Math.round(w/17/k*.9),span=w+80*k,r=15*k
  for(let i=0;i<n;i++){
   const lane=rand(i)*2-1,speed=(46-22*leak)*k*(1-.55*lane*lane)
   const x=((rand(i+99)*span+clock*speed)%span)-40*k,y=mid+lane*(half-r*.95),turn=clock*(.25+.3*rand(i+7))+rand(i+3)*6
   c.save();c.translate(x,y);c.rotate(Math.sin(turn)*.7);c.scale(1,.62+.34*Math.abs(Math.cos(turn*.7)))
   c.fillStyle=CELL;c.beginPath();c.arc(0,0,r,0,7);c.fill();c.fillStyle=DIP;c.beginPath();c.arc(0,0,r*.5,0,7);c.fill();c.restore()
  }
  // Endothelial wall: gaps widen with leakage
  for(const side of [-1,1]){
   const y=mid+side*(half+wall*.5)-wall*.5,off=side<0?cw*.5:0
   for(let x=-off;x<w+cw;x+=cw){
    c.fillStyle=WALL;c.beginPath();c.roundRect(x+gap/2,y,cw-gap,wall,wall/2);c.fill()
    c.fillStyle=INK;c.beginPath();c.ellipse(x+cw/2,y+wall/2,wall*.62,wall*.26,0,0,7);c.fill()
   }
  }
  // Plasma crossing the wall: out while leaking, back during reabsorption
  const flow=back?Math.max(leak*.6,Math.min(1,fill*1.6)*.55):leak,gaps=Math.ceil(w/cw)+1,per=9
  c.fillStyle=PLASMA
  for(let g=0;g<gaps;g++)for(let i=0;i<per;i++){
   const id=g*per+i;if(rand(id+400)>flow*1.15-.08)continue
   let u=(rand(id+200)+clock*(.16+.1*rand(id+300)))%1;if(back)u=1-u
   const y0=mid+half-6*k,y1=Math.max(y0+20*k,level),x=g*cw+Math.sin(u*3+id)*7*k*u+(rand(id+5)-.5)*20*k*u
   const size=(3+3.4*rand(id+1))*k*Math.min(1,u*5+.35)*(u>.93?(1-u)/.07:1)
   c.beginPath();c.ellipse(x,y0+(y1-y0)*(back?u:u*u*.5+u*.5),size*.86,size,0,0,7);c.fill()
  }
 }
 return {draw}
})()
