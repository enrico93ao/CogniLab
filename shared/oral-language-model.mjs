import {functionalPhrases,complexPhrases,dialogueBank,soundBank} from './rehab-content.mjs?v=ux20';
import {cycleDeck,uniqueDeck} from './language-suite-model.mjs?v=ux20';
// Relative frequency bands for this stimulus set, not normative clinical cut-offs.
// Italian Zipf values from wordfreq 3.1.1 (Speer et al.; see docs/LINGUAGGIO-AMPLIAMENTO.md).
export const namingWords=[
 ['mela',0,4.06,'È un frutto.','ME'],['sedia',1,4.26,'È un mobile su cui ci si siede.','SE'],['chiave',2,4.81,'Serve per aprire una serratura.','CHIA'],['bicchiere',3,4.26,'Si usa per bere.','BIC'],['scarpa',4,3.98,'Si indossa sul piede.','SCAR'],['forchetta',5,3.49,'È una posata.','FOR'],['carota',6,3.42,'È un ortaggio.','CA'],['telefono',7,5.04,'Serve per chiamare qualcuno.','TE'],
 ['ditale',8,2.2,'Si mette su un dito per cucire.','DI'],['cavatappi',9,2.5,'Serve per estrarre il tappo da una bottiglia.','CA'],['molletta',10,2.47,'Si usa per tenere il bucato sul filo.','MOL'],['imbuto',11,2.99,'Serve per versare un liquido in un’apertura stretta.','IM'],['mestolo',12,2.71,'Si usa per servire la minestra.','ME'],['cesoie',13,2.58,'Servono per potare piccoli rami.','CE'],['mattarello',14,2.57,'Serve per stendere la pasta.','MAT'],['schiaccianoci',15,2.72,'Serve per rompere il guscio delle noci.','SCHIAC']
,
 ["banana", 16, 3.86, "È un frutto allungato con la buccia gialla.", "BA"],
 ["pera", 17, 3.48, "È un frutto più largo in basso e stretto vicino al picciolo.", "PE"],
 ["limone", 18, 4.01, "È un agrume giallo dal sapore aspro.", "LI"],
 ["pane", 19, 4.68, "Si prepara con farina, acqua e lievito e si cuoce in forno.", "PA"],
 ["tazza", 20, 3.97, "È un recipiente con un manico per bere una bevanda calda.", "TAZ"],
 ["piatto", 21, 4.54, "Si mette sulla tavola e vi si serve il cibo.", "PIAT"],
 ["libro", 22, 5.36, "Ha pagine da sfogliare e leggere.", "LI"],
 ["penna", 23, 4.24, "Serve per scrivere con l’inchiostro.", "PEN"],
 ["orologio", 24, 4.23, "Indica le ore e i minuti.", "O"],
 ["ombrello", 25, 3.65, "Si apre sopra la testa per ripararsi dalla pioggia.", "OM"],
 ["spazzola", 26, 3.21, "Ha un manico e setole per sistemare i capelli.", "SPAZ"],
 ["bottiglia", 27, 4.32, "È un contenitore per liquidi con un collo stretto e un tappo.", "BOT"],
 ["forbici", 28, 3.45, "Hanno due lame e due anelli per le dita e servono per tagliare.", "FOR"],
 ["cappello", 29, 4.24, "Si indossa sulla testa.", "CAP"],
 ["ombrellone", 30, 3.17, "È una grande copertura con un palo che fa ombra in spiaggia.", "OM"],
 ["bicicletta", 31, 4.17, "Ha due ruote e si muove pedalando.", "BI"],
 ["setaccio", 32, 3.06, "Ha una rete fine e serve per passare la farina.", "SE"],
 ["grattugia", 33, 2.4, "Ha una superficie metallica forata per ridurre il formaggio in piccoli pezzi.", "GRAT"],
 ["pestello", 34, 2.31, "Si usa con un mortaio per schiacciare gli ingredienti.", "PES"],
 ["rocchetto", 35, 2.28, "È il piccolo supporto attorno a cui è avvolto il filo per cucire.", "ROC"],
 ["uncinetto", 36, 2.67, "È un piccolo attrezzo con un gancio per lavorare il filo.", "UN"],
 ["tenaglia", 37, 2.61, "Ha due ganasce ricurve e serve, ad esempio, a estrarre un chiodo.", "TE"],
 ["sgabello", 38, 3.26, "È un sedile senza schienale.", "SGA"],
 ["bricco", 39, 2.38, "È un piccolo recipiente con manico e beccuccio per versare il latte.", "BRIC"],
 ["clessidra", 40, 2.96, "Misura un intervallo di tempo con la sabbia che scende da una parte all’altra.", "CLES"],
 ["lucchetto", 41, 3.23, "Si apre e si chiude con una chiave per bloccare una catena o un armadietto.", "LUC"],
 ["carrucola", 42, 2.37, "È una ruota con una gola in cui scorre una corda per sollevare un peso.", "CAR"],
 ["gruccia", 43, 2.3, "Serve per appendere i vestiti dentro l’armadio.", "GRUC"],
 ["spatola", 44, 2.88, "È un utensile piatto con un manico per mescolare o raccogliere un impasto.", "SPA"],
 ["pinza", 45, 3.15, "Ha due becchi allungati per afferrare piccoli pezzi.", "PIN"],
 ["raspa", 46, 2.15, "È un attrezzo con denti ruvidi per modellare il legno.", "RA"],
 ["bulino", 47, 2.37, "È un piccolo strumento appuntito con un manico per incidere.", "BU"]
].map(([text,image,zipf,semantic,phonemic])=>({id:'nome-'+image,text,image,zipf,semantic,phonemic,frequency:zipf>=3.3?'alta':'bassa'}));
export const readingWords={
 base:['casa','mano','sole','luna','pane','mela','nave','lago','vaso','tela','cane','gatto'],
 intermedio:['matita','tavolo','limone','gelato','balena','camino','sapone','moneta','patata','divano','carota','banana'],
 avanzato:['biblioteca','bicicletta','ombrellone','falegname','frigorifero','coccodrillo','temporale','marciapiede','asciugamano','scoiattolo','calendario','portafoglio']
};
export const nonwords={
 base:['mepo','lufe','nupo','bafe','pimo','vupa','nufe','tebo','dapu','vufe','zapu','gavu'],
 intermedio:['mepola','nufeto','dapimo','vupale','bafeno','pimota','tegupo','fupina','gaveto','sifuma','lobefu','runepa'],
 avanzato:['brapifeno','splumicato','fradupela','strunapico','glafimuto','prunefalo','sbraputino','flumateco','drupinela','scrafemilo','plufarino','grunepato']
};
export const sentences={
 semplici:{
 base:['Anna beve.','Luca cammina.','Il cane dorme.','La nonna legge.','Il sole splende.','Il gatto corre.'],
 intermedio:['Anna beve un bicchiere d’acqua.','Luca apre la finestra.','Il cane dorme sul tappeto.','La nonna legge un libro.','Il bambino mangia una mela.','Marco prende la giacca.'],
 avanzato:['Ogni mattina Anna compra il pane al negozio.','Il giardiniere annaffia le piante sul balcone.','La bambina appoggia il quaderno sul tavolo.','Dopo pranzo il nonno legge il giornale.','Il treno arriva alla stazione alle cinque.','La signora prepara una minestra calda.']},
 complesse:{
 base:['Anna esce perché c’è il sole.','Quando piove, Luca resta a casa.','Il cane che abbaia è piccolo.','Marco legge mentre Anna cucina.','Se hai sete, bevi dell’acqua.','Il libro che cerchi è qui.'],
 intermedio:['La bambina che indossa il cappotto saluta il nonno.','Prima di uscire, Marco controlla se ha preso le chiavi.','Anna chiude la finestra perché fuori fa freddo.','Quando arriva l’autobus, Luca smette di leggere.','La signora sorride al bambino che gioca in cortile.','Se domani non piove, andremo a fare una passeggiata.'],
 avanzato:['Il libro che Anna aveva prestato a Luca è tornato sullo scaffale.','Sebbene fosse stanco, il nonno ha preparato la cena per tutti.','La signora che abita accanto a noi ha trovato il mazzo di chiavi che cercavamo.','Prima che iniziasse a piovere, Marco aveva già ritirato il bucato.','Se avessi saputo che il negozio era chiuso, avrei comprato il pane prima.','Mentre la bambina cercava il quaderno che aveva perso, sua madre preparava la merenda.']}
};
export const repetition={
 dittonghi:{base:['mai','poi','noi','tuoi','suoi','guai'],intermedio:['fiore','piede','piano','buono','uovo','uomo'],avanzato:['fiume','nuovo','piuma','quadro','suono','scuola']},
 bisillabi:{base:['mela','mano','luna','pane','casa','nave','sole','lago'],intermedio:['gatto','tetto','palla','tazza','penna','mamma','nonno','letto'],avanzato:['treno','prato','grano','frate','scala','scopa','porta','carta']},
 sillabe:{base:['ma ma','pa pa','ta ta','la la','na na','fa fa'],intermedio:['ma pa','pa ta','ta la','na ma','fa va','ba da'],avanzato:['pa ta ca','ma pa ta','la na ma','ba da ga','fa va sa','ta ca pa']}
};
export const mouthMovements=[
 {id:'sorriso',text:'Allarga dolcemente le labbra come in un sorriso, poi rilassale.',image:0,group:'labbra'},
 {id:'arrotonda',text:'Porta delicatamente le labbra in avanti come per un bacio silenzioso, poi rilassale.',image:1,group:'labbra'},
 {id:'apri',text:'Apri la bocca senza forzare, poi richiudila e rilassati.',image:2,group:'mandibola'},
 {id:'lingua',text:'Porta la lingua un poco in avanti, poi riportala in bocca e rilassati.',image:3,group:'lingua'}
];
const items=(bank,prefix,kind)=>bank.map((text,i)=>({id:prefix+'-'+i,text,kind}));
export function oralDeck(mode,level,material,count,random=Math.random){
 let bank;
 if(mode==='denominazione')bank=namingWords.filter(w=>material==='mista'||w.frequency===material).filter(w=>level==='base'?w.text.length<=8:level==='intermedio'?w.text.length<=10:true);
 else if(mode==='dialoghi')bank=dialogueBank(level,material);
 else if(mode==='versi')bank=soundBank(level,material);
 else if(mode==='lettura')bank=[...(material!=='nonparole'?items(readingWords[level],'parola-'+level,'Parola'):[]),...(material!=='parole'?items(nonwords[level],'nonparola-'+level,'Non parola inventata'):[])];
 else if(mode==='frasi')bank=[...(material!=='complesse'?items([...new Set([...sentences.semplici[level],...functionalPhrases[level]])],'frase-semplice-'+level,'Frase semplice'):[]),...(material!=='semplici'?items([...sentences.complesse[level],...complexPhrases[level]],'frase-complessa-'+level,'Frase complessa'):[])];
 else if(mode==='sillabe')bank=items(repetition[material][level],material+'-'+level,material==='dittonghi'?'Parola con dittongo':material==='bisillabi'?'Parola bisillabica':'Sequenza sillabica');
 else if(mode==='bucco'){
  const available=mouthMovements.filter(m=>material==='tutti'||m.group===material),length=level==='base'?1:level==='intermedio'?2:3;
  bank=available.map((m,i)=>({id:'movimenti-'+material+'-'+level+'-'+i,steps:Array.from({length},(_,j)=>available[(i+j)%available.length]),text:'Imita i movimenti, uno alla volta.',kind:length===1?'Movimento singolo':length+' movimenti in sequenza'}));
 }else if(mode==='eloquio'){
  const b=material==='suoni'?speechSounds[level]:material==='parole'?[...new Set([...repetition.bisillabi[level],...readingWords[level]])]:functionalPhrases[level];
  const expanded=material==='frasi'?[...new Set([...b,...functionalPhrases[level]])]:b;bank=items(expanded,'eloquio-'+material+'-'+level,material==='suoni'?'Suoni e sequenze':material==='parole'?'Parola':'Frase funzionale');
 }
 if(!bank?.length)throw Error('Nessuno stimolo disponibile per questa configurazione.');
 return ['denominazione','dialoghi','versi','eloquio'].includes(mode)?uniqueDeck(bank,count,random,item=>mode==='denominazione'?item.image:mode==='eloquio'?item.text.trim().toLocaleLowerCase('it-IT'):item.id):cycleDeck(bank,count,random);
}
export function readingChunks(text){const words=text.split(/\s+/);const size=words.length>8?3:1;const out=[];for(let i=0;i<words.length;i+=size)out.push(words.slice(i,i+size).join(' '));return out;}

