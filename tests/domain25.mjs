import fs from 'node:fs';import assert from 'node:assert/strict';
import {assignmentEmail} from '../shared/assignment-email.mjs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8'),base='https://cognilab365.it/';
const sitemap=read('sitemap.xml'),urls=[...sitemap.matchAll(/<loc>(.*?)<\/loc>/gs)].map(m=>m[1].trim());assert.equal(urls.length,25);
for(const url of urls){assert.ok(url.startsWith(base));const file=url.slice(base.length)||'index.html';const html=read(file);assert.ok(html.includes('rel="canonical" href="'+url+'"'));assert.ok(html.includes('property="og:url" content="'+url+'"'));assert.ok(!html.includes('https://enrico93ao.github.io/CogniLab/'));}
assert.match(read('robots.txt'),/Sitemap: https:\/\/cognilab365.it\/sitemap.xml/);
assert.ok(read('Lista della spesa.html').includes('rel="canonical" href="'+base+'Lista%20della%20spesa.html"'));
assert.match(read('shared/account.js'),/const HOME_URL=new URL\('\.\.\/esercizi.html',import.meta.url\).href;/);
for(const module of [base+'shared/account.js','https://enrico93ao.github.io/CogniLab/shared/account.js'])assert.equal(new URL('../esercizi.html',module).href,module.replace('shared/account.js','esercizi.html'));
const email=assignmentEmail({name:'Test',professionalName:'Professionista',totalSessions:1,exercises:[]});assert.ok(email.body.includes(base+'accesso.html'));assert.ok(read('notifications/apps-script/Code.gs').includes(base+'accesso.html'));
console.log('PASS: 25 canonical/social/sitemap URLs, robots, standalone exercise canonical, both authentication return origins, generated email link; no Firebase project or database changes.');
