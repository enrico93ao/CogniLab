# Ampliamento Linguaggio — 26 novembre 2026

Sei attività nuove, sei attività precedenti con caratteri più grandi e immagini aggiornate, cinque attività linguistiche storiche con tipografia e comandi più leggibili. Il catalogo comprende ora 50 esercizi. Nessun account o risultato reale è stato usato per i test.

## Nuove attività

| Attività | Materiale e livelli |
| --- | --- |
| Denomina le immagini | 48 immagini realistiche. Frequenza alta/bassa relativa al set o mista. Base: nomi fino a 8 lettere; intermedio fino a 10; avanzato intero gruppo. Indizi semantici, inizio della parola, nome scritto e modello audio facoltativi. Nessun nome nell’etichetta accessibile dell’immagine prima dell’aiuto. |
| Leggi parole e non parole | 36 parole e 36 sequenze inventate, separate o mescolate. Livelli per lunghezza e complessità grafemica. Le non parole non hanno modello di sintesi vocale, che potrebbe alterarne la lettura. |
| Leggi le frasi | 18 frasi semplici e 18 complesse. Lunghezza e struttura graduate per livello. Modello sonoro e scansione visiva facoltativi. |
| Ripeti suoni e sillabe | Parole contenenti dittonghi, parole bisillabiche, sequenze sillabiche. Difficoltà distinta per ciascun materiale. I dittonghi sono presentati dentro parole, per evitare letture ambigue di vocali isolate da parte della sintesi vocale. |
| Aprassia bucco-facciale | Imitazione di sorriso a labbra chiuse, arrotondamento, apertura e protrusione della lingua. Selezione del distretto, uno/due/tre movimenti; immagine e consegna per ciascun passo. Tutti i passi devono essere mostrati prima del pulsante di dichiarazione della sequenza. Nessuna resistenza, manipolazione, alimento, esercizio deglutitorio o forza richiesta. |
| Aprassia dell’eloquio | Suoni/sillabe, parole o frasi funzionali, con modello sonoro e scansione visiva. Non presenta movimenti non verbali come trattamento dell’eloquio e non simula una dimostrazione labiale sincronizzata. |

Tutte: 5/10/15 prove, 1/2/3 tentativi per stimolo, caratteri grandi/molto grandi, maiuscolo, velocità della voce e della scansione. Ripetizioni e aiuti liberi, passaggio dopo dichiarazione, pausa, conclusione anticipata. Il passaggio dopo una prova conclusa avviene a 1,2 secondi, sospesi durante la pausa. «Questa volta passo» conclude la prova senza dichiarare un nuovo tentativo: eventuali tentativi già dichiarati restano nel registro e nel conteggio. Non è una risposta valutata come corretta. La conclusione anticipata è `interrupted`.

## Dati e limiti

Non vengono usati microfono, videocamera o riconoscimento vocale. Si salvano prove concluse, tentativi dichiarati, prove passate, stimoli realmente ascoltati, riascolti, aiuti e registro per stimolo. **Nessun punteggio di pronuncia, movimento o accuratezza orale.** Le dashboard distinguono le attività dichiarative e mostrano il registro nello storico. «Tentativo dichiarato» non equivale a correttezza.

Le attività per l’aprassia sono supporti configurabili a un percorso professionale: non diagnosi, test standardizzati o protocolli riabilitativi validati. I modelli di movimento sono fotografie illustrative generate, non video dimostrativi con validazione clinica. La voce sintetica italiana deve essere verificata dal professionista sul dispositivo del paziente; non garantisce una resa fonetica controllata. Se l’audio manca, viene indicato esplicitamente e non viene contato un ascolto. La scelta dei movimenti/materiali e la loro appropriatezza restano cliniche.

Le immagini sono risorse locali: niente caricamenti da servizi fotografici terzi durante la prova. Due fogli di immagini generati con lo strumento integrato imagegen, ispezionati visivamente e compressi in WebP:

- `assets/language/naming-atlas-v1.webp`: 4×4 oggetti su sfondo bianco, una figura per cella.
- `assets/language/mouth-models-v1.webp`: 2×2 esempi del volto, persona fittizia adulta.

Prompt finali: fotografia di prodotto, griglia 4×4 in ordine mela/sedia/chiave/bicchiere, scarpa/forchetta/carota/telefono, ditale/cavatappi/molletta/imbuto, mestolo/cesoie/mattarello/schiaccianoci, senza testi; fotografia educativa 2×2 della stessa persona adulta con sorriso chiuso, labbra arrotondate, apertura e lingua poco protrusa, testa e spalle, sfondo bianco, senza testi.

## Frequenza lessicale e fonti

