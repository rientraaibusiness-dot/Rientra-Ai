import assert from 'node:assert/strict';
import { test } from 'node:test';
import { exportReport, importInvoices, priority, sampleInvoices } from '../site/assets/invoices.mjs';

const header = 'cliente,email,fattura,importo,scadenza,stato';
const today = '2026-11-18';

test('imports BOM, CRLF, quoted commas and escaped quotes', () => {
  const [invoice] = importInvoices('\uFEFF' + header + '\r\n"Alfa, ""Srl""",,A1,0.29,2026-11-17,aperta\r\n');
  assert.equal(invoice.cliente, 'Alfa, "Srl"');
  assert.equal(invoice.amountCents, 29);
  assert.equal(priority(invoice, today), 'Media');
});

test('rejects impossible dates, duplicates and invalid values', () => {
  for (const row of [
    'Alfa,,A1,1,2026-02-30,aperta',
    'Alfa,,A1,0,2026-11-17,aperta',
    'Alfa,,A1,99999999999999999,2026-11-17,aperta',
    'Alfa,bad,A1,1,2026-11-17,aperta',
    'Alfa,,A1,1,2026-11-17,ignota',
    '"Alfa"x,,A1,1,2026-11-17,aperta',
    'Alfa,,A1,1,2026-11-17,aperta\nalfa,,a1,1,2026-11-17,aperta',
  ]) {
    assert.throws(() => importInvoices(header + '\n' + row));
  }
  assert.throws(() => importInvoices(header));
  assert.throws(() => importInvoices(header + ',cliente\nAlfa,,A1,1,2026-11-17,aperta,Alfa'));
});

test('blocks paid and disputed invoices and handles date boundaries', () => {
  const samples = sampleInvoices(new Date(2026, 10, 18, 12));
  assert.deepEqual(samples.map(invoice => priority(invoice, today)), ['Alta', 'Bloccata', 'Bloccata', 'Media']);
  assert.equal(priority({ ...samples[0], scadenza: today }, today), 'Non scaduta');
  assert.equal(priority({ ...samples[0], scadenza: '2026-10-19' }, today), 'Media');
});

test('escapes report cells and neutralizes spreadsheet formulas', () => {
  const records = importInvoices(header + '\n"=1+1,Alfa",,+A1,1,2026-11-17,aperta');
  assert.equal(exportReport(records, today).split('\r\n')[1], "\"'=1+1,Alfa\",'+A1,1,2026-11-17,aperta,Media");
});
