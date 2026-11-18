# Rientra AI — Sprint di validazione commerciale

Avviato il 18 novembre 2026. Budget di cassa del test: 0 €. Obiettivo: verificare se un titolare o responsabile amministrativo pagherebbe per ridurre il tempo della revisione settimanale degli incassi.

## Ipotesi da testare

Partiamo dalle imprese di servizi B2B dell'area Rende–Cosenza. Qualifichiamo aziende con 20–100 fatture mensili, un export CSV disponibile e almeno un passaggio manuale ricorrente nel controllo degli scaduti. Il volume, il gestionale e il processo amministrativo si verificano in intervista.

Proposta da testare: «Passi dall'export del gestionale alla lista delle fatture da verificare prima di un promemoria». Durante la demo misuriamo se l'utente riesce a distinguere partite scadute, pagate e contestate e a preparare una lista operativa. La demo attuale richiede il CSV nel proprio formato e usa regole locali.

## Concorrenza verificata

| Prodotto | Evidenza | Conseguenza per il test |
|---|---|---|
| Fatture in Cloud | Scadenzario, gestione incassi e solleciti già presenti. [Fonte](https://www.fattureincloud.it/software-fatturazione/gestione-pagamenti/) | Chiedere quali passaggi il gestionale lascia ancora manuali. |
| Chaser | Importazione di dati crediti da CSV e sincronizzazione tramite SFTP. [Fonte](https://help.chaserhq.com/chase-import-csv-uploader) | CSV e solleciti sono funzionalità già disponibili sul mercato. Verificare il vantaggio del flusso essenziale e locale per il segmento scelto. |

## Esecuzione

1. Usare `PROSPECT_INTERVISTE.csv` per registrare organizzazioni e stato. La presenza nel registro indica preselezione sulla base dell'attività dichiarata pubblicamente.
2. Portare la shortlist a 15 organizzazioni. Individuare un'introduzione volontaria, un contesto di networking o una richiesta esplicita prima di proporre un'intervista.
3. Dedicare 15 minuti a un caso recente. Raccogliere frequenza, volume, minuti, strumenti e passaggi manuali. Evitare nomi di debitori e importi delle singole fatture.
4. Per la demo usare lo stesso scenario sintetico per ogni intervistato: identificare le scadute aperte, escludere le contestazioni e preparare il riepilogo. Misurare tempo, errori e punti di blocco. Registrare a parte come svolge oggi lo stesso tipo di attività.
5. Per chi chiede un seguito, testare l'ipotesi di un pilota a 29 € per 30 giorni. Registrare la disponibilità dichiarata, chi decide e le condizioni richieste. La fase è esplorativa.

## Decisione dopo 14 giorni

| Indicatore | Obiettivo sprint |
|---|---:|
| Interviste completate | 10 |
| Aziende con problema ricorrente documentato | 5 |
| Demo completate | 3 |
| Disponibilità condizionate a valutare il pilota a 29 € | 2 |

Investire nel prossimo test solo con evidenza del problema ricorrente e disponibilità qualificata. Se il collo di bottiglia è il formato CSV, testare il percorso di mappatura colonne; se il problema principale è già coperto dal gestionale, restringere il segmento. Quando il campione è insufficiente, registrare il risultato come inconcludente e proseguire il reclutamento. Le soglie qui decidono il prossimo esperimento, mentre il lancio commerciale segue le verifiche del progetto.

## Bozza per un'introduzione volontaria

Ciao [nome], sto testando una demo per imprese di servizi che controllano gli incassi da un CSV o da un foglio di calcolo. Ti andrebbe un confronto di 15 minuti su come fate oggi la revisione delle scadenze? La demo usa solo fatture di esempio. Se ti interessa, ti mando il link e fissiamo un orario.
