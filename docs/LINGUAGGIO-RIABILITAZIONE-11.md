# Linguaggio e orientamento — dicembre 2026

## Fonti e limiti dell’adattamento

Consultati il 1 dicembre 2026:

- ASHA, [Acquired Apraxia of Speech](https://www.asha.org/practice-portal/clinical-topics/acquired-apraxia-of-speech/): portale clinico per adulti; descrive pratica articolatoria, modelli e aiuti sensoriali, modulazione del ritmo e script funzionali scelti con la persona.
- [Speech Therapy Interventions for Acquired Apraxia of Speech: An Updated Systematic Review](https://doi.org/10.1044/2022_AJSLP-21-00236), 2023: revisione degli interventi, con necessità di studi controllati più ampi.

La pratica digitale qui implementata riprende alcuni principi generali, non riproduce integralmente un protocollo validato. Il modello è una voce sintetica, priva di dimostrazione labiale. Non si dichiara di applicare integralmente SPT, VISTA o la stimolazione integrale del clinico. Occorre verificarne la resa e scegliere gli stimoli con il professionista. Nessun ascolto, registrazione o valutazione automatica della produzione del paziente.

I movimenti bucco-facciali non verbali restano separati dalla pratica della parola; non si presume che allenarli migliori l’eloquio. Nessun esercizio di forza, resistenza, deglutizione o manovra intraorale è stato aggiunto.

## Implementazione

- Orientamento: scelte centrate, griglie proporzionate al numero di tessere; quattro alternative nelle domande avanzate a scelta, anche durante l’ordinamento. Il calcolo dei giorni mantiene l’inserimento numerico e gli aiuti precedenti.
- Eloquio e Dialoghi quotidiani: modalità facoltativa a tre tentativi dichiarati per stimolo: modello, attesa di 1,5 secondi, richiamo senza testo. Modello e testo possono essere richiesti nuovamente. Il passaggio non dipende da una presunta correttezza.
- Dialoghi: 30 situazioni in tre ambiti (bisogni, casa, socialità), con risposte possibili per tre difficoltà. I nomi e le risposte possono essere adattati oralmente con il professionista; non vengono raccolti nel menu.
- Frasi funzionali: 60 nuove espressioni suddivise per complessità, oltre alle precedenti; disponibili anche per la lettura. Aggiunte inoltre 36 frasi complesse, 12 per livello.
- Bucco-facciale: immagine più consegna oppure sola consegna con modello richiamabile, anche nelle sequenze. Movimenti già presenti e non forzati, con pause libere.
- Versi e suoni: 8 animali e 8 fonti sonore, tre difficoltà e pratica a tentativi. Le onomatopee sono convenzionali e ammettono varianti; il sintetizzatore legge il testo, non riproduce una registrazione dell’animale o del rumore. Immagini originali generate con fotografia realistica, 4×4, un soggetto per cella, senza etichette; salvate in `assets/language/sound-atlas-v1.webp`.
- Log, pausa, ripresa, salvataggio e configurazioni assegnate seguono il motore esistente. Correttezza orale e accuratezza restano non valutate.
- Due nuovi ID nel catalogo e nella whitelist delle assegnazioni. Nessun ampliamento dei permessi Firebase; il file completo delle regole va pubblicato manualmente.
