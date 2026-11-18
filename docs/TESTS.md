# Piano di test e risultati

Controlli automatizzati inclusi: integrità dei file, sintassi dello script, presenza dei controlli per importazione e bozze, assenza di invio automatico. Questi NON sostituiscono test browser, penetration test o valutazione GDPR.

Test manuali prima della pubblicazione: CSV con BOM, virgole tra virgolette, duplicati, date impossibili, importi non validi, formule CSV, file grandi, email malformate, fatture pagate/contestate, fuso orario, XSS e accessibilità da mobile.

Mai importare fatture vere nella demo pubblica.