// Additional image stimuli: editorial bands for exercise selection, not corpus frequency estimates.
namingWords.push(...[{"id": "nome-48", "text": "cane", "image": 48, "zipf": null, "semantic": "È un animale domestico che abbaia.", "phonemic": "CA", "frequency": "alta", "frequencySource": "editoriale"}, {"id": "nome-49", "text": "gatto", "image": 49, "zipf": null, "semantic": "È un animale domestico che miagola.", "phonemic": "GAT", "frequency": "alta", "frequencySource": "editoriale"}, {"id": "nome-50", "text": "automobile", "image": 50, "zipf": null, "semantic": "È un mezzo di trasporto con quattro ruote.", "phonemic": "AU", "frequency": "alta", "frequencySource": "editoriale"}, {"id": "nome-51", "text": "treno", "image": 51, "zipf": null, "semantic": "Viaggia sui binari.", "phonemic": "TRE", "frequency": "alta", "frequencySource": "editoriale"}, {"id": "nome-52", "text": "fiore", "image": 52, "zipf": null, "semantic": "Ha petali e un gambo.", "phonemic": "FIO", "frequency": "alta", "frequencySource": "editoriale"}, {"id": "nome-53", "text": "letto", "image": 53, "zipf": null, "semantic": "Si usa per dormire.", "phonemic": "LET", "frequency": "alta", "frequencySource": "editoriale"}, {"id": "nome-54", "text": "calzino", "image": 54, "zipf": null, "semantic": "Si indossa sul piede prima della scarpa.", "phonemic": "CAL", "frequency": "alta", "frequencySource": "editoriale"}, {"id": "nome-55", "text": "pettine", "image": 55, "zipf": null, "semantic": "Ha denti vicini e serve per sistemare i capelli.", "phonemic": "PET", "frequency": "alta", "frequencySource": "editoriale"}, {"id": "nome-56", "text": "spugna", "image": 56, "zipf": null, "semantic": "Assorbe acqua e serve per lavare.", "phonemic": "SPU", "frequency": "alta", "frequencySource": "editoriale"}, {"id": "nome-57", "text": "sapone", "image": 57, "zipf": null, "semantic": "Si usa con l’acqua per lavare le mani.", "phonemic": "SA", "frequency": "alta", "frequencySource": "editoriale"}, {"id": "nome-58", "text": "occhiali", "image": 58, "zipf": null, "semantic": "Si portano davanti agli occhi per vedere meglio.", "phonemic": "OC", "frequency": "alta", "frequencySource": "editoriale"}, {"id": "nome-59", "text": "cucchiaio", "image": 59, "zipf": null, "semantic": "È una posata per mangiare la minestra.", "phonemic": "CUC", "frequency": "alta", "frequencySource": "editoriale"}, {"id": "nome-60", "text": "apriscatole", "image": 60, "zipf": null, "semantic": "Serve per aprire un barattolo di metallo.", "phonemic": "A", "frequency": "bassa", "frequencySource": "editoriale"}, {"id": "nome-61", "text": "colino", "image": 61, "zipf": null, "semantic": "Serve per filtrare un liquido e trattenere i residui.", "phonemic": "CO", "frequency": "bassa", "frequencySource": "editoriale"}, {"id": "nome-62", "text": "schiumarola", "image": 62, "zipf": null, "semantic": "È un utensile da cucina con una parte forata.", "phonemic": "SCHIU", "frequency": "bassa", "frequencySource": "editoriale"}, {"id": "nome-63", "text": "binocolo", "image": 63, "zipf": null, "semantic": "Si porta davanti agli occhi per osservare oggetti lontani.", "phonemic": "BI", "frequency": "bassa", "frequencySource": "editoriale"}, {"id": "nome-64", "text": "compasso", "image": 64, "zipf": null, "semantic": "Ha due bracci e serve per disegnare cerchi.", "phonemic": "COM", "frequency": "bassa", "frequencySource": "editoriale"}, {"id": "nome-65", "text": "pialla", "image": 65, "zipf": null, "semantic": "Serve per rendere liscia una superficie di legno.", "phonemic": "PIAL", "frequency": "bassa", "frequencySource": "editoriale"}, {"id": "nome-66", "text": "incudine", "image": 66, "zipf": null, "semantic": "È il blocco di metallo su cui il fabbro lavora con il martello.", "phonemic": "IN", "frequency": "bassa", "frequencySource": "editoriale"}, {"id": "nome-67", "text": "manovella", "image": 67, "zipf": null, "semantic": "Si gira con la mano per azionare un meccanismo.", "phonemic": "MA", "frequency": "bassa", "frequencySource": "editoriale"}, {"id": "nome-68", "text": "morsa", "image": 68, "zipf": null, "semantic": "Stringe e tiene fermo un pezzo sul banco di lavoro.", "phonemic": "MOR", "frequency": "bassa", "frequencySource": "editoriale"}, {"id": "nome-69", "text": "cucitrice", "image": 69, "zipf": null, "semantic": "Unisce i fogli con punti metallici.", "phonemic": "CU", "frequency": "bassa", "frequencySource": "editoriale"}, {"id": "nome-70", "text": "campanello", "image": 70, "zipf": null, "semantic": "Si preme vicino alla porta per avvisare chi è in casa.", "phonemic": "CAM", "frequency": "bassa", "frequencySource": "editoriale"}, {"id": "nome-71", "text": "termometro", "image": 71, "zipf": null, "semantic": "Serve per misurare la temperatura.", "phonemic": "TER", "frequency": "bassa", "frequencySource": "editoriale"}]);
readingWords.base.push(...["dito", "rosa", "neve", "rete", "riso", "pera", "fata", "ramo", "topo", "vela", "buca", "muro"]);
readingWords.intermedio.push(...["coperta", "cuscino", "tappeto", "bottone", "valigia", "tendina", "limata", "salame", "lumaca", "pecora", "tacchino", "mulino"]);
readingWords.avanzato.push(...["aspirapolvere", "lavastoviglie", "ferrovia", "portamonete", "termosifone", "parrucchiere", "melanzana", "fotografia", "strumento", "quadrifoglio", "arcobaleno", "tartaruga"]);
nonwords.base.push(...["nape", "fepo", "tuma", "vemo", "dofi", "zepa", "rufe", "bupo", "sami", "gufe", "pafu", "lobi"]);
nonwords.intermedio.push(...["nupela", "tafimo", "lodape", "gufena", "ramupo", "votina", "bupelo", "sanufi", "pafoma", "zunape", "fegulo", "dovemi"]);
nonwords.avanzato.push(...["plafuneto", "sgrupamilo", "frunepica", "drabufeno", "stravupela", "glonafimo", "pradumeco", "sclafoneta", "brunapilo", "fladumera", "gronupato", "sprimavelo"]);
sentences.semplici.base.push(...["La mamma canta.", "Il papà guida.", "La luce brilla.", "Marta disegna.", "Il pesce nuota.", "La porta cigola."]);
sentences.semplici.intermedio.push(...["Il nonno chiude il cancello.", "Sara versa il latte nella tazza.", "Il gatto salta sulla sedia.", "La ragazza piega il maglione.", "Paolo lava una pera.", "Il postino suona il campanello."]);
sentences.semplici.avanzato.push(...["Ogni sera la signora prepara la tavola per due.", "Il vicino porta il cane a passeggiare nel parco.", "La sarta cuce un bottone sulla camicia blu.", "Gli amici aspettano il treno sul binario due.", "Il bambino ripone i pennarelli nel cassetto.", "La cuoca taglia le carote per la minestra."]);
sentences.complesse.base.push(...["Luca ride quando vede il cane.", "La tazza che vuoi è rossa.", "Se piove, porto l’ombrello.", "Anna ascolta mentre Marco parla.", "La borsa è qui, ma le chiavi no.", "Resto a casa perché sono stanco."]);
sentences.complesse.intermedio.push(...["Il ragazzo che porta gli occhiali apre la porta.", "Se il treno arriva in orario, saremo a casa per cena.", "Mentre la mamma legge, il bambino disegna.", "Prima di apparecchiare, Sara pulisce il tavolo.", "Il pane che ho comprato è ancora caldo.", "Quando la luce diventa verde, i pedoni attraversano."]);
sentences.complesse.avanzato.push(...["La borsa che Paolo aveva dimenticato sull’autobus è stata ritrovata dall’autista.", "Dopo che il temporale era finito, siamo usciti a controllare le piante sul balcone.", "Se la farmacia fosse stata aperta, avrei comprato anche il sapone.", "Mentre cercavo il numero che mi avevi scritto, il telefono ha smesso di squillare.", "Sebbene il negozio fosse affollato, la commessa ci ha aiutati a scegliere con calma.", "Il vicino a cui avevamo affidato le chiavi ha annaffiato le piante durante la nostra assenza."]);
repetition.dittonghi.base.push(...["vai", "dai", "fai", "sei", "lei", "vuoi"]);
repetition.dittonghi.intermedio.push(...["fieno", "lieve", "miele", "ruota", "sedia", "piove"]);
repetition.dittonghi.avanzato.push(...["piatto", "guida", "quiete", "pietra", "nuoto", "fiamma"]);
repetition.bisillabi.base.push(...["dito", "rosa", "pera", "muro", "neve", "rete"]);
repetition.bisillabi.intermedio.push(...["bocca", "notte", "colla", "pacco", "zucca", "gonna"]);
repetition.bisillabi.avanzato.push(...["frutta", "spiga", "vetro", "torta", "cervo", "campo"]);
repetition.sillabe.base.push(...["ba ba", "da da", "va va", "sa sa", "ca ca", "ga ga"]);
repetition.sillabe.intermedio.push(...["la ma", "da ba", "ca ta", "sa fa", "ga da", "va fa"]);
repetition.sillabe.avanzato.push(...["ca ta pa", "ga da ba", "sa fa va", "na la ma", "pa ca ta", "ba ga da"]);

