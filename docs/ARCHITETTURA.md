# Architettura proposta, non distribuita

Fase 0: HTML/JS offline; dati solo in memoria del browser, nessuna API, nessun invio.
Fase 1: backend Python/FastAPI, PostgreSQL, autenticazione e isolamento tenant, cifratura, audit log, backup e cancellazione dati. Richiede threat modeling e test prima di fatture reali.
Fase 2: coda task, scheduler e agenti specializzati. Stato task: PROPOSED -> REVIEWED -> APPROVED -> EXECUTED -> VERIFIED; registrare id, input minimizzato, output, approvatore e timestamp.
Agenti: CEO strategia; CTO codice con pull request e test; Marketing bozze; Sales lead da fonti lecite e proposte; Support FAQ; CFO report in sola lettura; Analyst KPI; Operations monitor.
Permessi: nessun agente può autonomamente inviare messaggi esterni sensibili, accettare contratti, effettuare pagamenti, cambiare coordinate bancarie, sollecitare crediti contestati o alterare fatture.
Trigger: upload CSV (classificazione deterministica); nuova richiesta cliente (bozza); giorno 1 mese (report CFO); errore sistema (alert). Ogni trigger richiede infrastruttura in esecuzione: attualmente NON attiva.
Integrazioni: Stripe solo dopo account e verifica legale; email solo dopo autorizzazione, verifica destinatario e controlli anti-spam.
