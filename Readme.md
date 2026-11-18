# Rientra AI

Prototipo per controllare gli incassi da CSV e preparare bozze di promemoria. Usa solo dati sintetici. La demo applica regole locali, senza backend, modelli AI, raccolta contatti o servizi di posta.

## Avvio locale

Dalla radice del progetto esegui `python3 -m http.server 8000 --directory site` e apri http://localhost:8000. I moduli JavaScript richiedono HTTP o HTTPS.

- `site/index.html` è la presentazione.
- `site/demo.html` è la demo.
- `site/assets/` contiene stile, logica per i CSV e interazioni.
- `docs/` contiene il materiale originale di pre-lancio, anche storico.

Il CSV usa la virgola come separatore, la codifica UTF-8, il punto decimale e date AAAA-MM-GG. Colonne richieste: `cliente,email,fattura,importo,scadenza,stato`. Il campo email può essere vuoto. Gli stati accettati sono `aperta`, `pagata` e `contestata`.

## Verifica

Esegui `node --test` dalla radice con Node.js. In anteprima controlla l'importazione, il report, la copia della bozza e la navigazione su mobile.

## Pubblicazione

Il piano Free di Cloudflare Pages supporta il sito statico senza build o dominio a pagamento. Dopo conferma, si può caricare uno ZIP contenente solo il contenuto di `site/`, con `index.html` alla radice, tramite [Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/). Il codice e i documenti di lavoro possono rimanere nel repository privato. Nessun deployment viene avviato da questo progetto.

Per preparare lo ZIP da zero, esegui `cd site && zip -r ../rientra-ai-site.zip .`. Dopo la pubblicazione verifica il link di produzione, la demo e le intestazioni HTTP. L'integrazione Git, se desiderata in seguito, richiede un progetto Pages distinto da quello creato con Direct Upload.
