import {exerciseById} from './exercise-catalog.mjs?v=history12';
import {groupKey} from './progress-model.mjs';
// Descriptive changes across comparable configurations, never a synthetic clinical score.
export function pathwaySummary(source=[],context={}){
 const seen=new Set(),results=source.filter(r=>{if(!r)return false;const key=r.id?String(r.sessionId||'')+'|'+r.id:null;if(key&&seen.has(key))return false;if(key)seen.add(key);return true;}).sort((a,b)=>String(a.finishedAt||'').localeCompare(String(b.finishedAt||'')));
 const done=results.filter(r=>r.status==='completed'),areas=new Map(),groups=new Map();
 for(const r of done){const area=exerciseById.get(r.exerciseId)?.category||r.category||'Altre attività';if(!areas.has(area))areas.set(area,{name:area,exercises:0,up:0,same:0,down:0,pending:0,keys:[]});areas.get(area).exercises++;
  const key=groupKey(r);if(!groups.has(key))groups.set(key,{area,rows:[]});const v=r.metrics?.accuracyPct;
  if(r.metrics?.oralAssessment!=='not-assessed'&&typeof v==='number'&&Number.isFinite(v)&&v>=0&&v<=100&&!Number.isNaN(Date.parse(r.finishedAt)))groups.get(key).rows.push(r);
 }
 const trends={up:0,same:0,down:0,pending:0};
 for(const [key,{area,rows}] of groups){const target=areas.get(area);target.keys.push(key);let state='pending';if(rows.length>=2){const a=rows.at(-2),b=rows.at(-1);if(Date.parse(a.finishedAt)<Date.parse(b.finishedAt)){const delta=b.metrics.accuracyPct-a.metrics.accuracyPct;state=delta>0?'up':delta<0?'down':'same';}}target[state]++;trends[state]++;}
 const known=Array.isArray(context.sessions),sessions=known?context.sessions:[],sessionIds=new Set();let completedSessions=0;
 for(const s of sessions){if(s.id&&sessionIds.has(s.id))continue;if(s.id)sessionIds.add(s.id);if(s.complete===true||s.status==='completed')completedSessions++;}
 const dates=done.map(r=>r.finishedAt).filter(v=>!Number.isNaN(Date.parse(v)));
 return {results,exercises:done.length,interrupted:results.length-done.length,sessionCount:new Set(done.map(r=>r.sessionId).filter(Boolean)).size,completedSessions:known?completedSessions:null,minutes:Math.round(done.reduce((n,r)=>n+(Number.isFinite(r.durationMs)&&r.durationMs>0?r.durationMs:0),0)/60000),lastActivity:dates.at(-1)||null,areas:[...areas.values()].sort((a,b)=>b.exercises-a.exercises||a.name.localeCompare(b.name)),trends};
}
