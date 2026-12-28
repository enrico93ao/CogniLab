import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
for(const kind of ['contact','review']){
 let submit,now=10000,valid=true,calls=0;
 const values={nome:'Nome',cognome:'Cognome',nomePubblico:'Alias',email:'nome@example.test',messaggio:'<img src=x onerror=alert(1)> & informazioni',commento:'Esperienza di utilizzo',stelle:'3'};
 const status={textContent:''},copy={value:''},result={hidden:true,focus(){},querySelector:()=>copy};
 const form={dataset:{mailForm:kind},querySelector:()=>status,reportValidity:()=>valid,parentElement:{querySelector:()=>result},addEventListener:(name,fn)=>submit=fn};
 const document={querySelector:()=>null,querySelectorAll:s=>s==='[data-mail-form]'?[form]:[]};
 const window={location:{set href(v){calls++;this.url=v;}}};
 class FormData{get(key){return values[key];}}
 vm.runInNewContext(read('shared/public-interactions.js'),{document,window,FormData,Date:{now:()=>now},encodeURIComponent,sessionStorage:{getItem:()=>'read'}});
 const send=()=>submit({preventDefault(){}});
 send();assert.equal(calls,0,'immediate automated submit blocked');assert.match(status.textContent,/Attendi/);
 now+=2500;values.website='spam.example';send();assert.equal(calls,0,'filled trap blocked');values.website='';
 valid=false;send();assert.equal(calls,0,'native validation still required');valid=true;
 const field=kind==='review'?'commento':'messaggio';values[field]='x'.repeat(1600);send();assert.equal(calls,0,'length cannot be bypassed');values[field]='Testo <script>alert(1)</script> & domanda';
 send();assert.equal(calls,1);assert.equal(result.hidden,false);assert.ok(copy.value.includes(values[field]));assert.ok(window.location.url.includes('%3Cscript%3E'),'text is URI encoded, never HTML inserted');
 send();assert.equal(calls,1,'duplicate blocked');assert.match(status.textContent,/già pronto/);
 now+=30001;send();assert.equal(calls,2,'legitimate correction allowed after cooldown');
 const html=read(kind==='contact'?'contatti.html':'lascia-una-recensione.html');assert.match(html,/aria-hidden="true"><label>Lascia vuoto/);assert.match(html,/name="website"[^>]*tabindex="-1"[^>]*autocomplete="off"/);assert.match(html,/data-mail-guard-status role="status"/);
}
console.log('PASS: both forms reject honeypot, instant/repeated submit and oversized text; native validation and safe mailto handoff preserved; retry succeeds. No messages sent.');
