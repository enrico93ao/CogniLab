export const SHAPES=['circle','square','triangle','diamond'];
const mod=(a,n)=>(a%n+n)%n;
const signature=c=>JSON.stringify(c);
const shuffle=(a,random)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
export function puzzle(mode,level,random=Math.random){
 const seed=Math.floor(random()*4),base=Math.floor(random()*3)+1;let board,answer,rule;
 if(mode==='matrix'){
  const n=level==='base'?2:3;board=[];
  const masks=shuffle([1,3,5,6,9,10,12,14],random).slice(0,4);const [a,b,d,e]=masks;const maskGrid=[[a,b,a^b],[d,e,d^e],[a^d,b^e,a^b^d^e]];
  const cell=(r,c)=>level==='avanzato'?{shape:0,count:1,rotation:0,mask:maskGrid[r][c]}:{shape:mod(seed+r+(level==='intermedio'?c:0),4),count:c+1,rotation:0,mask:null};
  for(let r=0;r<n;r++)for(let c=0;c<n;c++)board.push(cell(r,c));answer=board.at(-1);board[board.length-1]=null;
  rule=level==='avanzato'?'In ogni riga e colonna i segni condivisi si cancellano, quelli diversi restano.':'Da sinistra a destra cambia il numero di figure; dall’alto in basso cambia la forma.';
  if(level==='intermedio')rule='Da sinistra a destra il numero aumenta e la forma passa alla successiva; la stessa successione di forme continua dall’alto in basso.';
 }else{
  const cell=i=>({shape:level==='base'?seed:mod(seed+i,4),count:level==='avanzato'?mod(base-1+i,4)+1:base,rotation:mod(i,4),mask:null});
  board=Array.from({length:level==='base'?4:5},(_,i)=>cell(i));answer=cell(board.length);board.push(null);
  rule=level==='base'?'L’indicatore gira di un quarto di giro a ogni passo.':'L’indicatore gira di un quarto di giro e le forme cambiano seguendo un ciclo.';
  if(level==='avanzato')rule+=' Anche il numero di figure cresce da uno a quattro e poi riparte da uno.';
 }
 const optionsCount=level==='base'?3:level==='intermedio'?4:6;
 let candidates=[answer];let attempts=0;
 while(candidates.length<optionsCount&&attempts++<200){const c=level==='avanzato'&&mode==='matrix'?{...answer,mask:Math.floor(random()*16)}:{...answer,shape:Math.floor(random()*4),count:Math.floor(random()*4)+1,rotation:Math.floor(random()*4)};if(!candidates.some(v=>signature(v)===signature(c)))candidates.push(c);}
 // Deterministic fallback also works with a constant random source in tests.
 for(let i=0;candidates.length<optionsCount;i++){const c=mode==='matrix'&&level==='avanzato'?{...answer,mask:i%16}:{...answer,shape:i%4,count:Math.floor(i/4)%4+1,rotation:Math.floor(i/16)%4};if(!candidates.some(v=>signature(v)===signature(c)))candidates.push(c);}
 const options=shuffle(candidates,random);return {mode,level,board,options,correctIndex:options.findIndex(c=>signature(c)===signature(answer)),rule};
}
export function figure(cell){
 if(!cell)return '<svg viewBox="0 0 120 120" aria-hidden="true"><text x="60" y="83" font-size="70" text-anchor="middle" fill="#67828a">?</text></svg>';
 let body='';if(cell.mask!==null){const pos=[[34,34],[86,34],[34,86],[86,86]];body='<rect x="16" y="16" width="88" height="88" rx="8" fill="none" stroke="#a8bec1" stroke-width="2"/>';for(let i=0;i<4;i++)if(cell.mask&(1<<i))body+='<circle cx="'+pos[i][0]+'" cy="'+pos[i][1]+'" r="14" fill="#244e58"/>';}
 else{
  const positions=cell.count===1?[[60,60]]:cell.count===2?[[35,60],[85,60]]:cell.count===3?[[60,34],[34,83],[86,83]]:[[34,34],[86,34],[34,86],[86,86]];
  const s=SHAPES[cell.shape];for(const [x,y]of positions)body+=s==='circle'?`<circle cx="${x}" cy="${y}" r="17"/>`:s==='square'?`<rect x="${x-17}" y="${y-17}" width="34" height="34" rx="2"/>`:s==='triangle'?`<path d="M${x} ${y-19}l20 35h-40Z"/>`:`<path d="M${x} ${y-21}l21 21-21 21-21-21Z"/>`;
  body='<g fill="#24555d">'+body+'</g><path d="M60 4l-7 10h14Z" fill="#a16d28" transform="rotate('+cell.rotation*90+' 60 60)"/>';
 }
 return '<svg viewBox="0 0 120 120" aria-hidden="true">'+body+'</svg>';
}
