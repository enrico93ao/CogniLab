import {MONTHS,SEASONS,season,temporalTasks,shuffle} from './training-model.mjs?v=language23';
const el=id=>document.getElementById(id);const taskClock=new window.CogniLabTaskClock();
const labels={weekday:'Giorno della settimana',day:'Giorno',month:'Mese',year:'Anno',season:'Stagione'};
const weekdays=['domenica','lunedì','martedì','mercoledì','giovedì','venerdì','sabato'];
let running=false,level,date,step=0,questions=[],position=0,numericErrors=0,attempts=0,correct=0,errors=0,selected=[],holidayChoices=[],useHint=false,advanceTimer=null;
const today=new Date();el('orientation-date').value=[today.getFullYear(),String(today.getMonth()+1).padStart(2,'0'),String(today.getDate()).padStart(2,'0')].join('-');
function show(id){for(const name of ['setup','orientation-game','orientation-results'])el(name).hidden=name!==id;}
function normalize(value){return String(value).trim().toLocaleLowerCase('it-IT');}
function button(text,handler){const b=document.createElement('button');b.type='button';b.textContent=text;b.onclick=()=>handler(b);return b;}
function options(answer,pool){const count=level==='super-easy'?1:level==='advanced'?4:3;return shuffle([answer,...shuffle([...new Set(pool)].filter(v=>normalize(v)!==normalize(answer))).slice(0,count-1)]);}
function makeQuestions(){
 const answers={weekday:weekdays[date.getDay()],day:String(date.getDate()),month:MONTHS[date.getMonth()],year:String(date.getFullYear()),season:season(date)};
 const fields=level==='super-easy'?['weekday','day','month','year']:Object.keys(answers);
 const temporal={title:'Completa i box con la data di riferimento',answer:fields.map(k=>answers[k]),labels:fields.map(k=>labels[k]),pools:fields.map(k=>k==='weekday'?weekdays:k==='day'?Array.from({length:31},(_,i)=>String(i+1)):k==='month'?MONTHS:k==='year'?Array.from({length:9},(_,i)=>String(date.getFullYear()-4+i)):SEASONS)};
 return [temporal,...temporalTasks(level,date)];
}
el('orientation-form').onsubmit=event=>{
 event.preventDefault();if(!event.currentTarget.reportValidity())return;
 const [y,m,d]=el('orientation-date').value.split('-').map(Number);date=new Date(y,m-1,d,12);level=el('orientation-level').value;useHint=level==='super-easy';
 step=0;attempts=correct=errors=0;questions=makeQuestions();taskClock.reset();running=true;window.CogniLabRun.begin(level);show('orientation-game');startQuestion();
};
function startQuestion(){if(advanceTimer!==null)taskClock.clearTimeout(advanceTimer);advanceTimer=null;window.scrollTo(0,0);numericErrors=0;position=0;selected=[];holidayChoices=questions[step]?.kind==='holidays'?shuffle([...questions[step].answer]):[];el('orientation-status').textContent='';render();}
function render(){
 if(!running)return;const q=questions[step];el('orientation-game').dataset.taskKind=q.kind||(q.labels?'date':'sequence');el('orientation-game').dataset.numeric=String(!!q.numeric);el('orientation-title').textContent=q.title;el('orientation-step').textContent='Attività '+(step+1)+' di '+questions.length;
 const help=el('orientation-hint');help.hidden=!useHint||level==='base';help.textContent=useHint?'Aiuto: '+(q.labels||q.answer.length<=6?q.answer.join(' → '):q.answer.slice(0,3).join(' → ')+' … '+q.answer.at(-1)):'';
 const hintButton=el('orientation-hint-toggle');hintButton.hidden=level!=='super-easy';hintButton.textContent=useHint?'Nascondi aiuto':'Mostra aiuto';
 el('orientation-calendar').textContent=q.note|| (q.numeric?'Convenzione dell’esercizio: stagioni dal 21 del mese. Prossimo inizio: '+String(q.next.day)+'/'+String(q.next.month+1)+'/'+q.next.year+'.':'Convenzione dell’esercizio: primavera dal 21 marzo, estate dal 21 giugno, autunno dal 21 settembre, inverno dal 21 dicembre.');
 const slots=el('orientation-slots');slots.hidden=!!q.numeric;slots.dataset.kind=q.kind||(q.labels?'date':'sequence');slots.replaceChildren();q.answer.forEach((answer,index)=>{const slot=document.createElement('div');slot.className='suite-slot'+(index<position?' filled':index===position?' active':'');const caption=document.createElement('span');caption.textContent=q.labels?.[index]||'Passaggio '+(index+1);const value=document.createElement('strong');value.textContent=selected[index]||(q.labels?'Scegli':index===position?'?':'·');slot.append(caption,value);slots.append(slot);});
 const choices=el('orientation-choices');choices.hidden=!!q.numeric;choices.replaceChildren();el('orientation-next').hidden=true;
 const numeric=el('orientation-number-form');numeric.hidden=!q.numeric||position===q.answer.length;
 if(position===q.answer.length){if(advanceTimer!==null)taskClock.clearTimeout(advanceTimer);advanceTimer=taskClock.setTimeout(advance,900);return;}
 if(q.numeric){el('orientation-number').value='';return;}
 let values;
 values=q.pools?options(q.answer[position],q.pools[position]):q.kind==='holidays'?holidayChoices.filter(v=>!selected.includes(v)):level==='advanced'?options(q.answer[position],q.answer):shuffle([...q.answer].filter(v=>!selected.includes(v)));
 choices.dataset.count=String(values.length);choices.style.setProperty('--orientation-columns',String(Math.min(4,values.length)));slots.style.setProperty('--orientation-slots',String(q.answer.length));
 for(const value of values)choices.append(button(value,b=>choose(value,b)));
}
function choose(value,b){
 if(!running||taskClock.paused)return;const q=questions[step];if(position>=q.answer.length)return;attempts++;
 if(normalize(value)!==normalize(q.answer[position])){errors++;window.CogniLabAudio?.feedback(false);if(q.numeric)numericErrors++;el('orientation-status').textContent=q.numeric&&numericErrors>=4?'La risposta è '+q.next.days+' giorni. Inserisci questo numero per continuare.':q.numeric&&numericErrors>=2?'Suggerimento: conta i giorni che restano nel mese di partenza, aggiungi i giorni dei mesi intermedi e infine quelli del mese di arrivo fino al '+q.next.day+'. Usa il calendario dal '+date.getDate()+'/'+(date.getMonth()+1)+' al '+q.next.day+'/'+(q.next.month+1)+'.':'Riprova: il box evidenziato aspetta un’altra risposta.';b?.classList.add('wrong');return;}
 correct++;window.CogniLabAudio?.feedback(true);selected.push(String(value));position++;el('orientation-status').textContent=position===q.answer.length?'Attività completata. Passiamo alla prossima.':'Corretto. Completa il prossimo box.';render();
}
el('orientation-number-form').onsubmit=event=>{event.preventDefault();if(event.currentTarget.reportValidity())choose(String(Number(el('orientation-number').value)));};
el('orientation-hint-toggle').onclick=()=>{useHint=!useHint;render();};
function advance(){advanceTimer=null;if(position!==questions[step].answer.length)return;step++;if(step===questions.length)finish();else startQuestion();}
el('orientation-next').onclick=advance;
el('orientation-number').addEventListener('input',()=>{const input=el('orientation-number');if(running&&!taskClock.paused&&input.value.trim()!==''&&Number(input.value)===Number(questions[step].answer[position]))choose(String(Number(input.value)));});
function finish(){if(!running)return;running=false;taskClock.cancelAll();show('orientation-results');el('orientation-report').textContent=correct+' risposte corrette · '+errors+' errori · '+step+' attività completate.';window.CogniLabRun[step===questions.length?'complete':'interrupt']({correct,total:attempts,errors,activitiesCompleted:step,activitiesTotal:questions.length});}
el('orientation-finish').onclick=finish;
el('orientation-again').onclick=async()=>{await window.CogniLabRun.waitForSave();show('setup');};
async function back(event){event.preventDefault();await window.CogniLabRun.waitForSave();if(parent!==window)parent.postMessage({type:'cognilab-exit-v3'},location.origin);else location.href='esercizi.html';}
el('orientation-back').onclick=back;el('top-back').onclick=back;