// Broad, balanced practice material. No clinical speech assessment is inferred.
const syllableRows=['pa pe pi po pu','ta te ti to tu','ca che chi co cu','ba be bi bo bu','da de di do du','ga ghe ghi go gu','fa fe fi fo fu','va ve vi vo vu','sa se si so su','la le li lo lu','ma me mi mo mu','na ne ni no nu'].map(r=>r.split(' '));
export const speechSounds={base:[...new Set(['a','e','i','o','u',...syllableRows.flat()])],intermedio:[],avanzato:[]};
for(let r=0;r<syllableRows.length;r++)for(let v=0;v<5;v++){speechSounds.intermedio.push(syllableRows[r][v]+' '+syllableRows[(r+3)%12][(v+1)%5]);speechSounds.avanzato.push([syllableRows[r][v],syllableRows[(r+4)%12][(v+2)%5],syllableRows[(r+8)%12][(v+4)%5]].join(' '));}
const animalNames=['mucca','pecora','cavallo','maiale','gallo','anatra','leone','asino','capra','oca','rana','gufo','corvo','ape'];
const soundIndices=[2,3,4,5,6,7,16,17,18,19,20,21,22,23];
for(let i=0;i<animalNames.length;i++){const text=animalNames[i];namingWords.push({id:'nome-animale-'+i,text,image:'sound:'+soundIndices[i],zipf:null,semantic:'È un animale.',phonemic:text.slice(0,2).toUpperCase(),frequency:'alta',frequencySource:'editoriale'});}
for(const text of ['Casa','Palla','Gelato','Palloncino','Razzo','Pizza','Elefante'])namingWords.push({id:'nome-oggetto-'+text.toLowerCase(),text:text.toLowerCase(),image:'object:'+text,zipf:null,semantic:({Casa:'È un’abitazione.',Palla:'Si usa per giocare.',Gelato:'È un dolce freddo.',Palloncino:'Si gonfia con aria o gas.',Razzo:'È un mezzo che può viaggiare nello spazio.',Pizza:'È un alimento cotto al forno.',Elefante:'È un grande animale con la proboscide.'})[text],phonemic:text.slice(0,2).toUpperCase(),frequency:'alta',frequencySource:'editoriale'});
