import {holidayTask} from './history-model.mjs?v=history12';
export const LETTERS='ABCDEFGHILMNOP'.split('');
export const MONTHS=['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'];
export const SEASONS=['primavera','estate','autunno','inverno'];
export const NOTES=['Do','Re','Mi','Fa','Sol','La','Si','Do'];
export const FREQUENCIES=[261.6256,293.6648,329.6276,349.2282,391.9954,440,493.8833,523.2511];
export function shuffle(values,rng=Math.random){const a=[...values];for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
export function trailSequence(type,inverse=false,secondary=[]){let a=type==='letters'?[...LETTERS]:type==='numbers'?Array.from({length:20},(_,i)=>String(i+1)):secondary.flatMap((v,i)=>[String(i+1),v]);return inverse?a.reverse():a;}
// Uniform random rejection packing: do not maximize distances into a lattice.
export function trailLayout(count,width,height,rng=Math.random){
 const top=104,bottom=12,available=Math.max(40,height-top-bottom);if(!count)return {size:0,points:[]};
 let size=Math.min(74,Math.sqrt(width*available/count)*.60,width-16,available-16);
 for(let attempt=0;attempt<40;attempt++,size*=.93){
  const margin=size/2+6,points=[];
  for(let i=0;i<count;i++){
   let point=null;
   for(let sample=0;sample<1200;sample++){
    const p={x:margin+rng()*Math.max(0,width-2*margin),y:top+margin+rng()*Math.max(0,available-2*margin)};
    if(points.every(q=>Math.max(Math.abs(p.x-q.x),Math.abs(p.y-q.y))>=size+8&&Math.abs(p.x-q.x)>2&&Math.abs(p.y-q.y)>2)){point=p;break;}
   }
   if(!point)break;points.push(point);
  }
  if(points.length===count)return {size,points:shuffle(points,rng)};
 }
 throw new Error('Spazio insufficiente per gli stimoli');
}
export function nextTarget(current,rng=Math.random){if(rng()>=.35)return current;const others=['circle','square','triangle'].filter(x=>x!==current);return others[Math.floor(rng()*others.length)];}
// Exercise convention, not astronomical ephemerides: each season starts on day 21.
export function season(date){const m=date.getMonth(),d=date.getDate();return m<2||m===2&&d<21||m===11&&d>=21?'inverno':m<5||m===5&&d<21?'primavera':m<8||m===8&&d<21?'estate':'autunno';}
export function nextSeason(date){const y=date.getFullYear(),m=date.getMonth(),d=date.getDate(),today=Date.UTC(y,m,d);const boundaries=[[2,21,'primavera'],[5,21,'estate'],[8,21,'autunno'],[11,21,'inverno']];for(const year of [y,y+1])for(const [month,day,name] of boundaries){const value=Date.UTC(year,month,day);if(value>today)return {name,days:(value-today)/86400000,year,month,day};}}
export function temporalTasks(level,date,random=Math.random){if(level==='super-easy')return [];const tasks=[{title:'Metti le stagioni al contrario, iniziando dall’inverno',answer:[...SEASONS].reverse()},{title:'Metti i mesi al contrario, iniziando da dicembre',answer:[...MONTHS].reverse()}];const warmups=[{title:'Ripeti al contrario: lunedì, martedì, mercoledì',answer:['mercoledì','martedì','lunedì']},{title:'Parti da aprile e vai indietro di un mese alla volta fino a gennaio',answer:['aprile','marzo','febbraio','gennaio']},{title:'Parti dall’estate e torna indietro per tutte le stagioni',answer:['estate','primavera','inverno','autunno']},{title:'Parti da settembre e scegli un mese sì e uno no, andando indietro fino a marzo',answer:['settembre','luglio','maggio','marzo']},{title:'Riordina dal più breve al più lungo: anno, giorno, mese, settimana',answer:['giorno','settimana','mese','anno']},{title:'Ripeti al contrario: mattina, pomeriggio, sera',answer:['sera','pomeriggio','mattina']}];warmups.unshift(...tasks);const chosen=shuffle(warmups,random);tasks[0]=chosen[0];tasks[1]=chosen[1];if(level==='advanced'){tasks.push({title:'Parti da gennaio e scegli un mese sì e uno no',answer:MONTHS.filter((_,i)=>i%2===0)});tasks.push(holidayTask());const next=nextSeason(date);tasks.push({title:'Quanti giorni mancano all’inizio della prossima stagione: '+next.name+'?',answer:[String(next.days)],numeric:true,next});}return tasks;}
export function melody(length,keys=8,rng=Math.random){const phrase=[Math.floor(rng()*keys)];while(phrase.length<length){const last=phrase.at(-1);const step=[-2,-1,1,2][Math.floor(rng()*4)];phrase.push(Math.max(0,Math.min(keys-1,last+step)));}return phrase;}
export function extendMelody(phrase,keys=8,rng=Math.random){if(!phrase.length)return melody(1,keys,rng);const step=[-2,-1,1,2][Math.floor(rng()*4)];return [...phrase,Math.max(0,Math.min(keys-1,phrase.at(-1)+step))];}
export function cellFrequency(index){return FREQUENCIES[index%7]*2**Math.floor(index/7);}
