import {oralDeck,readingChunks} from './oral-language-model.mjs?v=images10';
import {ItalianVoice} from './italian-voice.mjs';
const el=id=>document.getElementById(id),mode=document.body.dataset.oralMode,voice=new ItalianVoice(),clock=new window.CogniLabTaskClock();
let running=false,paused=false,settled=false,index=0,deck=[],log=[],current,step=0,token=0,advanceTimer=null,scanTimer=null,audioBusy=false,viewedSteps=new Set();
const value=key=>el('oral-'+key).value,active=()=>running&&!paused&&!settled;
const status=text=>el('oral-status').textContent=text;
const create=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
function show(id){for(const name of ['setup','oral-game','oral-results'])el(name).hidden=name!==id;}
function clearTransition(){if(advanceTimer!==null)clock.clearTimeout(advanceTimer);advanceTimer=null;}
function stopScan(){if(scanTimer!==null)clock.clearTimeout(scanTimer);scanTimer=null;for(const n of el('oral-target').querySelectorAll('.active'))n.classList.remove('active');}
function controls(){el('oral-practiced').disabled=!active()||audioBusy||(mode==='bucco'&&viewedSteps.size<deck[index].steps.length);el('oral-retry').disabled=!active()||audioBusy;el('oral-skip').disabled=!active()||audioBusy;for(const b of el('oral-tools').querySelectorAll('button'))b.disabled=!active()||audioBusy;}
function tool(label,id,action){const b=create('button',label,'suite-btn suite-secondary');b.id=id;b.type='button';b.onclick=()=>{if(active()&&!audioBusy)action();};el('oral-tools').append(b);return b;}
function picture(index,mouth=false){el('oral-picture').hidden=false;const photo=create('span',undefined,'oral-photo'+(mouth?' oral-mouth':''));photo.setAttribute('role','img');photo.setAttribute('aria-label',mouth?'Esempio fotografico del movimento richiesto':'Oggetto da nominare');if(!mouth){const atlas=index<16?'naming-atlas-v1.webp':index<32?'objects-common-v2.webp':'objects-tools-v2.webp';photo.style.backgroundImage="url('assets/language/"+atlas+"')";index%=16;}photo.style.backgroundPosition=mouth?`${index%2*100}% ${Math.floor(index/2)*100}%`:`${index%4*100/3}% ${Math.floor(index/4)*100/3}%`;el('oral-picture').replaceChildren(photo);}
function help(text){if(!active())return;current.help=true;el('oral-support').hidden=false;el('oral-support').textContent=text;}
function speak({initial=false}={}){
 if(!active()||audioBusy)return;stopScan();if(!initial)current.replays++;
 if(['denominazione','lettura','frasi'].includes(mode))current.help=true;
 const own=++token;audioBusy=true;controls();status('Ascolta il modello.');el('oral-audio-error').hidden=true;
 const text=mode==='bucco'?deck[index].steps[step].text:deck[index].text;
 voice.speak(text,Number(value('rate')),{done:()=>{if(own!==token||!active())return;audioBusy=false;current.heard=true;controls();status(mode==='bucco'?'Ora prova il movimento con calma.':'Ora prova tu. Puoi riprovare lo stesso stimolo.');},error:()=>{if(own!==token||!active())return;audioBusy=false;controls();el('oral-audio-error').hidden=false;el('oral-audio-error').textContent='Il modello sonoro non è disponibile. Puoi riprovare Ascolta, oppure esercitarti con il testo e le indicazioni del professionista. Questo tentativo non sarà indicato come ascoltato.';status('Puoi continuare con la consegna scritta.');}});
}
function scan(){
 if(!active())return;stopScan();current.help=true;const text=mode==='bucco'?deck[index].steps[step].text:deck[index].text;const chunks=readingChunks(text);el('oral-target').replaceChildren();
 for(const chunk of chunks){el('oral-target').append(create('span',chunk,'oral-chunk'),document.createTextNode(' '));}
 let i=0;const next=()=>{if(!active())return;for(const n of el('oral-target').children)n.classList.remove('active');if(i>=chunks.length){scanTimer=null;return;}el('oral-target').children[i++].classList.add('active');scanTimer=clock.setTimeout(next,Number(value('pace')));};next();
}
function moveStep(){if(!active()||mode!=='bucco')return;step=(step+1)%deck[index].steps.length;drawMovement();}
function drawMovement(){viewedSteps.add(step);const movement=deck[index].steps[step];picture(movement.image,true);el('oral-target').textContent=movement.text;el('oral-kind').textContent=deck[index].kind+' · Passo '+(step+1)+' di '+deck[index].steps.length;el('oral-support').hidden=false;el('oral-support').textContent='Poi rilassati. Nessun tempo da rispettare e nessun movimento forzato.';controls();}
function render(){
 clearTransition();stopScan();voice.cancel();token++;audioBusy=false;settled=false;step=0;viewedSteps=new Set();
 current={stimulusId:deck[index].id,label:mode==='bucco'?deck[index].steps.map(s=>s.id).join(' / '):deck[index].text,outcome:'not-practiced',attempts:0,help:false,replays:0,heard:false};
 el('oral-picture').replaceChildren();el('oral-picture').hidden=true;el('oral-target').replaceChildren();el('oral-tools').replaceChildren();el('oral-support').hidden=true;el('oral-audio-error').hidden=true;
 el('oral-progress').textContent='Prova '+(index+1)+' di '+deck.length;el('oral-meter').max=deck.length;el('oral-meter').value=index;el('oral-practice-count').textContent='';
 const item=deck[index];el('oral-kind').textContent=item.kind||'';el('oral-kind').hidden=!item.kind;window.scrollTo(0,0);
 const prompts={denominazione:'Come si chiama questo oggetto?',lettura:'Leggi ad alta voce',frasi:'Leggi la frase con calma',sillabe:'Ascolta, poi prova a ripetere',bucco:'Guarda e imita il movimento',eloquio:'Ascolta il modello, poi prova tu'};
 el('oral-prompt').textContent=prompts[mode];el('oral-practiced').textContent=mode==='bucco'?'Ho provato i movimenti':'Ho provato';
 if(mode==='denominazione'){
  picture(item.image);tool('Indizio sul significato','oral-semantic',()=>help(item.semantic));tool('Inizio della parola','oral-phonemic',()=>help('La parola comincia con: '+item.phonemic));tool('Mostra il nome','oral-reveal',()=>help(item.text));tool('Ascolta il nome','oral-listen',()=>{help(item.text);speak();});
 }else if(mode==='bucco'){
  drawMovement();if(item.steps.length>1)tool('Mostra il movimento successivo','oral-movement-next',moveStep);tool('Rileggi la consegna','oral-listen',()=>speak());
 }else{
  el('oral-target').textContent=item.text;
  // A synthetic Italian voice is not a reliable model for an invented nonword.
  if(item.kind!=='Non parola inventata')tool('Ascolta il modello','oral-listen',()=>speak());
  if(mode==='frasi'||mode==='eloquio')tool('Scansione visiva','oral-scan',scan);
 }
 controls();status(mode==='denominazione'?'Prova a dire il nome. Gli aiuti sono facoltativi.':mode==='bucco'?'Prenditi il tempo che ti serve. Riposa tra un movimento e l’altro.':'Prenditi il tempo che ti serve.');
 if(mode==='sillabe'||mode==='eloquio')speak({initial:true});
}
function resolve(outcome){
 if(!active()||audioBusy)return;
 if(outcome==='practiced'&&mode==='bucco'&&viewedSteps.size<deck[index].steps.length)return;
 if(outcome==='practiced'){
  current.attempts++;
  const planned=Number(value('repeats'));el('oral-practice-count').textContent=current.attempts+' di '+planned+' tentativi';
  if(current.attempts<planned){status('Tentativo registrato. Prova ancora lo stesso stimolo quando sei pronto.');return;}
 }
 current.outcome=outcome;log.push({...current});settled=true;stopScan();voice.cancel();token++;controls();
 status('Tentativo registrato. Passaggio automatico tra un istante.');el('oral-meter').value=log.length;advanceTimer=clock.setTimeout(()=>{advanceTimer=null;if(!running||paused)return;if(index+1===deck.length)finish();else{index++;render();}},1200);
}
function retry(){if(!active()||audioBusy)return;stopScan();status('Riprova lo stesso stimolo con calma. Poi premi Ho provato.');if(['sillabe','eloquio'].includes(mode))speak();}
function start(){if(running)return;deck=oralDeck(mode,value('level'),value('material'),Number(value('trials')));window.CogniLabRun.begin();clock.reset();index=0;log=[];running=true;paused=false;el('oral-game').inert=false;document.body.dataset.textSize=value('size');document.body.dataset.uppercase=String(el('oral-uppercase').checked);show('oral-game');render();}
function finish(){
 if(!running)return;const complete=log.length===deck.length;
 // Preserve a partially attempted current item in the log without counting it as completed.
 const all=log.concat(!settled&&(current.attempts||current.help||current.replays||current.heard)?[{...current,outcome:'unfinished'}]:[]);
 running=false;paused=false;clearTransition();stopScan();clock.cancelAll();voice.cancel();token++;audioBusy=false;show('oral-results');
 const practiced=log.filter(r=>r.attempts>0).length,assisted=all.filter(r=>r.help).length;
 el('oral-result-title').textContent=complete?'Esercizio completato':'Esercizio interrotto';el('oral-report').textContent='Hai concluso '+log.length+' prove sulle '+deck.length+' previste. Hai dichiarato di aver provato in '+practiced+' prove. La correttezza della pronuncia o dei movimenti non è stata valutata.';
 el('oral-summary').replaceChildren();for(const [n,label]of [[practiced,'Prove con tentativo dichiarato'],[log.length-practiced,'Prove senza tentativi'],[assisted,'Stimoli con aiuto']]){const box=create('div');box.append(create('strong',String(n)),create('span',label));el('oral-summary').append(box);}
 el('oral-log').replaceChildren();for(const [i,r]of all.entries()){const it=deck[i];el('oral-log').append(create('li',(mode==='bucco'?it.steps.map(s=>s.id).join(' / '):it.text)+' · '+(r.outcome==='practiced'?'tentativo dichiarato':r.outcome==='unfinished'?'prova non conclusa':'passata')+' · '+r.attempts+' tentativi'+(r.help?' · con aiuto':'')));}
 const metrics={oralAssessment:'not-assessed',plannedTrials:deck.length,trialsCompleted:log.length,allTrialsCompleted:complete,practiced,notPracticed:log.length-practiced,listened:all.filter(r=>r.heard).length,replays:all.reduce((n,r)=>n+r.replays,0),assisted,practiceLog:all};
 window.CogniLabRun[complete?'complete':'interrupt'](metrics);
}
async function back(event){event.preventDefault();if(running){if(!confirm('Vuoi uscire e salvare le prove svolte finora?'))return;finish();}await window.CogniLabRun.waitForSave();if(parent!==window)parent.postMessage({type:'cognilab-exit-v3'},location.origin);else location.href='esercizi.html';}
el('oral-start').onclick=start;el('oral-practiced').onclick=()=>resolve('practiced');el('oral-skip').onclick=()=>resolve('not-practiced');el('oral-retry').onclick=retry;el('oral-end').onclick=()=>{if(running&&confirm('Concludere adesso e salvare le prove svolte?'))finish();};el('oral-back').onclick=back;el('oral-result-back').onclick=back;el('oral-again').onclick=async()=>{await window.CogniLabRun.waitForSave();show('setup');};
window.CogniLabAssist={isRunning:()=>running,instruction:()=>window.CogniLabExercise.instructions,finish,pause:()=>{if(!running)return;paused=true;clock.pause();voice.cancel();token++;audioBusy=false;el('oral-game').inert=true;},resume:()=>{if(!running)return;paused=false;el('oral-game').inert=false;clock.resume();controls();if(!settled&&['sillabe','eloquio'].includes(mode))speak({initial:true});}};
window.addEventListener('pagehide',()=>{running=false;clearTransition();stopScan();clock.cancelAll();voice.cancel();token++;});
