/* Patient workspace enhancements. No storage, account linking or clinical scoring. */
(() => {
 'use strict';
 let instance=0;
 const node=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
 const button=(text,fn,cls)=>{const b=node('button',text,cls);b.type='button';b.onclick=fn;return b;};
 const dayKey=date=>date.getFullYear()+'-'+String(date.getMonth()+1).padStart(2,'0')+'-'+String(date.getDate()).padStart(2,'0');
 const validDay=value=>typeof value==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(value)&&Number.isFinite(Date.parse(value+'T12:00:00Z'))&&new Date(value+'T12:00:00Z').toISOString().slice(0,10)===value;
 const readable=value=>new Date(value+'T12:00:00').toLocaleDateString('it-IT',{day:'numeric',month:'long',year:'numeric'});
 function tabControls(nav,panels,labels,onChange=()=>{}){
  const id='patient-tabs-'+(++instance),buttons={};nav.setAttribute('role','tablist');
  const keys=Object.keys(panels);
  function activate(key,focus=false){if(!panels[key])return;for(const k of keys){panels[k].hidden=k!==key;buttons[k].setAttribute('aria-selected',String(k===key));buttons[k].tabIndex=k===key?0:-1;}onChange(key);if(focus)buttons[key].focus();}
  for(const key of keys){const b=button(labels[key],()=>activate(key));b.id=id+'-'+key;panels[key].id=panels[key].id||id+'-panel-'+key;b.setAttribute('role','tab');b.setAttribute('aria-controls',panels[key].id);panels[key].setAttribute('role','tabpanel');panels[key].setAttribute('aria-labelledby',b.id);buttons[key]=b;nav.append(b);b.onkeydown=e=>{if(!['ArrowDown','ArrowUp','ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const i=keys.indexOf(key),next=e.key==='Home'?0:e.key==='End'?keys.length-1:(i+(['ArrowRight','ArrowDown'].includes(e.key)?1:-1)+keys.length)%keys.length;activate(keys[next],true);};}
  activate(keys[0]);return {activate,buttons};
 }
 function calendarRows(programs,progress){
  const rows=[];
  for(const p of programs||[]){if(p.status==='archived')continue;const sessions=progress(p,p.sessions).sessions,used=new Set();for(const [index,date] of (p.schedule||[]).entries()){
   if(!validDay(date))continue;
   const session=sessions.find(s=>s.scheduledDate===date&&!used.has(s.id));if(session)used.add(session.id);
   rows.push({date,programId:p.id,program:p.name,index:index+1,state:session?.progress.complete?(session.progress.skipped?'Conclusa con esercizi saltati':'Completata'):session?'Da riprendere':'Programmata'});
  }}return rows.sort((a,b)=>a.date.localeCompare(b.date)||a.program.localeCompare(b.program)||a.index-b.index);
 }
 function createCalendar(host,{progress,onProgram=()=>{}}){
  host.classList.add('patient-calendar');const title=node('h2','Calendario delle sessioni'),note=node('p','Date previste dai programmi attivi. Una data trascorsa non indica, da sola, che la sessione non sia stata svolta.','care-muted');
  const tools=node('div',undefined,'patient-calendar-tools'),monthTitle=node('h3'),grid=node('div',undefined,'patient-month'),agenda=node('div',undefined,'patient-agenda');monthTitle.setAttribute('aria-live','polite');
  let rows=[],month=new Date(),view='calendar';month.setDate(1);
  const previous=button('←',()=>move(-1)),next=button('→',()=>move(1)),today=button('Questo mese',()=>{month=new Date();month.setDate(1);draw();}),toggle=button('Mostra elenco',()=>{view=view==='calendar'?'list':'calendar';draw();});previous.setAttribute('aria-label','Mese precedente');next.setAttribute('aria-label','Mese successivo');tools.append(previous,monthTitle,next,today,toggle);host.append(title,note,tools,grid,agenda);
  function move(delta){month=new Date(month.getFullYear(),month.getMonth()+delta,1);draw();}
  function entry(row){const item=node('article',undefined,'patient-calendar-entry');item.append(node('strong',row.program),node('span','Sessione '+row.index+' · '+row.state),button('Vedi programma',()=>onProgram(row.programId)));return item;}
  function draw(){
   const year=month.getFullYear(),m=month.getMonth(),prefix=year+'-'+String(m+1).padStart(2,'0');const visible=rows.filter(r=>r.date.startsWith(prefix));monthTitle.textContent=month.toLocaleDateString('it-IT',{month:'long',year:'numeric'});toggle.textContent=view==='calendar'?'Mostra elenco':'Mostra calendario';grid.hidden=view!=='calendar';grid.replaceChildren();agenda.replaceChildren();
   for(const name of ['Lun','Mar','Mer','Gio','Ven','Sab','Dom'])grid.append(node('div',name,'patient-weekday'));
   const offset=(new Date(year,m,1).getDay()+6)%7,days=new Date(year,m+1,0).getDate();for(let i=0;i<offset;i++){const blank=node('div',undefined,'patient-day blank');blank.setAttribute('aria-hidden','true');grid.append(blank);}
   for(let d=1;d<=days;d++){const date=dayKey(new Date(year,m,d)),cell=node('div',undefined,'patient-day');const number=node('span',String(d),'patient-day-number');if(date===dayKey(new Date()))number.setAttribute('aria-current','date');cell.append(number);for(const row of visible.filter(r=>r.date===date)){const b=button(row.program+' · '+row.state,()=>onProgram(row.programId),'patient-day-event');b.setAttribute('aria-label',readable(date)+' · '+row.program+' · sessione '+row.index+' · '+row.state);cell.append(b);}grid.append(cell);}
   agenda.classList.toggle('patient-agenda-with-grid',view==='calendar');
   if(!rows.length)agenda.append(node('p','Nessuna data programmata per il paziente selezionato.','care-empty'));else if(!visible.length)agenda.append(node('p','Nessuna sessione prevista in questo mese.','care-empty'));else{agenda.append(node('h3','Sessioni di '+month.toLocaleDateString('it-IT',{month:'long',year:'numeric'})));for(const date of [...new Set(visible.map(r=>r.date))]){const group=node('section');group.append(node('h4',readable(date)));for(const row of visible.filter(r=>r.date===date))group.append(entry(row));agenda.append(group);}}
  }
  draw();return {set(programs){rows=calendarRows(programs,progress);const today=dayKey(new Date()),target=rows.find(r=>r.date>=today)?.date||rows.at(-1)?.date;month=target?new Date(target+'T12:00:00'):new Date();month.setDate(1);draw();},clear(){rows=[];month=new Date();month.setDate(1);draw();}};
 }
 function mountWorkspace(host,{roster,summary,programs,management,progress}){
  const shell=node('div',undefined,'patient-workspace'),side=node('aside',undefined,'patient-sidebar'),main=node('div',undefined,'patient-main'),nav=node('nav',undefined,'patient-section-nav');nav.setAttribute('aria-label','Scheda del paziente');nav.setAttribute('aria-orientation','vertical');
  const identity=node('header',undefined,'patient-identity'),name=node('h2','Seleziona un paziente'),caption=node('p','Il percorso rimane distinto dalle sessioni in studio.');const add=button('Prepara programma',()=>openBuilder(),'primary');add.disabled=true;const identityText=node('div');identityText.append(node('p','GESTIONE PAZIENTI','care-eyebrow'),name,caption);identity.append(identityText,add);
  const summaryPanel=node('section'),empty=node('p','Scegli un paziente dall’elenco per consultare il riepilogo.','care-empty');summaryPanel.append(empty,summary);const calendarPanel=node('section',undefined,'care-card'),managementPanel=node('section',undefined,'care-card');managementPanel.append(node('h2','Anagrafica e collegamenti'),management);management.open=true;
  side.append(roster,nav);main.append(identity,summaryPanel,programs,calendarPanel,managementPanel);shell.append(side,main);host.append(shell);
  const tabs=tabControls(nav,{summary:summaryPanel,programs,calendar:calendarPanel,management:managementPanel},{summary:'Riepilogo',programs:'Programmi',calendar:'Calendario',management:'Anagrafica'});
  const calendar=createCalendar(calendarPanel,{progress,onProgram:id=>{tabs.activate('programs');const card=[...programs.querySelectorAll('[data-program-id]')].find(n=>n.dataset.programId===id);if(card){const fold=card.closest('details');if(fold)fold.open=true;card.scrollIntoView?.({block:'start'});}}});
  function openBuilder(){tabs.activate('programs');const editor=programs.querySelector('.care-builder');if(editor){editor.open=true;editor.querySelector('input')?.focus();}}
  return {openBuilder,failed(message){empty.hidden=false;empty.textContent='Percorso non disponibile. '+message;add.disabled=true;calendar.clear();},reset(record){name.textContent=record?.name||'Seleziona un paziente';caption.textContent=record?'Verifica del collegamento…':'Il percorso rimane distinto dalle sessioni in studio.';add.disabled=true;empty.hidden=false;empty.textContent=record?'Caricamento del percorso…':'Scegli un paziente dall’elenco per consultare il riepilogo.';calendar.clear();tabs.activate('summary');},set(record,data){name.textContent=record.name;caption.textContent=data.accepted?'Account collegato · programmi e risultati da remoto':'Collegamento non attivo';add.disabled=!data.accepted;empty.hidden=data.accepted;empty.textContent='Il collegamento deve essere attivo per consultare programmi e risultati.';calendar.set(data.accepted?data.programs:[]);}};
 }
 function mountWizard(form,{blocks,validate,review,submit}){
  form.noValidate=true;const wrap=node('div',undefined,'patient-wizard'),nav=node('nav',undefined,'patient-step-nav'),content=node('div',undefined,'patient-step-content'),feedback=node('p',undefined,'patient-step-error'),footer=node('div',undefined,'patient-step-actions');nav.setAttribute('aria-label','Preparazione del programma');feedback.setAttribute('role','alert');
  const labels=['Programma','Esercizi','Impostazioni','Calendario','Riepilogo e invio'],descriptions=['Definisci il titolo, il numero di sessioni e le indicazioni.','Scegli le attività dal catalogo.','Ordina le prove, imposta le ripetizioni e salva ogni configurazione.','Indica una data per ciascuna sessione.','Controlla il programma prima di assegnarlo al paziente.'];let active=0;
  const panels=labels.map((label,i)=>{const section=node('section',undefined,'patient-step-panel'),heading=node('h3',(i+1)+'. '+label);section.append(heading,node('p',descriptions[i],'care-muted'),...(blocks[i]||[]));content.append(section);return section;});
  const reviewHost=node('div',undefined,'patient-program-review');panels[4].append(reviewHost,submit);
  const steps=labels.map((label,i)=>{const b=button((i+1)+'. '+label,()=>go(i));nav.append(b);return b;});
  const back=button('← Indietro',()=>show(active-1)),forward=button('Continua →',()=>go(active+1),'primary');footer.append(back,forward);content.append(feedback,footer);wrap.append(nav,content);form.prepend(wrap);
  function show(index,focus=true){active=index;feedback.textContent='';panels.forEach((p,i)=>{p.hidden=i!==active;steps[i].setAttribute('aria-current',i===active?'step':'false');});back.hidden=active===0;forward.hidden=active===4;if(active===4){reviewHost.replaceChildren();review(reviewHost);}if(focus){panels[active].querySelector('h3').tabIndex=-1;panels[active].querySelector('h3').focus();}}
  function invalid(i){const error=validate(i);if(!error)return false;show(i,false);feedback.textContent=typeof error==='string'?error:error.message;error.field?.focus();return true;}
  function go(index){if(index<0||index>4)return;if(index>active)for(let i=0;i<index;i++)if(invalid(i))return;show(index);}
  form.addEventListener('submit',event=>{if(submit.disabled){event.preventDefault();event.stopImmediatePropagation();return;}for(let i=0;i<4;i++)if(invalid(i)){event.preventDefault();event.stopImmediatePropagation();return;}if(active!==4){event.preventDefault();event.stopImmediatePropagation();show(4);}},true);
  show(0,false);return {refresh(){if(active===4){reviewHost.replaceChildren();review(reviewHost);}}};
 }
 function renderDistribution(host,areas,onArea){
  const total=areas.reduce((n,a)=>n+a.exercises,0);if(!total)return;
  const palette=['#1760f2','#00845d','#ba6800','#8452cb','#c83d67','#007c9b','#536681'];const wrap=node('section',undefined,'patient-area-distribution'),text=node('div');text.append(node('h4','Come si distribuiscono le attività'),node('p','Prove completate per area principale di catalogo. La distribuzione riguarda le attività svolte, non i punteggi.','care-muted'));
  const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 220 220');svg.setAttribute('role','img');const title=document.createElementNS(ns,'title');title.textContent=areas.map(a=>a.name+': '+a.exercises+' prove').join('; ');svg.append(title);let offset=0;const circumference=2*Math.PI*76;
  areas.forEach((area,i)=>{const length=area.exercises/total*circumference,circle=document.createElementNS(ns,'circle');for(const [key,value] of Object.entries({cx:110,cy:110,r:76,fill:'none',stroke:palette[i%palette.length],'stroke-width':28,'stroke-dasharray':length+' '+(circumference-length),'stroke-dashoffset':-offset,transform:'rotate(-90 110 110)'}))circle.setAttribute(key,value);offset+=length;svg.append(circle);});
  for(const [value,y,size] of [[String(total),108,32],['prove completate',133,12]]){const t=document.createElementNS(ns,'text');t.setAttribute('x','110');t.setAttribute('y',y);t.setAttribute('text-anchor','middle');t.setAttribute('font-size',size);t.setAttribute('fill','#193d4a');t.textContent=value;svg.append(t);}
  const legend=node('div',undefined,'patient-area-legend'),buttons=[];const select=name=>{buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.area===name)));onArea(name);};const all=button('Tutte le aree',()=>select(''));all.dataset.area='';all.setAttribute('aria-pressed','true');buttons.push(all);legend.append(all);
  areas.forEach((a,i)=>{const b=button(a.name+' · '+a.exercises+' prove · '+(a.exercises/total*100).toLocaleString('it-IT',{maximumFractionDigits:1})+'%',()=>select(a.name));b.dataset.area=a.name;b.style.setProperty('--area-color',palette[i%palette.length]);b.setAttribute('aria-pressed','false');buttons.push(b);legend.append(b);});text.append(legend);wrap.append(svg,text);host.append(wrap);
 }
 function publicGuide(){const root=document.querySelector('[data-patient-guide]');if(!root)return;const nav=root.querySelector('nav'),panels={},labels={};for(const section of root.querySelectorAll('[data-guide-step]')){panels[section.dataset.guideStep]=section;labels[section.dataset.guideStep]=section.dataset.guideLabel;}nav.setAttribute('aria-orientation','vertical');tabControls(nav,panels,labels);}
 window.CogniLabPatients={mountWorkspace,mountWizard,renderDistribution,calendarRows,validDay,publicGuide};
 publicGuide();
})();
