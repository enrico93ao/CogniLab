import {pathwaySummary} from './pathway-summary.mjs?v=clinical14';
import {exerciseById} from './exercise-catalog.mjs?v=history12';
import {groupKey} from './progress-model.mjs';
import {summarizeResults} from './care-model.mjs?v=history12';
const el=(tag,text,className)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(className)n.className=className;return n;};
const metrics={accuracy:{label:'Accuratezza',unit:'%',direction:1,field:'accuracyPct'},time:{label:'Tempo medio di risposta',unit:'ms',direction:-1,field:'responseTimeMs'},errors:{label:'Errori',unit:'errori',direction:-1,field:'errors'},score:{label:'Punteggio',field:'score'}};
function measure(r,key){const m=r.metrics||{},spec=metrics[key],value=m[spec.field];return typeof value==='number'&&Number.isFinite(value)?{value,unit:spec.unit||m.scoreUnit||'punti',direction:key==='score'?(m.scoreDirection==='lower'?-1:1):spec.direction}:null;}
const formatDate=value=>Number.isNaN(new Date(value).getTime())?'Data non disponibile':new Date(value).toLocaleDateString('it-IT',{day:'numeric',month:'short',year:'numeric'});
const settingLabels={'modalita':'Modalità','trail-type':'Sequenza','trail-order':'Ordine','trail-dynamic':'Stimoli in movimento','trail-bar-enabled':'Barra laterale','trail-bar-side':'Lato della barra','hint-toggle':'Aiuti','music-duration':'Durata in minuti','music-order':'Ordine','music-difficulty':'Difficoltà','orientation-level':'Livello','duration':'Durata','level':'Livello'};
const settingText=r=>Object.entries(r.settings||{}).filter(([key])=>key!=='stimulusVersion').map(([key,value])=>(settingLabels[key]||key.replace(/[-_]/g,' '))+': '+(typeof value==='boolean'?(value?'sì':'no'):value)).join(' · ');
function trialDetails(r){const m=r.metrics||{};if(m.oralAssessment==='not-assessed')return (m.listened??0)+' ascoltati · '+(m.practiced??0)+' prove con tentativo dichiarato · '+(m.assisted??0)+' con aiuto · correttezza non valutata';const parts=[];if(Number.isInteger(m.firstTry))parts.push(m.firstTry+' al primo tentativo');if(Number.isInteger(m.assisted))parts.push(m.assisted+' con aiuto');if(Number.isInteger(m.replays))parts.push(m.replays+' riascolti');return parts.join(' · ')||'—';}
export function createProgressView(host,{title='I miei progressi'}={}){
 host.classList.add('care-progress','care-card');
 const heading=el('div',undefined,'care-section-heading');heading.append(el('div','RIEPILOGO DEL PERCORSO','care-eyebrow'),el('h2',title));host.append(heading);
 const description=el('p','Confronta lo stesso esercizio con le stesse impostazioni. I dati descrivono le prove svolte e non costituiscono una valutazione clinica.','care-muted');host.append(description);
 const status=el('p','Caricamento dei risultati…','care-load-status');status.setAttribute('role','status');host.append(status);
 const stats=el('div',undefined,'care-stats');host.append(stats);
 const overview=el('section',undefined,'care-pathway-overview');overview.setAttribute('aria-label','Riepilogo del percorso');host.append(overview);
 const areas=el('section',undefined,'care-area-overview');areas.setAttribute('aria-label','Andamento per area cognitiva');host.append(areas);
 const filters=el('div',undefined,'care-filters');host.append(filters);
 const group=el('select'),metric=el('select'),period=el('select');
 for(const [key,spec] of Object.entries(metrics)){const option=el('option',spec.label);option.value=key;metric.append(option);}
 for(const [value,label] of [['all','Tutto lo storico'],['30','Ultimi 30 giorni'],['90','Ultimi 90 giorni']]){const o=el('option',label);o.value=value;period.append(o);}
 for(const [label,select] of [['Esercizio e impostazioni',group],['Indicatore',metric],['Periodo',period]]){const field=el('label',label);field.append(select);filters.append(field);}
 const settings=el('p',undefined,'care-settings'),trend=el('p',undefined,'care-trend'),chart=el('div',undefined,'care-chart');chart.setAttribute('aria-live','polite');host.append(settings,trend,chart);
 const details=el('details',undefined,'care-history');details.append(el('summary','Storico delle prove'));const scroll=el('div',undefined,'care-table-scroll'),table=el('table'),thead=el('thead'),tr=el('tr');
 for(const text of ['Data','Esercizio','Accuratezza','Errori','Durata','Stato','Dettagli della prova']){const th=el('th',text);th.scope='col';tr.append(th);}thead.append(tr);const tbody=el('tbody');table.append(thead,tbody);scroll.append(table);details.append(scroll);host.append(details);
 const detailPanel=el('details',undefined,'care-progress-details');detailPanel.append(el('summary','Cambia esercizio, indicatore o consulta lo storico'));for(const n of [description,filters,settings,details])detailPanel.append(n);host.append(detailPanel);
 const graphic=el('section',undefined,'care-visible-graphic'),graphicTitle=el('h3','Andamento nel tempo'),graphicCaption=el('p',undefined,'care-muted');graphic.append(graphicTitle,graphicCaption,trend,chart);host.insertBefore(graphic,areas);
 const changeView=el('button','Scegli esercizio e indicatore','care-change-view');changeView.type='button';changeView.onclick=()=>{detailPanel.open=true;group.focus();};graphic.append(changeView);

 let results=[],context={};
 function draw(){
  const selected=results.filter(r=>r.status==='completed'&&groupKey(r)===group.value),latest=selected.at(-1);
  graphic.hidden=!results.length;changeView.hidden=!group.options.length;graphicCaption.textContent=latest?(latest.title+' · '+metrics[metric.value].label+' · '+(group.selectedOptions[0]?.textContent.split(' · ').slice(1).join(' · ')||'stesse impostazioni')):'';
  settings.textContent=latest?'Impostazioni: '+(settingText(latest)||'predefinite'):'';
  const cutoff=period.value==='all'?-Infinity:Date.now()-Number(period.value)*86400000;
  let series=selected.filter(r=>new Date(r.finishedAt).getTime()>=cutoff&&measure(r,metric.value));
  const last=series.at(-1),unit=last?measure(last,metric.value).unit:'',direction=last?measure(last,metric.value).direction:1;
  series=series.filter(r=>{const m=measure(r,metric.value);return m.unit===unit&&m.direction===direction;}).slice(-40);
  chart.replaceChildren();trend.className='care-trend';
  if(latest?.metrics?.oralAssessment==='not-assessed'){const m=latest.metrics;trend.textContent='Ultima prova: '+(m.listened??0)+' stimoli ascoltati · '+(m.practiced??0)+' prove con tentativo dichiarato · '+(m.assisted??0)+' con aiuto. La correttezza della produzione orale o dei movimenti non è stata valutata; non viene calcolato un andamento di accuratezza.';return;}
  if(series.length<2){trend.textContent=series.length?'Primo dato disponibile: '+measure(series[0],metric.value).value.toLocaleString('it-IT')+' '+unit+'. Il grafico comparirà dalla seconda prova confrontabile.':'Nessun dato disponibile per questi filtri. Gli indicatori non misurati restano vuoti.';return;}
  const values=series.map(r=>measure(r,metric.value).value),delta=values.at(-1)-values[0],positive=delta*direction>0;
  trend.classList.add(delta===0?'stable':positive?'positive':'negative');
  trend.textContent=(delta===0?'→ Stabile':positive?'↗ Andamento positivo':'↘ Andamento negativo')+' · '+(delta>0?'+':'')+Number(delta.toFixed(2)).toLocaleString('it-IT')+' '+(unit==='%'?'punti percentuali':unit)+' tra la prima e l’ultima delle '+series.length+' prove mostrate.';
  const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 760 260');svg.setAttribute('role','img');const title=document.createElementNS(ns,'title');title.textContent=metrics[metric.value].label+': '+trend.textContent;svg.append(title);
  const add=(tag,attrs,text)=>{const node=document.createElementNS(ns,tag);for(const [key,v] of Object.entries(attrs))node.setAttribute(key,v);if(text!==undefined)node.textContent=text;svg.append(node);return node;};
  let min=unit==='%'?0:Math.min(...values),max=unit==='%'?100:Math.max(...values);if(max===min){min=Math.max(0,min-1);max+=1;}
  for(let i=0;i<4;i++){const y=28+i*58;add('line',{x1:70,x2:730,y1:y,y2:y,stroke:'#e3ecef'});add('text',{x:60,y:y+4,'text-anchor':'end',fill:'#627684','font-size':12},Number((max-i*(max-min)/3).toFixed(1)).toLocaleString('it-IT'));}
  // Horizontal position follows real elapsed time, not a fabricated daily average.
  const firstTime=new Date(series[0].finishedAt).getTime(),lastTime=new Date(series.at(-1).finishedAt).getTime();
  const points=series.map((r,i)=>({x:70+(lastTime===firstTime?i/(series.length-1):(new Date(r.finishedAt).getTime()-firstTime)/(lastTime-firstTime))*660,y:202-(values[i]-min)/(max-min)*174}));
  add('polyline',{points:points.map(p=>p.x+','+p.y).join(' '),fill:'none',stroke:'#0b837f','stroke-width':3,'stroke-linejoin':'round'});
  points.forEach((p,i)=>{const dot=add('circle',{cx:p.x,cy:p.y,r:5,fill:'#0b837f',stroke:'white','stroke-width':2});const t=document.createElementNS(ns,'title');t.textContent=formatDate(series[i].finishedAt)+': '+values[i]+' '+unit;dot.append(t);});
  add('text',{x:70,y:240,fill:'#627684','font-size':12},formatDate(series[0].finishedAt));add('text',{x:730,y:240,'text-anchor':'end',fill:'#627684','font-size':12},formatDate(series.at(-1).finishedAt));chart.append(svg);
  const accessible=el('details',undefined,'care-chart-values');accessible.append(el('summary','Leggi i valori del grafico'));const list=el('ol');series.forEach((r,i)=>list.append(el('li',formatDate(r.finishedAt)+': '+values[i].toLocaleString('it-IT')+' '+unit)));accessible.append(list);chart.append(accessible);
 }
 for(const select of [group,metric,period])select.onchange=draw;
 function trendBar(counts){const bar=el('div',undefined,'care-area-bar');const total=counts.up+counts.same+counts.down;bar.setAttribute('aria-hidden','true');for(const key of ['up','same','down'])if(counts[key]){const n=el('span',undefined,key);n.style.width=(counts[key]/total*100)+'%';bar.append(n);}return bar;}
 function renderAreas(summary){
  const counts=summary.trends,total=counts.up+counts.same+counts.down;overview.replaceChildren(el('h3','Il percorso a colpo d’occhio'));
  const line=el('p',total?total+' configurazioni confrontabili': 'Servono almeno due prove con le stesse impostazioni','care-pathway-headline');overview.append(line);
  if(total){overview.append(trendBar(counts));const legend=el('div',undefined,'care-trend-legend');for(const [key,label] of [['up','In aumento'],['same','Stabili'],['down','In diminuzione']])legend.append(el('span',counts[key]+' '+label,key));overview.append(legend);}
  overview.append(el('p','Confronto fra le ultime due accuratezze dello stesso esercizio e configurazione. Non è un punteggio clinico complessivo.','care-muted'));
  if(summary.completedSessions!==null&&summary.sessionCount>summary.completedSessions)overview.append(el('p',summary.sessionCount+' sessioni con attività salvate; '+summary.completedSessions+' risultano completate.','care-muted'));
  if(summary.lastActivity)overview.append(el('p','Ultimo esercizio completato: '+formatDate(summary.lastActivity),'care-last-activity'));
  areas.replaceChildren(el('h3','Aree cognitive coinvolte'));
  if(!summary.areas.length){areas.append(el('p','Le aree compariranno dopo il primo esercizio completato.','care-muted'));return;}
  const grid=el('div',undefined,'care-area-grid');
  window.CogniLabPatients?.renderDistribution(areas,summary.areas,name=>{for(const tile of grid.children)tile.hidden=Boolean(name)&&tile.dataset.area!==name;if(name){const keys=summary.areas.find(a=>a.name===name)?.keys||[];const match=[...group.options].reverse().find(o=>keys.includes(o.value));if(match){group.value=match.value;metric.value='accuracy';draw();}}});areas.append(grid);
  for(const area of summary.areas){
   const tile=el('article',undefined,'care-area-tile');tile.dataset.area=area.name;tile.append(el('h4',area.name),el('strong',String(area.exercises),'care-area-total'),el('p',area.exercises===1?'esercizio completato':'esercizi completati','care-muted'));
   const total=area.up+area.same+area.down;
   if(total){tile.append(trendBar(area));const legend=el('div',undefined,'care-trend-legend');for(const [key,label] of [['up','in aumento'],['same','stabili'],['down','in diminuzione']])if(area[key])legend.append(el('span',area[key]+' '+label,key));tile.append(legend);}
   else tile.append(el('p','Andamento ancora da confrontare','care-muted'));
   if(area.pending)tile.append(el('p',area.pending+' configurazioni senza confronto di accuratezza.','care-muted'));
   const comparable=area.keys.map(key=>results.filter(r=>r.status==='completed'&&groupKey(r)===key&&r.metrics?.oralAssessment!=='not-assessed'&&typeof r.metrics?.accuracyPct==='number'&&Number.isFinite(r.metrics.accuracyPct)&&r.metrics.accuracyPct>=0&&r.metrics.accuracyPct<=100&&!Number.isNaN(Date.parse(r.finishedAt)))).filter(rows=>rows.length>=2&&Date.parse(rows.at(-2).finishedAt)<Date.parse(rows.at(-1).finishedAt)).sort((a,b)=>Date.parse(b.at(-1).finishedAt)-Date.parse(a.at(-1).finishedAt))[0];
   if(comparable){const rows=comparable.slice(-8),values=rows.map(r=>r.metrics.accuracyPct),ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.classList.add('care-area-spark');svg.setAttribute('viewBox','0 0 260 88');svg.setAttribute('role','img');const caption=document.createElementNS(ns,'title');caption.textContent=rows.at(-1).title+': accuratezza delle ultime '+rows.length+' prove, '+values.join(', ')+' per cento';svg.append(caption);const line=document.createElementNS(ns,'polyline');line.setAttribute('points',values.map((v,i)=>(10+i/(values.length-1)*240)+','+(76-v*.64)).join(' '));line.setAttribute('fill','none');line.setAttribute('stroke','currentColor');line.setAttribute('stroke-width','4');line.setAttribute('stroke-linecap','round');line.setAttribute('stroke-linejoin','round');svg.append(line);tile.append(svg,el('p',rows.at(-1).title+' · ultime '+rows.length+' prove con le stesse impostazioni','care-area-example'));}
   const open=el('button','Esplora '+area.name);open.type='button';open.onclick=()=>{const match=[...group.options].find(o=>area.keys.includes(o.value));if(match){group.value=match.value;metric.value='accuracy';period.value='all';draw();detailPanel.open=true;group.focus();}};tile.append(open);grid.append(tile);
  }
 }
 function render(source){
  const summary=pathwaySummary(source,context);results=summary.results;status.textContent=results.length?'Riepilogo dei risultati salvati.':'Nessuna attività ancora salvata per questa selezione.';
  renderAreas(summary);
  stats.replaceChildren();for(const [value,label] of [[summary.exercises,'Esercizi completati'],[summary.completedSessions??summary.sessionCount,summary.completedSessions===null?'Sessioni con attività':'Sessioni completate'],[summary.areas.length,'Aree cognitive'],[summary.minutes,'Minuti di attività']]){const tile=el('div',undefined,'care-stat');tile.append(el('strong',String(value)),el('span',label));stats.append(tile);}
  const previous=group.value,groups=new Map();for(const r of results.filter(r=>r.status==='completed'))groups.set(groupKey(r),r);group.replaceChildren();const versions=new Map();
  for(const [key,r] of groups){const number=(versions.get(r.exerciseId)||0)+1;versions.set(r.exerciseId,number);const option=el('option',r.title+' · configurazione '+number);option.value=key;group.append(option);}if(groups.has(previous))group.value=previous;else if(groups.size){const comparable=[...groups.keys()].filter(key=>results.filter(r=>r.status==='completed'&&groupKey(r)===key&&r.metrics?.oralAssessment!=='not-assessed'&&measure(r,metric.value)).length>=2);group.value=comparable.at(-1)||[...groups.keys()].at(-1);}filters.hidden=!groups.size;
  tbody.replaceChildren();for(const r of [...results].reverse().slice(0,100)){const row=el('tr'),accuracy=measure(r,'accuracy'),errors=measure(r,'errors');for(const content of [formatDate(r.finishedAt),r.title,accuracy?accuracy.value+'%':'—',errors?String(errors.value):'—',Number.isFinite(r.durationMs)?Math.round(r.durationMs/1000)+' s':'—',r.status==='completed'?'Completato':'Interrotto',trialDetails(r)])row.append(el('td',content));if(r.metrics?.practiceLog?.length){const disclosure=el('details');disclosure.append(el('summary','Mostra gli stimoli'));const list=el('ol');for(const item of r.metrics.practiceLog){list.append(el('li',(item.label||item.stimulusId)+' · '+(item.outcome==='practiced'?'tentativo dichiarato':item.outcome==='unfinished'?'non concluso':'passato')+' · '+item.attempts+' tentativi'+(item.help?' · con aiuto':'')));}disclosure.append(list);row.lastElementChild.append(disclosure);}tbody.append(row);}
  if(!results.length){const row=el('tr'),cell=el('td','Nessuna prova salvata.');cell.colSpan=7;row.append(cell);tbody.append(row);}draw();
 }
 return {render,setContext:value=>{context=value||{};},setStatus:message=>{status.textContent=message;},setTitle:value=>{if(heading.querySelector('h2').textContent!==value)detailPanel.open=false;heading.querySelector('h2').textContent=value;}};
}