window.CogniLabAssist={isRunning:()=>running,pause:()=>taskClock.pause(),resume:()=>taskClock.resume(),finish,instruction:()=>questions[step]?.title||'Completa il box evidenziato scegliendo la risposta corretta.',sample:()=>({labels:['lunedì','giovedì','sabato'],boxLabel:'Giorno',order:[0],instruction:'Questo è un esempio: il giorno da inserire nel box è lunedì. Tocca la tessera corretta.'})};

// A local digit pad avoids opening a keyboard over the task on touch devices.
const numberInput=el('orientation-number');numberInput.type='text';numberInput.inputMode='none';numberInput.pattern='[0-9]{1,3}';numberInput.maxLength=3;
const numberPad=document.createElement('div');numberPad.className='orientation-digit-pad';numberPad.setAttribute('role','group');numberPad.setAttribute('aria-label','Tastierino dei giorni');
for(const key of ['1','2','3','4','5','6','7','8','9','⌫','0','C']){const b=button(key,()=>{if(!running||taskClock.paused||position===questions[step].answer.length)return;numberInput.value=key==='C'?'':key==='⌫'?numberInput.value.slice(0,-1):(numberInput.value+key).slice(0,3);numberInput.dispatchEvent(new Event('input',{bubbles:true}));});b.setAttribute('aria-label',key==='C'?'Cancella':key==='⌫'?'Elimina ultima cifra':key);numberPad.append(b);}el('orientation-number-form').append(numberPad);