I valori Zipf italiani sono estratti da **wordfreq 3.1.1**, Robyn Speer e collaboratori, snapshot d’uso linguistico fino a circa il 2021. «Alta» significa qui 3,42–5,36; «bassa» 2,15–3,26. Le soglie sono **relative ai 48 stimoli selezionati**, non cut-off normativi, non un confronto sperimentale controllato per lunghezza/familiarità o una validazione clinica. La familiarità individuale può differire. Fonte/attribuzione e licenza dei dati: https://github.com/rspeer/wordfreq — dati CC BY-SA 4.0; valori redistribuiti con attribuzione e medesima licenza (https://creativecommons.org/licenses/by-sa/4.0/). Ulteriori attribuzioni wordfreq: SUBTLEX, Marc Brysbaert e collaboratori (dati liberamente disponibili); OPUS OpenSubtitles 2018 / OpenSubtitles; Leeds Internet Corpus, Wikipedia, ParaCrawl e Google Books Ngrams. Elenco completo: https://github.com/rspeer/wordfreq/blob/master/NOTICE.md . I dati CoLFIS non sono stati importati e non si dichiara una normazione CoLFIS.

ASHA, *Acquired Apraxia of Speech*, consultata il 26 novembre 2026: https://www.asha.org/practice-portal/clinical-topics/acquired-apraxia-of-speech/ . La fonte distingue la programmazione dell’eloquio dai movimenti orali non verbali e descrive approcci articolatori, facilitazioni e controllo del ritmo. Questo orienta la separazione delle attività; non attesta l’efficacia di questo software.

## Firebase: un solo aggiornamento manuale

L’implementazione e la pubblicazione GitHub **non distribuiscono** le regole Realtime Database. Il file completo `firebase/cognilab.rules.json` conserva tutti i permessi precedenti e aggiunge solo sei ID alla whitelist `cognilab/carePrograms/$patient/$program/exercises/$slot/.validate`:

`denominazione-visiva`, `lettura-parole-nonparole`, `lettura-frasi`, `ripetizione-suoni-sillabe`, `aprassia-bucco-facciale`, `aprassia-eloquio`.

Per assegnare i nuovi esercizi, aprire Firebase → Realtime Database → Regole, copiare il file completo aggiornato, premere Pubblica e ricaricare la palestra. La dashboard super user contiene già «Copia le regole complete». Non sostituire le regole con `.read: true` o `.write: true`. Le sessioni precedenti e i relativi permessi rimangono invariati.

## Verifica

`tests/oral-language.mjs`: tutti i materiali e livelli, 18 sessioni simulate complete senza punteggi inventati, pausa e ripresa del passaggio, errori audio, riservatezza della risposta nella denominazione, non parole, prove passate/interrotte, normalizzazione del registro e configurazioni assegnabili. `tests/care-rules.mjs` verifica i sei nuovi ID e i rifiuti per utenti non autorizzati con fixture delle espressioni reali. Le verifiche automatiche non sostituiscono il collaudo clinico degli stimoli e del modello sonoro.

Verifica grafica in Chrome, iframe a 1366×768, 820×1060, 1024×680, 390×740, 360×640, 844×390: 36 casi nuovi con livello avanzato e testo molto grande senza overflow orizzontale; minimo pulsanti 48 px. Ulteriori 18 casi sui sei giochi linguistici precedenti senza overflow orizzontale. Su telefoni e finestre basse, e per consegne lunghe, rimane lo scorrimento verticale per non ridurre i caratteri. Non è un collaudo su hardware iPad/Safari reale.

## Ampliamento immagini — 26 novembre 2026

Aggiunte 32 immagini realistiche originali generate, in due atlanti fotografici 4×4 (`objects-common-v2.webp`, `objects-tools-v2.webp`). Verificati oggetti e ordine delle celle. Generazione integrata: fotografia di catalogo, oggetti isolati su bianco, senza scritte; un atlante di oggetti quotidiani e uno di utensili. Gli indici 0–15 delle immagini di denominazione esistenti sono conservati. Valori Zipf nuovi calcolati con wordfreq 3.1.1 italiano; soglia relativa alta ≥ 3,3, bassa < 3,3. Nessuna nuova norma clinica.

I compiti con immagini estraggono i bersagli senza reinserimento: ascolto/indicazione, ripetizione con immagini, ricomposizione, associazioni, funzioni e denominazione. Base delle parole brevi fino a 6 lettere, così da mantenere 20 bersagli diversi. Le 5 storie vengono estratte senza ripetizioni. Nessun riciclo silenzioso se una richiesta esterna supera gli stimoli disponibili. Le alternative di risposta possono ricomparire tra domande; riascolti, aiuti e tentativi sullo stesso bersaglio restano intenzionalmente disponibili. Le ripetizioni motorie e fonologiche non vengono modificate.
