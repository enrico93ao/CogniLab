import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createRequire} from 'node:module';
import {oralDeck,readingChunks} from '../shared/oral-language-model.mjs';
import {functionalPhrases} from '../shared/rehab-content.mjs';
import * as calendar from '../shared/training-model.mjs';
const require=createRequire(import.meta.url),{JSDOM}=require(process.env.COGNILAB_QA_JSDOM||'jsdom');
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const files={dialoghi:'Dialoghi quotidiani.html',versi:'Versi e suoni significativi.html',eloquio:'Aprassia eloquio.html',bucco:'Aprassia bucco facciale.html'};
function harness(mode,material,level='avanzato',guided=false){
 const dom=new JSDOM(read(files[mode]),{url:'https://example.test/CogniLab/'+encodeURIComponent(files[mode]),runScripts:'outside-only'}),w=dom.window;let now=0,id=0,voice,bank;const timers=new Map(),saved=[];
 w.scrollTo=()=>{};w.confirm=()=>true;w.Date.now=()=>now;w.setTimeout=(fn,ms=0)=>{timers.set(++id,{fn,at:now+ms});return id;};w.clearTimeout=id=>timers.delete(id);
 const tick=ms=>{const end=now+ms;for(let i=0;i<1000;i++){const t=[...timers].filter(([,v])=>v.at<=end).sort((a,b)=>a[1].at-b[1].at)[0];if(!t)break;now=t[1].at;timers.delete(t[0]);t[1].fn();}now=end;};
 w.eval(read('shared/photo-frames.js'));w.eval(read('shared/task-clock.js'));for(const script of w.document.querySelectorAll('script:not([src])'))if(!script.type)w.eval(script.textContent);w.CogniLabRun={begin(){},complete:m=>saved.push({status:'completed',...m}),interrupt:m=>saved.push({status:'interrupted',...m}),waitForSave:async()=>true};w.ItalianVoice=class{constructor(){voice=this;}speak(text,rate,callbacks){this.callbacks=callbacks;this.text=text;}cancel(){this.callbacks=null;}};w.readingChunks=readingChunks;w.oralDeck=(...a)=>{bank=oralDeck(...a);return bank;};
 w.eval(read('shared/oral-language.js').replace(/^import[^\n]*\n/gm,''));const node=id=>w.document.getElementById(id);node('oral-material').value=material;node('oral-level').value=level;if(guided)node('oral-practice-mode').value='guided';
 return {w,node,tick,saved,close:()=>w.close(),start:()=>node('oral-start').click(),audio:()=>voice.callbacks.done(),get bank(){return bank;}};
}
for(const level of ['base','intermedio','avanzato']){
 assert.ok(functionalPhrases[level].length>=20);
 for(const material of ['bisogni','casa','sociali','tutti']){const d=oralDeck('dialoghi',level,material,10);assert.equal(d.length,10);assert.equal(new Set(d.map(x=>x.id)).size,10);assert.ok(d.every(x=>x.context&&x.text));}
 for(const material of ['animali','suoni','misti']){const d=oralDeck('versi',level,material,8);assert.equal(d.length,8);assert.equal(new Set(d.map(x=>x.image)).size,8);assert.ok(d.every(x=>x.image>=0&&x.image<28));}
}
for(const mode of ['dialoghi','versi']){
 const h=harness(mode,mode==='dialoghi'?'sociali':'misti');h.start();const n=h.bank.length;
 for(let i=0;i<n;i++){assert.equal(h.node('oral-practiced').disabled,true);h.audio();if(mode==='versi'){assert.ok(h.node('oral-picture').querySelector('svg image'));assert.equal(h.node('oral-context').textContent,h.bank[i].label);}h.node('oral-practiced').click();h.tick(1200);}
 assert.equal(h.saved.length,1);assert.equal(h.saved[0].status,'completed');assert.equal(h.saved[0].oralAssessment,'not-assessed');assert.equal(h.saved[0].listened,n);assert.equal(h.saved[0].practiceLog.length,n);assert.equal(h.saved[0].accuracyPct,undefined);h.close();
}
for(const mode of ['eloquio','dialoghi']){
 const h=harness(mode,mode==='eloquio'?'frasi':'bisogni','base',true);h.start();h.audio();h.node('oral-practiced').click();assert.equal(h.node('oral-practiced').disabled,true);h.tick(500);h.w.CogniLabAssist.pause();h.tick(5000);assert.equal(h.node('oral-practiced').disabled,true);h.w.CogniLabAssist.resume();h.tick(999);assert.equal(h.node('oral-practiced').disabled,true);h.tick(1);assert.equal(h.node('oral-practiced').disabled,false);
 h.node('oral-practiced').click();assert.notEqual(h.node('oral-target').textContent,h.bank[0].text);h.node('oral-show-target').click();assert.equal(h.node('oral-target').textContent,h.bank[0].text);h.node('oral-practiced').click();h.tick(1200);h.node('oral-end').click();assert.equal(h.saved[0].status,'interrupted');assert.equal(h.saved[0].practiceLog[0].attempts,3);assert.equal(h.saved[0].practiceLog[0].help,true);h.close();
}
{
 const h=harness('bucco','tutti','intermedio');h.node('oral-visual-model').value='command';h.start();assert.equal(h.node('oral-picture').hidden,true);h.node('oral-show-model').click();assert.equal(h.node('oral-picture').hidden,false);h.node('oral-movement-next').click();assert.equal(h.node('oral-picture').hidden,true);h.node('oral-practiced').click();h.tick(1200);h.node('oral-end').click();assert.equal(h.saved[0].practiceLog[0].help,true);h.close();
}
{
 const dom=new JSDOM(read('Orientamento temporale-spaziale.html'),{runScripts:'outside-only'}),w=dom.window;Object.assign(w,calendar);w.scrollTo=()=>{};w.CogniLabRun={begin(){},complete(){},interrupt(){},waitForSave:async()=>true};w.eval(read('shared/photo-frames.js'));w.eval(read('shared/task-clock.js'));w.eval(read('shared/orientation-game.js').replace(/^import[^\n]*\n/gm,'')+';window.qstate=()=>({questions,step,position});');const node=id=>w.document.getElementById(id);node('orientation-level').value='advanced';node('orientation-form').dispatchEvent(new w.Event('submit',{cancelable:true}));
 for(let i=0;i<5;i++){assert.equal(node('orientation-choices').children.length,4);const q=w.qstate();[...node('orientation-choices').children].find(b=>b.textContent===q.questions[q.step].answer[q.position]).click();}
 node('orientation-next').click();assert.equal(node('orientation-choices').children.length,4);const q=w.qstate();[...node('orientation-choices').children].find(b=>b.textContent===q.questions[q.step].answer[q.position]).click();assert.equal(node('orientation-choices').children.length,4,'Four alternatives remain available after selecting a season');w.close();
}
for(const mode of ['dialoghi','versi']){const h=harness(mode,mode==='dialoghi'?'sociali':'suoni');h.w.eval(read('shared/care-presets.js'));const configuration=h.w.CogniLabConfiguration.capture();assert.ok(configuration.controls.some(c=>c.key==='oral-material'));if(mode==='dialoghi')assert.ok(configuration.controls.some(c=>c.key==='oral-practice-mode'));h.close();}
console.log('PASS: new activity decks and image mappings; full oral sessions and honest logs; graded support, delayed recall pause/resume, model on demand, configuration capture and four advanced orientation choices.');
