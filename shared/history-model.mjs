const shuffle=(items,random=Math.random)=>{const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
// Original labels, verified dates. Sources are retained with each event.
export const famousEvents=[
 {id:'unita',title:'Proclamazione del Regno d’Italia',date:'1861-03-17',theme:'societa',symbol:'flag',source:'https://www.senato.it/CESUS/17marzo2026/'},
 {id:'liberazione',title:'Liberazione: il 25 aprile',date:'1945-04-25',theme:'societa',symbol:'flag',source:'https://presidenza.governo.it/ufficio_cerimoniale/cerimoniale/giornate.html'},
 {id:'repubblica',title:'Referendum: scelta della Repubblica',date:'1946-06-02',theme:'societa',symbol:'vote',source:'https://archivio.quirinale.it/aspr/archivi/HIST-001-000146/costituzione-della-repubblica-italiana'},
 {id:'costituzione',title:'Entra in vigore la Costituzione',date:'1948-01-01',theme:'societa',symbol:'book',source:'https://archivio.quirinale.it/aspr/archivi/HIST-001-000146/costituzione-della-repubblica-italiana'},
 {id:'rai',title:'Inizio della TV regolare RAI',date:'1954-01-03',theme:'societa',symbol:'tv',source:'https://www.teche.rai.it/2025/09/la-tv-compie-70-anni/'},
 {id:'roma-trattati',title:'Firma dei Trattati di Roma',date:'1957-03-25',theme:'societa',symbol:'book',source:'https://www.europarl.europa.eu/about-parliament/en/in-the-past/the-parliament-and-the-treaties/treaty-of-rome'},
 {id:'berlino',title:'Apertura del Muro di Berlino',date:'1989-11-09',theme:'societa',symbol:'wall',source:'https://www.bundesregierung.de/breg-de/schwerpunkte/deutsche-einheit/die-mauer-ist-offen--403858'},
 {id:'euro',title:'Monete e banconote in euro',date:'2002-01-01',theme:'societa',symbol:'coin',source:'https://www.consilium.europa.eu/it/history/'},
 {id:'atene',title:'Prime Olimpiadi moderne: apertura',date:'1896-04-06',theme:'scienza-sport',symbol:'medal',source:'https://www.olympics.com/ioc/olympic-anthem?displayAsWebViewlight=true'},
 {id:'marconi',title:'Marconi: segnale radio transatlantico',date:'1901-12-12',theme:'scienza-sport',symbol:'radio',source:'https://www.fgm.it/_MG/scritti%20di%20marconi/la%20radiotelegrafia1922.pdf'},
 {id:'wright',title:'Primi voli a motore dei Wright',date:'1903-12-17',theme:'scienza-sport',symbol:'plane',source:'https://www.nps.gov/places/000/first-flight-landing.htm'},
 {id:'roma-olimpiadi',title:'Apertura delle Olimpiadi di Roma',date:'1960-08-25',theme:'scienza-sport',symbol:'medal',source:'https://www.olympics.com/ioc/olympic-anthem?displayAsWebViewlight=true'},
 {id:'gagarin',title:'Gagarin, primo uomo nello spazio',date:'1961-04-12',theme:'scienza-sport',symbol:'rocket',source:'https://science.nasa.gov/resource/yuri-gagarin-first-human-in-space/'},
 {id:'luna',title:'Apollo 11: allunaggio di Eagle',date:'1969-07-20',theme:'scienza-sport',symbol:'moon',source:'https://nssdc.gsfc.nasa.gov/planetary/lunar/apollo11info.html'},
 {id:'mondiali',title:'L’Italia vince i Mondiali in Spagna',date:'1982-07-11',theme:'scienza-sport',symbol:'ball',source:'https://www.fifa.com/en/tournaments/mens/worldcup/articles/italy-germany-matches'},
 {id:'iss',title:'ISS: lancio del primo modulo',date:'1998-11-20',theme:'scienza-sport',symbol:'rocket',source:'https://www.esa.int/articles/happy-birthday-space-station'}
];
export const holidaySource='https://presidenza.governo.it/ufficio_cerimoniale/cerimoniale/giornate.html';
export const annualHolidays=[['Capodanno',1,1],['Epifania',1,6],['Liberazione',4,25],['Festa del lavoro',5,1],['Festa della Repubblica',6,2],['Ferragosto',8,15],['Ognissanti',11,1],['Immacolata',12,8],['Natale',12,25],['Santo Stefano',12,26]].map(([name,month,day])=>({name,month,day}));
export function holidayTask(random=Math.random){const chosen=shuffle(annualHolidays,random).slice(0,6).sort((a,b)=>a.month-b.month||a.day-b.day);return {kind:'holidays',title:'Riordina le festività nell’anno, partendo da gennaio',answer:chosen.map(x=>x.name),note:'Si usano festività con data fissa, da gennaio a dicembre. Pasqua e Pasquetta non sono incluse.'};}
export function eventRound(mode,level,theme,random=Math.random){const count=mode==='order'?({base:4,intermedio:5,avanzato:6}[level]):({base:3,intermedio:4,avanzato:6}[level]);const bank=famousEvents.filter(e=>(theme==='misti'||e.theme===theme)&&(level!=='base'||!['atene','wright','iss','roma-trattati'].includes(e.id)));if(!count||bank.length<count)throw Error('Configurazione cronologica non disponibile');const selected=shuffle(bank,random).slice(0,count);return {events:shuffle(selected,random),dates:shuffle(selected,random),answer:[...selected].sort((a,b)=>a.date.localeCompare(b.date))};}
export function eventDate(event,level){if(level==='base')return event.date.slice(0,4);const [year,month,day]=event.date.split('-').map(Number);return day+' '+['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'][month-1]+' '+year;}
