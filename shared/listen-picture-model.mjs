// Fixed stimulus bank: every word has a corresponding image in the shared atlas.
export const words=[
 ['Mela','cibo'],['Occhiali','oggetti'],['Telefono','oggetti'],['Chiave','oggetti'],['Scarpa','oggetti'],['Sedia','casa'],['Auto','trasporti'],['Fiore','natura'],['Gatto','animali'],['Casa','casa'],['Palla','gioco'],['Gelato','cibo'],['Palloncino','gioco'],['Cane','animali'],['Razzo','trasporti'],['Pizza','cibo'],['Elefante','animali']
,
 ['Banana','cibo'],
 ['Pera','cibo'],
 ['Limone','cibo'],
 ['Pane','cibo'],
 ['Tazza','cucina'],
 ['Piatto','cucina'],
 ['Libro','oggetti'],
 ['Penna','oggetti'],
 ['Orologio','oggetti'],
 ['Ombrello','oggetti'],
 ['Spazzola','oggetti'],
 ['Bottiglia','cucina'],
 ['Forbici','oggetti'],
 ['Cappello','abbigliamento'],
 ['Ombrellone','oggetti'],
 ['Bicicletta','trasporti'],
 ['Setaccio','cucina'],
 ['Grattugia','cucina'],
 ['Pestello','cucina'],
 ['Rocchetto','oggetti'],
 ['Uncinetto','oggetti'],
 ['Tenaglia','oggetti'],
 ['Sgabello','casa'],
 ['Bricco','cucina'],
 ['Clessidra','oggetti'],
 ['Lucchetto','oggetti'],
 ['Carrucola','oggetti'],
 ['Gruccia','oggetti'],
 ['Spatola','cucina'],
 ['Pinza','oggetti'],
 ['Raspa','oggetti'],
 ['Bulino','oggetti'],
 ['Bicchiere','cucina'],
 ['Forchetta','cucina'],
 ['Carota','cibo'],
 ['Ditale','oggetti'],
 ['Cavatappi','cucina'],
 ['Molletta','oggetti'],
 ['Imbuto','cucina'],
 ['Mestolo','cucina'],
 ['Cesoie','oggetti'],
 ['Mattarello','cucina'],
 ['Schiaccianoci','cucina']
].map(([name,group])=>({name,group}));
export const levels={base:{count:2},intermedio:{count:4},avanzato:{count:6}};

for(const [name,group] of [["Cane", "oggetti"], ["Gatto", "oggetti"], ["Treno", "oggetti"], ["Fiore", "oggetti"], ["Letto", "oggetti"], ["Calzino", "oggetti"], ["Pettine", "oggetti"], ["Spugna", "oggetti"], ["Sapone", "oggetti"], ["Occhiali", "oggetti"], ["Cucchiaio", "oggetti"], ["Apriscatole", "oggetti"], ["Colino", "oggetti"], ["Schiumarola", "oggetti"], ["Binocolo", "oggetti"], ["Compasso", "oggetti"], ["Pialla", "oggetti"], ["Incudine", "oggetti"], ["Manovella", "oggetti"], ["Morsa", "oggetti"], ["Cucitrice", "oggetti"], ["Campanello", "oggetti"], ["Termometro", "oggetti"]]){if(!words.some(w=>w.name===name))words.push({name,group});}
export function shuffle(items,random=Math.random){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
export function makeDeck(count,random=Math.random){return shuffle(words,random).slice(0,Math.max(0,Math.floor(count)));}
export function choicesFor(target,level,random=Math.random){const count=(levels[level]||levels.base).count,others=words.filter(w=>w.name!==target.name);let distractors;
 if(level==='base')distractors=shuffle(others.filter(w=>w.group!==target.group),random);
 else distractors=[...shuffle(others.filter(w=>w.group===target.group),random),...shuffle(others.filter(w=>w.group!==target.group),random)];
 return shuffle([target,...distractors.slice(0,count-1)],random);
}
