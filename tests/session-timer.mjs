import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),{JSDOM}=require(process.env.COGNILAB_QA_JSDOM||'jsdom');
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const key='cognilab.training_timer_start',base=1800000000000;
function shell(query='?file=Stroop.html'){
 const dom=new JSDOM(read('esercizio.html'),{url:'https://example.test/CogniLab/esercizio.html'+query,runScripts:'outside-only'}),w=dom.window;let now=base;
 w.Date.now=()=>now;w.localStorage.setItem('global_timer_start',String(base-3600000));w.eval(read('shared/catalog.js'));w.eval(read('shared/exercise-shell.js'));
 const frame=w.document.getElementById('exercise-frame');
 const state=(running,origin=w.location.origin,source=frame.contentWindow)=>w.dispatchEvent(new w.MessageEvent('message',{origin,source,data:{type:'cognilab-exercise-state',running}}));
 return {w,state,tick:n=>now+=n,close:()=>w.close()};
}
{
 const h=shell(),w=h.w;
 assert.equal(w.localStorage.getItem(key),null,'opening the menu does not start the timer');
 assert.equal(w.document.getElementById('global-timer').textContent,'00:00:00');
 h.state(true,'https://other.test');h.state(true,w.location.origin,w);h.state(false);
 assert.equal(w.localStorage.getItem(key),null,'untrusted messages and idle states cannot start it');
 h.tick(60000);h.state(true);assert.equal(Number(w.localStorage.getItem(key)),base+60000);
 h.tick(5000);h.state(false);h.state(true);
 assert.equal(Number(w.localStorage.getItem(key)),base+60000,'successive exercises retain the session timer');
 assert.equal(w.document.getElementById('global-timer').textContent,'00:00:05');h.close();
}
{
 const h=shell('?file=Stroop.html&configure=1');h.state(true);assert.equal(h.w.localStorage.getItem(key),null,'professional configuration preview cannot start a session');h.close();
}
for(const bad of ['corrupt',String(base+100000),'0']){
 const h=shell();h.w.localStorage.setItem(key,bad);h.state(true);assert.equal(Number(h.w.localStorage.getItem(key)),base);h.close();
}
{
 const dom=new JSDOM('<div id="global-timer"></div>',{url:'https://example.test',runScripts:'outside-only'}),w=dom.window;let now=base;w.Date.now=()=>now;
 const source=read('esercizi.html'),start=source.indexOf('        // Viewing the dashboard'),end=source.indexOf('        document.addEventListener("DOMContentLoaded"',start);
 w.setInterval=()=>0;w.localStorage.setItem('hub_mode','clinical');w.localStorage.setItem('global_timer_start',String(base-500000));w.eval(source.slice(start,end));
 assert.equal(w.localStorage.getItem(key),null);assert.match(w.document.getElementById('global-timer').textContent,/00:00:00/);
 now+=60000;w.updateGlobalTimer();assert.equal(w.localStorage.getItem(key),null);assert.match(w.document.getElementById('global-timer').textContent,/00:00:00/);
 w.localStorage.setItem(key,String(now-9000));w.updateGlobalTimer();assert.match(w.document.getElementById('global-timer').textContent,/00:00:09/);
 w.localStorage.removeItem(key);w.updateGlobalTimer();assert.match(w.document.getElementById('global-timer').textContent,/00:00:00/);w.close();
}
console.log('PASS: idle professional dashboard, exercise setup, trusted exercise start, configuration preview, successive exercises, invalid timestamps, existing timer display and closure reset. No live patient data.');
