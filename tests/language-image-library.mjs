import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createRequire} from 'node:module';
import {words,makeDeck} from '../shared/listen-picture-model.mjs';
import {deckFor,uniqueDeck,pictureWords,relations,functions} from '../shared/language-suite-model.mjs';
import {oralDeck,namingWords} from '../shared/oral-language-model.mjs';
const require=createRequire(import.meta.url),{JSDOM}=require(process.env.COGNILAB_QA_JSDOM||'jsdom');
const read=path=>fs.readFileSync(new URL('../'+path,import.meta.url),'utf8');
const unique=(deck,key)=>assert.equal(new Set(deck.map(key)).size,deck.length);
assert.equal(words.length,60);assert.equal(namingWords.length,48);unique(namingWords,w=>w.image);unique(pictureWords,w=>w.name);
for(let iteration=0;iteration<60;iteration++){
 const random=iteration===0?()=>0:Math.random;
 unique(makeDeck(20,random),w=>w.name);
 for(const level of ['base','intermedio','avanzato']){
  for(const mode of ['repeat','spell','semantic','function']){
   const deck=deckFor(mode,level,20,random);assert.equal(deck.length,20,mode+' '+level);
   unique(deck,w=>mode==='semantic'?w.image:w.name||w.answer);
  }
  const stories=deckFor('story',level,5,random);unique(stories,w=>w.id);
  for(const material of ['alta','bassa','mista']){const deck=oralDeck('denominazione',level,material,15,random);assert.equal(deck.length,15);unique(deck,w=>w.image);}
 }
}
assert.equal(uniqueDeck([{id:'a'},{id:'a'},{id:'b'}],20).length,2,'Never cycle a short or duplicate bank');
const dom=new JSDOM('<body></body>',{url:'https://example.test/CogniLab/Ascolta%20e%20indica.html',runScripts:'outside-only'}),w=dom.window;
w.eval(read('shared/object-images.js'));w.eval(read('shared/language-pictures.mjs').replace(/export /g,''));
for(const word of words){assert.ok(w.CogniLabObjects.markup(word.name),word.name);assert.ok(w.picture(word.name),word.name);}
const known=new Set(pictureWords.map(w=>w.name));for(const item of [...relations,...functions])for(const name of [item.image,item.answer,...item.distractors].filter(Boolean))assert.ok(known.has(name),name);
for(const item of namingWords){
 const name=item.text[0].toUpperCase()+item.text.slice(1),host=w.document.createElement('div');host.innerHTML=w.picture(name);const image=host.firstElementChild;
 const atlas=item.image<16?'naming-atlas-v1.webp':item.image<32?'objects-common-v2.webp':'objects-tools-v2.webp',i=item.image%16;
 assert.ok(image.style.backgroundImage.includes(atlas),name);assert.equal(image.style.backgroundPosition,(i%4*100/3)+'% '+(Math.floor(i/4)*100/3)+'%');
 assert.ok(fs.existsSync(new URL('../assets/language/'+atlas,import.meta.url)));
}
w.close();console.log('PASS: all supported visual decks have unique targets, 48 naming photos match atlas cells, all image/question references resolve, retries remain available.');
