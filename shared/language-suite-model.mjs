import {words,shuffle} from './listen-picture-model.mjs?v=ux20';
export const extraWords=[['Albero','natura'],['Vaso','casa'],['Tavolo','casa'],['Cuccia','animali'],['Serratura','casa'],['Calzino','abbigliamento'],['Forchetta','cucina'],['Bicchiere','cucina'],['Cucchiaio','cucina'],['Carota','cibo']].map(([name,group])=>({name,group}));
export const pictureWords=[...new Map([...words,...extraWords].map(w=>[w.name,w])).values()];
const phrases={Mela:'La mela rossa',Occhiali:'Un paio di occhiali',Telefono:'Il telefono',Chiave:'Una chiave',Scarpa:'Una scarpa marrone',Sedia:'Una sedia di legno',Auto:'Una macchina',Fiore:'Un fiore',Gatto:'Il gatto',Casa:'Una casa',Palla:'Il pallone da calcio',Gelato:'Un cono gelato',Palloncino:'Un palloncino rosso',Cane:'Il cane',Razzo:'Un razzo',Pizza:'Una pizza',Elefante:'Un elefante'};
export const relations=[
 ['Mela','Albero','Su quale pianta cresce questo frutto?',['Cuccia','Vaso','Tavolo','Auto','Serratura']],
 ['Cane','Cuccia','Quale oggetto è una piccola casa per questo animale?',['Vaso','Tavolo','Albero','Scarpa','Bicchiere']],
 ['Chiave','Serratura','Dove si inserisce questo oggetto per aprire una porta?',['Vaso','Cuccia','Bicchiere','Forchetta','Calzino']],
 ['Fiore','Vaso','Quale contenitore puoi usare per mettere questo fiore?',['Tavolo','Cuccia','Serratura','Calzino','Auto']],
 ['Scarpa','Calzino','Quale indumento si mette sul piede prima di questa scarpa?',['Occhiali','Chiave','Forchetta','Telefono','Serratura']],
 ['Sedia','Tavolo','Quale mobile si usa insieme a questa sedia per mangiare?',['Cuccia','Vaso','Albero','Auto','Scarpa']],
 ['Gatto','Cane','Quale altro animale domestico vedi?',['Auto','Mela','Sedia','Razzo','Bicchiere']],
 ['Cane','Gatto','Quale altro animale domestico vedi?',['Casa','Palla','Scarpa','Pizza','Telefono']],
 ['Mela','Carota','Quale altro alimento di origine vegetale vedi?',['Chiave','Palla','Occhiali','Sedia','Telefono']],
 ['Pizza','Forchetta','Quale posata puoi usare per mangiare questo cibo?',['Chiave','Calzino','Occhiali','Bicchiere','Vaso']],
 ['Gelato','Cucchiaio','Quale posata puoi usare per mangiare il gelato?',['Chiave','Vaso','Telefono','Calzino','Occhiali']],
 ['Sedia','Casa','Quale edificio è un’abitazione per le persone?',['Auto','Razzo','Cuccia','Vaso','Albero']]
,
 ["Banana", "Mela", "Quale altro frutto vedi?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]],
 ["Pera", "Limone", "Quale altro frutto vedi?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]],
 ["Limone", "Pera", "Quale altro frutto vedi?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]],
 ["Pane", "Forchetta", "Quale di questi oggetti è una posata da mettere a tavola?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]],
 ["Tazza", "Bricco", "Con quale recipiente con beccuccio puoi versare il latte nella tazza?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]],
 ["Piatto", "Cucchiaio", "Quale posata puoi usare per mangiare una minestra dal piatto?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]],
 ["Libro", "Occhiali", "Quale oggetto può aiutare a vedere meglio le parole sulla pagina?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]],
 ["Penna", "Libro", "Quale oggetto ha pagine con parole scritte da leggere?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]],
 ["Orologio", "Clessidra", "Quale altro oggetto serve a misurare il tempo?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]],
 ["Ombrello", "Cappello", "Quale indumento si porta sulla testa?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]],
 ["Spazzola", "Forbici", "Quale oggetto usa il parrucchiere per tagliare i capelli?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]],
 ["Bottiglia", "Bicchiere", "In quale recipiente puoi versare l’acqua per berla?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]],
 ["Forbici", "Penna", "Quale oggetto serve a scrivere sul foglio prima di ritagliarlo?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]],
 ["Cappello", "Scarpa", "Quale altro oggetto si indossa sul corpo?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]],
 ["Ombrellone", "Sedia", "Su quale mobile puoi sederti all’ombra?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]],
 ["Bicicletta", "Auto", "Quale altro mezzo di trasporto vedi?", ["Elefante", "Casa", "Palloncino", "Gatto", "Cuccia"]],
 ["Setaccio", "Mattarello", "Quale altro utensile si usa per preparare la pasta?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]],
 ["Grattugia", "Forchetta", "Quale posata si usa per mangiare la pasta dopo aver aggiunto il formaggio?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]],
 ["Pestello", "Cucchiaio", "Quale posata si usa per mescolare e assaggiare la minestra?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]],
 ["Rocchetto", "Ditale", "Quale oggetto protegge il dito mentre si cuce?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]]
].map(([image,answer,prompt,distractors])=>({image,answer,prompt,distractors}));
export const functions=[
 ['Sedia','Quale oggetto usi per sederti?',['Tavolo','Vaso','Casa','Bicchiere','Albero']],
 ['Bicchiere','Quale oggetto usi per bere acqua?',['Forchetta','Cucchiaio','Vaso','Tavolo','Sedia']],
 ['Forchetta','Quale posata usi per infilzare un pezzo di cibo?',['Cucchiaio','Bicchiere','Chiave','Telefono','Vaso']],
 ['Cucchiaio','Quale posata usi per mangiare una minestra?',['Forchetta','Bicchiere','Chiave','Calzino','Telefono']],
 ['Chiave','Quale oggetto usi per aprire una serratura?',['Telefono','Forchetta','Occhiali','Scarpa','Vaso']],
 ['Telefono','Quale oggetto usi per chiamare una persona lontana?',['Occhiali','Chiave','Bicchiere','Forchetta','Calzino']],
 ['Occhiali','Quale oggetto indossi davanti agli occhi per vedere meglio?',['Scarpa','Calzino','Chiave','Telefono','Vaso']],
 ['Scarpa','Quale oggetto indossi ai piedi per camminare fuori casa?',['Calzino','Occhiali','Sedia','Chiave','Telefono']],
 ['Vaso','Quale contenitore usi per coltivare una pianta?',['Bicchiere','Sedia','Tavolo','Cuccia','Serratura']],
 ['Auto','Quale veicolo usi per viaggiare su strada?',['Razzo','Casa','Sedia','Cuccia','Tavolo']],
 ['Tavolo','Su quale mobile appoggi piatti e bicchieri per pranzare?',['Sedia','Vaso','Cuccia','Albero','Serratura']],
 ['Palla','Quale oggetto puoi calciare per giocare a calcio?',['Palloncino','Scarpa','Mela','Vaso','Bicchiere']]
,
 ["Banana", "Quale frutto ha una buccia gialla che si apre a strisce?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]],
 ["Pera", "Quale frutto ha la parte inferiore larga e si restringe vicino al picciolo?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]],
 ["Limone", "Quale agrume giallo si spreme per condire?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]],
 ["Pane", "Quale alimento si prepara impastando farina, acqua e lievito?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]],
 ["Tazza", "Da quale recipiente con manico puoi bere il tè caldo?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]],
 ["Piatto", "Su quale stoviglia si serve una porzione di cibo?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]],
 ["Libro", "Quale oggetto si sfoglia per leggere un racconto?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]],
 ["Penna", "Quale oggetto scrive con l’inchiostro?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]],
 ["Orologio", "Quale oggetto con le lancette si porta al polso per sapere l’ora?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]],
 ["Ombrello", "Quale oggetto portatile apri sopra la testa quando piove?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]],
 ["Spazzola", "Quale oggetto con setole usi per sistemare i capelli?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]],
 ["Bottiglia", "Quale contenitore con collo stretto e tappo usi per conservare l’acqua?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]],
 ["Forbici", "Quale oggetto con due lame e due anelli per le dita usi per tagliare la carta?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]],
 ["Cappello", "Quale indumento si mette sulla testa?", ["Mela", "Fiore", "Chiave", "Telefono", "Bicchiere"]],
 ["Ombrellone", "Quale oggetto grande con un palo si apre in spiaggia per fare ombra?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]],
 ["Bicicletta", "Quale mezzo a due ruote si muove pedalando?", ["Mela", "Fiore", "Chiave", "Telefono", "Bicchiere"]],
 ["Setaccio", "Quale utensile con una rete fine usi per passare la farina?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]],
 ["Grattugia", "Quale utensile metallico forato usi per ridurre il formaggio in piccoli pezzi?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]],
 ["Pestello", "Quale utensile si usa dentro un mortaio per schiacciare gli ingredienti?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]],
 ["Rocchetto", "Su quale piccolo supporto è avvolto il filo per cucire?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]],
 ["Uncinetto", "Quale attrezzo con un piccolo gancio si usa per lavorare il filo?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]],
 ["Tenaglia", "Quale attrezzo con ganasce ricurve puoi usare per estrarre un chiodo?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]],
 ["Sgabello", "Su quale mobile senza schienale ti puoi sedere?", ["Mela", "Fiore", "Chiave", "Telefono", "Bicchiere"]],
 ["Bricco", "Quale piccolo recipiente con manico e beccuccio usi per versare il latte?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]],
 ["Clessidra", "Quale oggetto misura il tempo facendo scendere la sabbia?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]],
 ["Lucchetto", "Quale oggetto con un arco metallico chiudi con la chiave per bloccare una catena?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]],
 ["Carrucola", "Quale ruota con una corda aiuta a sollevare un peso?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]],
 ["Gruccia", "Quale oggetto usi per appendere una giacca nell’armadio?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]],
 ["Spatola", "Quale utensile piatto con manico usi per raccogliere un impasto dalla ciotola?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]],
 ["Pinza", "Quale attrezzo con due becchi lunghi e sottili usi per afferrare piccoli pezzi?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]],
 ["Raspa", "Quale attrezzo con denti ruvidi usi per modellare il legno?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]],
 ["Bulino", "Quale piccolo strumento appuntito con manico arrotondato usi per incidere?", ["Razzo", "Elefante", "Casa", "Palloncino", "Gatto"]]
].map(([answer,prompt,distractors])=>({answer,prompt,distractors}));
const story=(id,title,steps)=>({id,title,steps:steps.map(([caption,scene])=>({caption,scene}))});
export const stories=[
 story('fiore','Un fiore sul balcone',[['Anna prende un vaso vuoto.','pot-empty'],['Mette la terra nel vaso.','pot-soil'],['Mette un seme nella terra.','pot-seed'],['Anna annaffia la terra.','pot-water'],['Dopo alcuni giorni spunta un fiore.','pot-flower']]),
 story('mela','La merenda di Luca',[['Luca prende una mela dal tavolo.','apple-table'],['Lava la mela sotto l’acqua.','apple-wash'],['Asciuga la mela con un panno.','apple-dry'],['Taglia la mela a spicchi.','apple-cut'],['Mette gli spicchi nel piatto.','apple-plate']]),
 story('pizza','La pizza di Sara',[['Sara stende l’impasto sul tavolo.','pizza-dough'],['Aggiunge il pomodoro.','pizza-tomato'],['Mette la mozzarella sul pomodoro.','pizza-cheese'],['Cuoce la pizza nel forno.','pizza-oven'],['Porta la pizza cotta a tavola.','pizza-table']]),
 story('tavola','La tavola di Paolo',[['Paolo prepara il tavolo ancora vuoto.','table-empty'],['Stende una tovaglia sul tavolo.','table-cloth'],['Appoggia un piatto sulla tovaglia.','table-plate'],['Mette le posate accanto al piatto.','table-cutlery'],['Aggiunge un bicchiere e la tavola è pronta.','table-glass']]),
 story('fiore-regalo','Un piccolo regalo',[['Elena sceglie un fiore in un vaso.','gift-plant'],['Avvolge il vaso nella carta.','gift-paper'],['Lega un nastro intorno alla carta.','gift-ribbon'],['Aggiunge un biglietto al nastro.','gift-card'],['Porta il regalo a casa della nonna.','gift-home']])
];
export const sceneSteps=level=>level==='base'?[0,2,4]:level==='intermedio'?[0,1,3,4]:[0,1,2,3,4];
export function storyFor(item,level){const steps=sceneSteps(level).map(i=>item.steps[i]);return {...item,steps,text:steps.map(s=>s.caption).join(' ')};}
export function uniqueDeck(bank,count,random=Math.random,key=item=>item.id||item.name||item.answer){const unique=[...new Map(bank.map(item=>[key(item),item])).values()];return shuffle(unique,random).slice(0,Math.max(0,Math.floor(count)));}
export function cycleDeck(bank,count,random=Math.random){if(!bank.length)throw Error('Banca vuota');const out=[];while(out.length<count){const batch=shuffle(bank,random);if(out.length&&batch.length>1&&batch[0]===out.at(-1))[batch[0],batch[1]]=[batch[1],batch[0]];out.push(...batch);}return out.slice(0,count);}
export function deckFor(mode,level,count,random=Math.random){
 if(mode==='story')return uniqueDeck(stories,count,random).map(s=>storyFor(s,level));
 if(mode==='semantic')return uniqueDeck(relations,count,random,item=>item.image);
 if(mode==='function')return uniqueDeck(functions,count,random);
 let bank=pictureWords;
 if(mode==='repeat'&&level!=='avanzato')bank=bank.filter(w=>level==='base'?w.name.length<=6:w.name.length>=6);
 if(mode==='spell')bank=bank.filter(w=>level==='base'?w.name.length<=6:level==='intermedio'?w.name.length>=6&&w.name.length<=7:w.name.length>=8);
 return uniqueDeck(bank,count,random).map(w=>({...w,text:mode==='repeat'&&level==='avanzato'?phrases[w.name]||('Guarda: '+w.name.toLowerCase()):w.name}));
}
export function optionsFor(item,level,random=Math.random){const count=level==='base'?2:level==='intermedio'?4:6;return shuffle([item.answer,...shuffle(item.distractors,random).slice(0,count-1)],random);}
export function letterTiles(word,level,random=Math.random){const letters=[...word.toUpperCase()];if(level==='avanzato'){const alphabet=[...'ABCDEFGILMNOPRSTUV'];const extras=shuffle(alphabet.filter(c=>!letters.includes(c)),random).slice(0,2);letters.push(...extras);}const tiles=shuffle(letters.map((letter,id)=>({letter,id})),random);if(tiles.map(t=>t.letter).join('')===word.toUpperCase()&&tiles.length>1){const j=tiles.findIndex(t=>t.letter!==tiles[0].letter);if(j>0)[tiles[0],tiles[j]]=[tiles[j],tiles[0]];}return tiles;}
export {shuffle};

// Additional functional associations, using the same photograph bank.
functions.push(...[["Pettine", "Quale oggetto con denti ravvicinati serve per sistemare i capelli?", ["Mela", "Sedia", "Palla", "Razzo", "Gatto"]], ["Sapone", "Quale prodotto usi con l’acqua per lavare le mani?", ["Mela", "Sedia", "Palla", "Razzo", "Gatto"]], ["Spugna", "Quale oggetto morbido assorbe acqua e serve per pulire?", ["Mela", "Sedia", "Palla", "Razzo", "Gatto"]], ["Termometro", "Quale strumento serve per misurare la temperatura?", ["Mela", "Sedia", "Palla", "Razzo", "Gatto"]], ["Binocolo", "Quale strumento serve per osservare oggetti lontani?", ["Mela", "Sedia", "Palla", "Razzo", "Gatto"]], ["Colino", "Quale utensile con una rete serve per filtrare un liquido?", ["Mela", "Sedia", "Palla", "Razzo", "Gatto"]], ["Apriscatole", "Quale utensile serve per aprire un barattolo di metallo?", ["Mela", "Sedia", "Palla", "Razzo", "Gatto"]], ["Compasso", "Quale strumento con due bracci serve per tracciare cerchi?", ["Mela", "Sedia", "Palla", "Razzo", "Gatto"]], ["Cucitrice", "Quale oggetto unisce fogli con punti metallici?", ["Mela", "Sedia", "Palla", "Razzo", "Gatto"]], ["Campanello", "Quale oggetto premi per avvisare chi è in casa?", ["Mela", "Sedia", "Palla", "Razzo", "Gatto"]]].map(([answer,prompt,distractors])=>({answer,prompt,distractors})));
relations.push(...[["Pettine", "Forbici", "Quale altro oggetto usa il parrucchiere?", ["Mela", "Razzo", "Sedia", "Palla", "Gatto"]], ["Sapone", "Spugna", "Quale oggetto puoi usare con questo prodotto per lavarti?", ["Mela", "Razzo", "Sedia", "Palla", "Gatto"]], ["Compasso", "Penna", "Quale altro strumento si usa per disegnare o scrivere?", ["Mela", "Razzo", "Sedia", "Palla", "Gatto"]], ["Colino", "Cucchiaio", "Quale altro utensile usi in cucina?", ["Mela", "Razzo", "Sedia", "Palla", "Gatto"]], ["Letto", "Sedia", "Quale altro mobile serve per riposare il corpo da seduti?", ["Mela", "Razzo", "Gatto", "Palla", "Chiave"]]].map(([image,answer,prompt,distractors])=>({image,answer,prompt,distractors})));
