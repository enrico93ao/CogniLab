import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),{JSDOM}=require(process.env.COGNILAB_QA_JSDOM||'jsdom');
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const page=read('Memoria visuospaziale il Giardino.html');
assert.ok(page.includes('shared/garden-touch.css?v=garden16'));
assert.ok(page.indexOf('shared/garden-touch.css')>page.indexOf('shared/task-viewport.css'));
for(const width of [320,390,768,820]){
 const dom=new JSDOM('<body class="suite cl-task-running" data-instrument="garden"><div class="garden-grid"><button class="garden-cell"><span>●</span></button></div><details class="cl-assist-bar"><summary>Comandi</summary><nav class="cl-assist-commands"><button>Pausa</button></nav></details></body>',{pretendToBeVisual:true}),w=dom.window,d=w.document;Object.defineProperty(w,'innerWidth',{value:width});
 for(const path of ['shared/assist-controls.css','shared/task-viewport.css','shared/garden-touch.css']){const style=d.createElement('style');style.textContent=read(path);d.head.append(style);}
 const drawer=d.querySelector('details'),handle=d.querySelector('summary'),commands=d.querySelector('nav');
 assert.equal(w.getComputedStyle(drawer).bottom,'auto','no stretched top-to-bottom overlay');
 assert.equal(w.getComputedStyle(drawer).height,'auto');
 assert.equal(w.getComputedStyle(drawer).pointerEvents,'none','empty drawer surface passes input through');
 assert.equal(w.getComputedStyle(handle).pointerEvents,'auto');
 assert.equal(w.getComputedStyle(commands).display,'none','closed controls do not intercept the board');
 drawer.open=true;
 assert.equal(w.getComputedStyle(commands).pointerEvents,'auto');
 assert.equal(w.getComputedStyle(commands).bottom,'auto');
 assert.match(w.getComputedStyle(commands).top,/100%/,'top handle expands down, not above the viewport');
 assert.equal(w.getComputedStyle(d.querySelector('.garden-cell>span')).pointerEvents,'none','whole cell remains the target');
 w.close();
}
console.log('PASS: garden-only drawer anchoring, click-through empty surface, visible controls, downward expansion and full-cell target styling. DOM/CSS checks, not physical-device touch emulation.');
