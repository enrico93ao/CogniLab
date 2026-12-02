import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createRequire} from 'node:module';
import {pathwaySummary} from '../shared/pathway-summary.mjs';
import {exerciseById} from '../shared/exercise-catalog.mjs';
import {groupKey} from '../shared/progress-model.mjs';
import {summarizeResults} from '../shared/care-model.mjs';
const require=createRequire(import.meta.url),{JSDOM}=require(process.env.COGNILAB_QA_JSDOM||'jsdom');
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const result=(id,exerciseId,accuracy,day,settings={level:1})=>({id,sessionId:'s'+day,patientId:'one',exerciseId,title:exerciseById.get(exerciseId)?.title||exerciseId,status:'completed',settings,exerciseVersion:'1',finishedAt:`2026-11-${String(day).padStart(2,'0')}T10:00:00Z`,durationMs:60000,metrics:{accuracyPct:accuracy}});
const rows=[result('a','stroop-original',60,1),result('b','stroop-original',80,2),result('c','calcolo-memoria',90,1),result('d','calcolo-memoria',70,2),result('e','stroop-original',100,3,{level:2}),{...result('f','aprassia-eloquio',100,3),metrics:{accuracyPct:100,oralAssessment:'not-assessed'}},{...result('g','stroop-original',0,4),status:'interrupted'}];
const summary=pathwaySummary([...rows,rows[0]],{sessions:[{id:'one',status:'completed'},{id:'two',status:'interrupted'},{id:'one',status:'completed'}]});
assert.equal(summary.exercises,6);assert.equal(summary.interrupted,1);assert.equal(summary.completedSessions,1);assert.equal(summary.sessionCount,3);assert.equal(summary.minutes,6);assert.equal(summary.trends.up,1);assert.equal(summary.trends.down,1);assert.equal(summary.trends.pending,2);assert.equal(summary.areas.length,3);
assert.equal(pathwaySummary(rows).completedSessions,null,'no fabricated session completion from individual exercises');
assert.equal(pathwaySummary([rows[0],{...rows[1],settings:{level:2}}]).trends.up,0,'different configurations stay separate');
assert.equal(pathwaySummary([rows[0],{...rows[1],finishedAt:rows[0].finishedAt}]).trends.up,0,'identical timestamps cannot establish a trend');
assert.equal(pathwaySummary([{...rows[0],metrics:{accuracyPct:NaN}}]).trends.pending,1);
{
 const dom=new JSDOM('<section id="host"></section>',{url:'https://example.test/',runScripts:'outside-only'}),w=dom.window;Object.assign(w,{pathwaySummary,exerciseById,groupKey,summarizeResults});w.eval(read('shared/progress-view.js').replace(/^import .*\n/gm,'').replace(/\bexport /g,''));const host=w.document.getElementById('host'),view=w.createProgressView(host);view.setContext({sessions:[{id:'s',status:'completed'}]});view.render(rows);
 assert.equal(host.querySelectorAll('.care-stat').length,4);assert.match(host.querySelector('.care-stats').textContent,/Sessioni completate/);assert.match(host.querySelector('.care-pathway-overview').textContent,/1 In aumento/);assert.equal(host.querySelectorAll('.care-area-tile').length,3);assert.equal(host.querySelector('.care-progress-details').open,false);assert.equal(host.querySelector('.care-chart').closest('details'),null);assert.ok(host.querySelector('.care-area-spark'));assert.equal(host.querySelector('.care-visible-graphic').hidden,false);
 host.querySelector('.care-area-tile button').click();assert.equal(host.querySelector('.care-progress-details').open,true);assert.ok(host.querySelector('.care-chart svg'));
 view.setTitle('Paziente due');view.setContext({sessions:[]});view.render([]);assert.equal(host.querySelectorAll('.care-area-tile').length,0);assert.doesNotMatch(host.textContent,/Stroop/);dom.window.close();
}
{
 const dom=new JSDOM(read('esercizi.html'),{url:'https://example.test/',runScripts:'outside-only'}),w=dom.window;w.localStorage.setItem('hub_mode','clinical');w.eval(read('shared/clinical-workspace.js'));const d=w.document;
 assert.equal(d.querySelectorAll('[role=tab]').length,3);assert.equal(d.getElementById('care-workspace').hidden,false);assert.equal(d.getElementById('clinical-panel').hidden,true);assert.equal(d.getElementById('clinical-catalog-panel').hidden,true);
 d.getElementById('clinical-tab-studio').click();assert.equal(d.getElementById('clinical-panel').hidden,false);assert.equal(d.getElementById('care-workspace').hidden,true);assert.equal(d.querySelector('.studio-registry').open,false);assert.equal(d.getElementById('panel-content-wrapper').classList.contains('collapsed'),false);
 const select=d.getElementById('patient-select'),option=d.createElement('option');option.value='one';option.textContent='Paziente Uno';select.append(option);select.value='one';select.dispatchEvent(new w.Event('change'));d.getElementById('clinical-tab-catalog').click();assert.match(d.querySelector('.clinical-selected-patient').textContent,/Paziente Uno/);assert.equal(d.getElementById('clinical-panel').hidden,true);
 select.value='';select.dispatchEvent(new w.Event('change'));assert.doesNotMatch(d.querySelector('.clinical-selected-patient').textContent,/Paziente Uno/);
 d.getElementById('clinical-tab-catalog').dispatchEvent(new w.KeyboardEvent('keydown',{key:'Home',bubbles:true}));assert.equal(d.getElementById('clinical-tab-remote').getAttribute('aria-selected'),'true');w.close();
}
console.log('PASS: honest completed-session counts, deduplication, separate configurations and oral practice, general/area summaries, patient reset, folded details, clinical tabs, selected-patient context and keyboard navigation. Synthetic data only.');
