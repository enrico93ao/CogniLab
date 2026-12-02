// Each adjacent pair has a stated relation. These are proposed chains, not the
// only possible semantic associations between the endpoints.
const rows={
base:[
 ['SOLE CALDO ESTATE VACANZA MARE SABBIA SPIAGGIA','Il sole scalda|In estate fa caldo|Le vacanze estive|Vacanze al mare|Sabbia sulla costa|La spiaggia è sabbiosa'],
 ['PANE FORNO CALORE FUOCO LEGNA ALBERO FOGLIA','Il pane cuoce nel forno|Il forno produce calore|Il fuoco scalda|La legna alimenta il fuoco|La legna viene dagli alberi|Le foglie crescono sull’albero'],
 ['GATTO PELO SPAZZOLA CAPELLI PETTINE DENTI BOCCA','Il gatto ha il pelo|Spazzolare il pelo|Spazzola per capelli|Il pettine sistema i capelli|Il pettine ha denti|I denti sono nella bocca'],
 ['MARE SABBIA CASTELLO RE CORONA TESTA CAPPELLO','Sabbia in riva al mare|Castello di sabbia|Il re abita nel castello|La corona del re|La corona si porta sulla testa|Il cappello copre la testa'],
 ['LIBRO PAGINA SCRITTURA PENNA INCHIOSTRO NERO NOTTE','Un libro ha pagine|La pagina contiene scrittura|Si scrive con la penna|La penna contiene inchiostro|Inchiostro nero|La notte è buia'],
 ['CAFFÈ TAZZINA ZUCCHERO DOLCE TORTA FESTA REGALO','Il caffè nella tazzina|Zucchero nella tazzina|Lo zucchero è dolce|La torta è un dolce|Torta per una festa|Regalo per una festa'],
 ['MELA FRUTTO ALBERO RAMO FOGLIA VERDE ERBA','La mela è un frutto|I frutti crescono sugli alberi|Il ramo è parte dell’albero|La foglia cresce sul ramo|Una foglia verde|L’erba è verde'],
 ['TRENO BINARIO STAZIONE VIAGGIO VALIGIA VACANZA ESTATE','Il treno corre sul binario|Binari in stazione|Si parte per un viaggio dalla stazione|Valigia da viaggio|Valigia per le vacanze|Vacanze estive'],
 ['PALLA GIOCO BAMBINO PARCO ERBA PRATO FIORE','La palla serve per giocare|Il bambino gioca|Il bambino va al parco|Erba nel parco|Il prato è coperto d’erba|Fiore nel prato'],
 ['ACQUA SETE BICCHIERE TAVOLA CENA PIATTO CUCINA','L’acqua disseta|Si beve dal bicchiere|Il bicchiere sulla tavola|Si cena a tavola|Il piatto per la cena|Piatti in cucina'],
 ['CASA PORTA CHIAVE SERRATURA METALLO ORO ANELLO','La porta della casa|La chiave apre la porta|La chiave entra nella serratura|Serratura metallica|L’oro è un metallo|Un anello d’oro'],
 ['LATTE BIANCO NUVOLA PIOGGIA OMBRELLO MANICO BORSA','Il latte è bianco|Una nuvola bianca|La pioggia viene dalle nuvole|L’ombrello ripara dalla pioggia|Il manico dell’ombrello|Il manico della borsa'],
 ['SCARPA PIEDE CAMMINARE STRADA AUTO RUOTA BICICLETTA','La scarpa sul piede|I piedi servono per camminare|Camminare per strada|Auto sulla strada|La ruota dell’auto|Le ruote della bicicletta'],
 ['OROLOGIO TEMPO MINUTO SECONDO PIATTO CENA TAVOLA','L’orologio misura il tempo|Il minuto misura il tempo|Il minuto è fatto di secondi|Il secondo piatto|Un piatto per cena|La cena a tavola'],
 ['MUSICA CANZONE VOCE PAROLA LETTERA BUSTA POSTA','La canzone è musica|Si canta con la voce|La voce pronuncia parole|Una parola è fatta di lettere|Lettera nella busta|La busta va alla posta'],
 ['NEVE INVERNO FREDDO COPERTA LETTO CUSCINO SONNO','La neve in inverno|In inverno fa freddo|La coperta ripara dal freddo|La coperta sul letto|Il cuscino sul letto|Il cuscino per dormire'],
 ['GIARDINO FIORE PROFUMO NASO VISO OCCHIO VEDERE','Fiore in giardino|Il fiore profuma|Si sente il profumo con il naso|Il naso è sul viso|L’occhio è sul viso|L’occhio serve per vedere'],
 ['BAGNO SAPONE SCHIUMA ACQUA RUBINETTO LAVANDINO SPECCHIO','Il sapone in bagno|Il sapone fa schiuma|Schiuma e acqua per lavare|L’acqua esce dal rubinetto|Il rubinetto del lavandino|Specchio sopra il lavandino'],
 ['SCUOLA MAESTRA LEZIONE QUADERNO FOGLIO MATITA DISEGNO','La maestra a scuola|La maestra tiene la lezione|Appunti sul quaderno|Il foglio del quaderno|Matita sul foglio|Il disegno a matita'],
 ['GALLINA UOVO FRITTATA PADELLA CUCINA CUOCO CAPPELLO','La gallina fa l’uovo|La frittata con le uova|La frittata cuoce in padella|La padella in cucina|Il cuoco lavora in cucina|Il cappello del cuoco']
],
intermedio:[
 ['LINGUA PAROLA VOCABOLARIO INDICE PAGINA LIBRO BIBLIOTECA','La lingua usa parole|Il vocabolario raccoglie parole|L’indice del vocabolario|L’indice rimanda alla pagina|La pagina del libro|Il libro in biblioteca'],
 ['MISTERO INDAGINE INDIZIO IMPRONTA DITO MANO GUANTO','Si indaga su un mistero|L’indagine cerca indizi|L’impronta è un indizio|L’impronta del dito|Il dito della mano|Il guanto copre la mano'],
 ['TEATRO PALCO SIPARIO TENDA FINESTRA VETRO BOTTIGLIA','Il palco del teatro|Il sipario chiude il palco|Il sipario è una tenda|La tenda alla finestra|Il vetro della finestra|La bottiglia di vetro'],
 ['STAMPA QUOTIDIANO NOTIZIA ULTIMA SPIAGGIA MARE ONDA','Il quotidiano è stampa|Il quotidiano dà notizie|L’ultima notizia|L’espressione ultima spiaggia|La spiaggia sul mare|L’onda del mare'],
 ['MUSICA SPETTACOLO PUBBLICO APPLAUSO MANI DITA ANELLO','Spettacolo musicale|Il pubblico assiste allo spettacolo|Il pubblico applaude|Si applaude con le mani|Le dita della mano|L’anello al dito'],
 ['MEMORIA RICORDO FOTOGRAFIA ALBUM PAGINA LIBRO AUTORE','La memoria conserva ricordi|La fotografia richiama un ricordo|Fotografie nell’album|La pagina dell’album|La pagina del libro|L’autore del libro'],
 ['GIUDICE LEGGE DIRITTO ROVESCIO TENNIS RETE PESCA','Il giudice applica la legge|La legge riguarda il diritto|Diritto e rovescio|Il rovescio nel tennis|La rete da tennis|La rete da pesca'],
 ['ORIZZONTE LONTANO DISTANZA METRO MISURA ABITO SARTO','L’orizzonte è lontano|Lontano indica distanza|Il metro misura la distanza|Il metro è una misura|Abito su misura|Il sarto fa l’abito'],
 ['ENERGIA CORRENTE FIUME VALLE MONTAGNA CIMA NEVE','La corrente elettrica porta energia|La corrente del fiume|Il fiume percorre la valle|La valle tra montagne|La cima della montagna|Neve sulla cima'],
 ['SCACCHI REGINA APE MIELE DOLCE ZUCCHERO CANNA','La regina negli scacchi|L’ape regina|L’ape produce miele|Il miele è dolce|Lo zucchero è dolce|Zucchero di canna'],
 ['VIAGGIO METRO LINEA CONFINE STATO GOVERNO MINISTRO','Viaggiare in metro|La linea della metro|La linea di confine|Il confine dello Stato|Il governo dello Stato|Il ministro nel governo'],
 ['NAVIGAZIONE INTERNET ACCESSO PASSWORD PROTEZIONE SICUREZZA CINTURA','Navigare in Internet|Accesso a Internet|La password per accedere|La password protegge|La protezione dà sicurezza|La cintura di sicurezza'],
 ['CIRCO PAGLIACCIO TRUCCO VISO BELLEZZA CURA MEDICO','Il pagliaccio nel circo|Il trucco del pagliaccio|Il trucco sul viso|Bellezza del viso|Cura della bellezza|Il medico cura'],
 ['RADIO ONDA MARE PORTO NAVE VIAGGIO BAGAGLIO','Le onde radio|Le onde del mare|Il porto sul mare|La nave nel porto|Il viaggio in nave|Il bagaglio da viaggio'],
 ['MONTAGNA CATENA ANELLO ORO PREZIOSO GIOIELLO COLLANA','Catena montuosa|L’anello di una catena|Un anello d’oro|L’oro è prezioso|Il gioiello è prezioso|La collana è un gioiello'],
 ['PIANTA RADICE DENTE BOCCA LINGUA PAROLA DISCORSO','La radice della pianta|La radice del dente|Il dente nella bocca|La lingua nella bocca|La lingua produce parole|Le parole formano un discorso'],
 ['PENNA PIUMA UCCELLO NIDO RAMO ALBERO BOSCO','Penna e piuma di un uccello|La piuma dell’uccello|Il nido dell’uccello|Il nido su un ramo|Il ramo dell’albero|Gli alberi nel bosco'],
 ['CHIAVE MUSICA NOTA QUADERNO SCUOLA CLASSE ALUNNO','La chiave musicale|La nota musicale|Una nota sul quaderno|Il quaderno a scuola|La classe della scuola|L’alunno nella classe'],
 ['CALCIO PALLA GOMMA MATITA FOGLIO CARTA GIORNALE','La palla da calcio|La palla di gomma|La gomma cancella la matita|La matita sul foglio|Il foglio di carta|Il giornale di carta'],
 ['OCCHIO VISTA PANORAMA MONTAGNA SENTIERO PASSO SCARPA','La vista dell’occhio|Una vista panoramica|Panorama di montagna|Il sentiero di montagna|Il passo sul sentiero|La scarpa accompagna il passo']
],
avanzato:[
 ['ALGORITMO LOGICA DEDUZIONE INVESTIGATORE LENTE CONTATTO OCCHIO','L’algoritmo segue una logica|Deduzione logica|L’investigatore usa la deduzione|La lente dell’investigatore|Lente a contatto|Il contatto con l’occhio'],
 ['PROSPETTIVA PUNTO VISTA OCCHIO AGO FILO CUCITO','Punto di prospettiva|Punto di vista|La vista dell’occhio|La cruna è l’occhio dell’ago|Il filo nell’ago|Il filo per il cucito'],
 ['METAMORFOSI CAMBIAMENTO STATO CIVILE MATRIMONIO ANELLO ORO','Metamorfosi è cambiamento|Cambiamento di stato|Stato civile|Il matrimonio cambia lo stato civile|L’anello del matrimonio|L’anello d’oro'],
 ['ARCHITETTO PROGETTO CASA FONDAZIONE ASSOCIAZIONE SOCIO QUOTA','L’architetto fa il progetto|Il progetto della casa|La fondazione della casa|Fondazione e associazione sono enti|Il socio dell’associazione|La quota del socio'],
 ['SOCIETÀ CONTRATTO FIRMA AUTORE OPERA LIRICA VOCE','Contratto di società|La firma sul contratto|La firma dell’autore|L’opera dell’autore|Opera lirica|La voce nella lirica'],
 ['EVOLUZIONE SPECIE TIPO CARATTERE TRATTO PENNA STILO','L’evoluzione delle specie|Specie e tipo indicano un genere|Il tipo di carattere|Tratto del carattere|Il tratto della penna|La penna a stilo'],
 ['LINGUISTICA SEMANTICA SIGNIFICATO PROFONDO ROSSO SANGUE FREDDO','La semantica nella linguistica|La semantica studia il significato|Significato profondo|L’espressione profondo rosso|Il sangue è rosso|L’espressione sangue freddo'],
 ['ASTRONOMIA COSTELLAZIONE ORSA MAGGIORE ETÀ MEDIA VOTO','L’astronomia studia le costellazioni|La costellazione dell’Orsa|Orsa Maggiore|La maggiore età|L’età media|La media dei voti'],
 ['ECONOMIA VALUTA SCAMBIO OPINIONE PUBBLICA RELAZIONE RAPPORTO','La valuta nell’economia|Lo scambio di valuta|Scambio di opinione|Opinione pubblica|Relazione pubblica|Relazione e rapporto sono sinonimi in questo senso'],
 ['BIOLOGIA CELLULA NUCLEO CENTRALE POLIZIA ORDINE ALFABETICO','La biologia studia la cellula|Il nucleo della cellula|Il nucleo è la parte centrale|La centrale di polizia|La polizia tutela l’ordine|Ordine alfabetico'],
 ['OROLOGIO TEMPO VERBALE LINGUA MADRE FAMIGLIA CASA','L’orologio misura il tempo|Tempo verbale|La lingua ha forme verbali|Lingua madre|La madre nella famiglia|La casa della famiglia'],
 ['CHIMICA ELEMENTO TAVOLA PERIODICA RIVISTA LETTURA LIBRO','Elemento chimico|La tavola degli elementi|Tavola periodica|Una rivista è una pubblicazione periodica|La lettura della rivista|La lettura del libro'],
 ['GEOLOGIA STRATO ATMOSFERA PRESSIONE ARTERIOSA SANGUE CUORE','La geologia studia gli strati|Gli strati dell’atmosfera|La pressione atmosferica|Pressione arteriosa|Il sangue nelle arterie|Il cuore pompa il sangue'],
 ['CARTA CREDITO FIDUCIA AMICO CUORE BATTITO RITMO','Carta di credito|Dare credito significa dare fiducia|Fiducia in un amico|Amico del cuore|Il battito del cuore|Il ritmo del battito'],
 ['CAVALLO BATTAGLIA CAMPO FIORE PROFUMO ESSENZA NATURA','L’espressione cavallo di battaglia|Campo di battaglia|Fiore di campo|Il profumo del fiore|L’essenza di un profumo|L’essenza è la natura di qualcosa'],
 ['PONTE ARCO FRECCIA BERSAGLIO CENTRO CITTÀ PIAZZA','Il ponte ad arco|Arco e freccia|La freccia colpisce il bersaglio|Il centro del bersaglio|Il centro della città|La piazza della città'],
 ['BANCA CONTO CORRENTE FIUME LETTO RIPOSO PAUSA','Il conto in banca|Conto corrente|La corrente del fiume|Il letto del fiume|Il letto per riposare|La pausa è riposo'],
 ['STELLA CINEMA SCHERMO PROTEZIONE SOLARE ENERGIA LAVORO','Una stella del cinema|Lo schermo del cinema|Uno schermo è una protezione|Protezione solare|Energia solare|L’energia consente lavoro'],
 ['RETE INTERNET SITO ARCHEOLOGICO SCAVO TERRA PIANETA','La rete Internet|Il sito Internet|Sito archeologico|Lo scavo archeologico|Si scava nella terra|La Terra è un pianeta'],
 ['COLONNA VERTEBRALE SCHIENA SPALLA TEATRO ATTO DOCUMENTO','Colonna vertebrale|La colonna nella schiena|La spalla vicino alla schiena|La spalla è un ruolo teatrale|L’atto nel teatro|Un atto è un documento']
]};
export const chains=Object.fromEntries(Object.entries(rows).map(([level,items])=>[level,items.map(([words])=>words.split(' '))]));
export const chainLinks=Object.fromEntries(Object.values(rows).flat().map(([words,links])=>[words.split(' ').join('|'),links.split('|')]));
export function normalizeWord(value){return String(value).trim().toLocaleUpperCase('it-IT').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ');}
export function drawChain(level,bags,random=Math.random){if(!chains[level])throw Error('Livello non disponibile');let bag=bags[level];if(!bag?.length){bag=chains[level].map((_,i)=>i);for(let i=bag.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[bag[i],bag[j]]=[bag[j],bag[i]];}if(bags.last?.[level]===bag.at(-1)&&bag.length>1)[bag[0],bag[bag.length-1]]=[bag.at(-1),bag[0]];bags[level]=bag;}const next=bag.pop();(bags.last||={})[level]=next;return [...chains[level][next]];}
