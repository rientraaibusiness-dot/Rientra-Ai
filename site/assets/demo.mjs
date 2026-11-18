import { exportReport, importInvoices, localDate, priority, sampleInvoices } from './invoices.mjs';

const get = id => document.getElementById(id);
const currency = new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' });
const money = cents => currency.format(cents / 100);
const draft = get('draft');
const copy = get('copy');
const file = get('file');
let records = sampleInvoices();
let importVersion = 0;

function showError(message = '') {
  get('error').hidden = !message;
  get('error').textContent = message;
}

function setDraft(text = '') {
  draft.value = text;
  copy.disabled = !text;
  get('copy-status').textContent = '';
}

function prepareDraft(invoice) {
  setDraft(`Oggetto: Verifica amministrativa fattura ${invoice.fattura}

Buongiorno,

dai nostri registri risulta aperta la fattura ${invoice.fattura} con scadenza ${invoice.scadenza} per ${money(invoice.amountCents)}.

Se avete già effettuato il pagamento, vi chiediamo gentilmente di segnalarcelo. In caso contrario, potreste indicarci quando prevedete di effettuarlo?

Grazie per la collaborazione.
Cordiali saluti`);
}

function render() {
  const today = localDate();
  const overdue = records.filter(invoice => ['Alta', 'Media'].includes(priority(invoice, today)));
  const total = overdue.reduce((sum, invoice) => sum + invoice.amountCents, 0);
  const stats = [
    ['Fatture', records.length],
    ['Scadute aperte', overdue.length],
    ['Totale scaduto', money(total)],
    ['Contestazioni', records.filter(invoice => invoice.stato === 'contestata').length],
  ];
  get('stats').replaceChildren(...stats.map(([label, value]) => {
    const item = document.createElement('div');
    item.className = 'stat';
    item.textContent = label + ': ' + value;
    return item;
  }));

  const table = document.createDocumentFragment();
  for (const invoice of records) {
    const row = document.createElement('tr');
    const level = priority(invoice, today);
    for (const value of [invoice.cliente, invoice.fattura, money(invoice.amountCents),
      invoice.scadenza, invoice.stato, level]) {
      row.insertCell().textContent = value;
    }
    const button = document.createElement('button');
    button.textContent = 'Prepara';
    button.setAttribute('aria-label', 'Prepara bozza per la fattura ' + invoice.fattura);
    button.disabled = level === 'Bloccata' || level === 'Non scaduta';
    button.addEventListener('click', () => prepareDraft(invoice));
    row.insertCell().append(button);
    table.append(row);
  }
  get('rows').replaceChildren(table);
}

get('demo').addEventListener('click', () => {
  importVersion++;
  records = sampleInvoices();
  file.value = '';
  showError();
  setDraft();
  render();
});

file.addEventListener('change', async () => {
  const selected = file.files[0];
  if (!selected) return;
  const version = ++importVersion;
  file.value = '';
  showError();

  try {
    if (selected.size > 2_000_000) throw new Error('Massimo 2 MB per questa demo');
    const imported = importInvoices(await selected.text());
    if (version !== importVersion) return;
    records = imported;
    setDraft();
    render();
  } catch (error) {
    if (version === importVersion) showError(error.message);
  }
});

get('export').addEventListener('click', () => {
  const csv = exportReport(records, localDate());
  const link = document.createElement('a');
  const url = URL.createObjectURL(new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' }));
  link.href = url;
  link.download = 'rientra-report.csv';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 500);
});

copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(draft.value);
    get('copy-status').textContent = 'Bozza copiata.';
  } catch {
    draft.focus();
    draft.select();
    get('copy-status').textContent = 'Testo selezionato. Copialo manualmente.';
  }
});

setDraft();
render();
