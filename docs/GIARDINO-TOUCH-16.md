# Touch del Giardino in verticale

Il pannello Comandi condiviso aveva un ancoraggio inferiore; il layout del Giardino aggiungeva quello superiore senza annullarlo. Il riquadro fisso del pannello poteva così estendersi sul lato destro della griglia, anche quando i comandi erano chiusi, intercettando i tocchi.

La correzione è limitata al Giardino: annulla l’ancoraggio inferiore, mantiene l’altezza automatica e fa passare gli eventi attraverso la superficie vuota. Il pulsante Comandi e il menu aperto rimangono interattivi. Il menu ora si espande verso il basso, entro la finestra, anziché sopra il bordo superiore.

I test verificano le regole CSS effettive e la registrazione di un singolo tocco per casella nelle tre presentazioni del Giardino. La verifica è DOM/CSS, non una prova su hardware touch fisico. Nessuna modifica a sequenze, punteggi, risultati dei pazienti o regole Firebase.
