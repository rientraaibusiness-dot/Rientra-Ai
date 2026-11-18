const columns = ['cliente', 'email', 'fattura', 'importo', 'scadenza', 'stato'];
const statuses = ['aperta', 'pagata', 'contestata'];
const dayMs = 86_400_000;

export function localDate(date = new Date()) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0')].join('-');
}

function parseCSV(text) {
  const rows = [];
  let row = [];
  let field = '';
  let quoted = false;
  let closedQuote = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (quoted) {
      if (char === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (char === '"') {
        quoted = false;
        closedQuote = true;
      } else {
        field += char;
      }
    } else if (char === ',' || char === '\n' || char === '\r') {
      row.push(field);
      field = '';
      closedQuote = false;
      if (char !== ',') {
        if (char === '\r' && text[i + 1] === '\n') i++;
        if (row.some(value => value.trim())) rows.push(row);
        row = [];
      }
    } else if (char === '"' && field === '' && !closedQuote) {
      quoted = true;
    } else if (char === '"' || closedQuote) {
      throw new Error('Virgolette CSV in posizione non valida');
    } else {
      field += char;
    }
  }

  if (quoted) throw new Error('Virgolette CSV non chiuse');
  row.push(field);
  if (row.some(value => value.trim())) rows.push(row);
  return rows;
}

function dayNumber(date) {
  return Date.parse(date + 'T00:00:00Z') / dayMs;
}

export function importInvoices(text) {
  const [header, ...rows] = parseCSV(text.replace(/^\uFEFF/, ''));
  if (!header) throw new Error('File vuoto');
  const names = header.map(value => value.trim().toLowerCase());
  if (!columns.every(name => names.includes(name))) throw new Error('Intestazioni CSV mancanti');
  if (new Set(names).size !== names.length) throw new Error('Intestazioni CSV duplicate');
  if (!rows.length) throw new Error('Il CSV non contiene fatture');

  const ids = new Set();
  let totalCents = 0;
  return rows.map((row, index) => {
    const rowNumber = index + 2;
    if (row.length !== names.length) throw new Error('Numero di colonne errato nel record ' + rowNumber);
    const values = columns.map(name => row[names.indexOf(name)].trim());
    const [cliente, email, fattura, importo, scadenza, rawStatus] = values;
    const id = JSON.stringify([cliente.toLowerCase(), fattura.toLowerCase()]);
    if (!cliente || !fattura || ids.has(id)) throw new Error('Cliente o fattura mancante o duplicata nel record ' + rowNumber);
    ids.add(id);

    const day = dayNumber(scadenza);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(scadenza) || !Number.isFinite(day) ||
        new Date(day * dayMs).toISOString().slice(0, 10) !== scadenza) {
      throw new Error('Data non valida nel record ' + rowNumber);
    }

    const [euros, cents = ''] = importo.split('.');
    const amountCents = Number(euros) * 100 + Number(cents.padEnd(2, '0'));
    if (!/^\d+(\.\d{1,2})?$/.test(importo) || amountCents <= 0 ||
        !Number.isSafeInteger(amountCents) || !Number.isSafeInteger(totalCents + amountCents)) {
      throw new Error('Importo non valido nel record ' + rowNumber);
    }
    totalCents += amountCents;

    const stato = rawStatus.toLowerCase();
    if (!statuses.includes(stato)) throw new Error('Stato non valido nel record ' + rowNumber);
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error('Email non valida nel record ' + rowNumber);
    }
    return { cliente, fattura, importo, amountCents, scadenza, stato };
  });
}

export function priority(invoice, today) {
  if (invoice.stato !== 'aperta') return 'Bloccata';
  const days = dayNumber(today) - dayNumber(invoice.scadenza);
  if (days > 30) return 'Alta';
  return days > 0 ? 'Media' : 'Non scaduta';
}

function csvCell(value) {
  const text = /^[\s]*[=+@-]|^[\t\r\n]/u.test(value) ? "'" + value : value;
  return /[",\r\n]/.test(text) ? '"' + text.replaceAll('"', '""') + '"' : text;
}

export function exportReport(records, today) {
  const rows = records.map(invoice => [
    invoice.cliente, invoice.fattura, invoice.importo, invoice.scadenza,
    invoice.stato, priority(invoice, today),
  ].map(csvCell).join(','));
  return ['cliente,fattura,importo,scadenza,stato,priorita', ...rows].join('\r\n');
}

export function sampleInvoices(now = new Date()) {
  const samples = [
    ['Alfa Servizi DEMO', 'A101', '450.00', 40, 'aperta'],
    ['Beta Impianti DEMO', 'B102', '1200.00', 18, 'contestata'],
    ['Gamma Studio DEMO', 'C103', '280.00', 16, 'pagata'],
    ['Delta Srl DEMO', 'D104', '820.00', 10, 'aperta'],
  ];
  const rows = samples.map(([customer, id, amount, age, status]) => {
    const date = new Date(now);
    date.setDate(date.getDate() - age);
    return [customer, '', id, amount, localDate(date), status].join(',');
  });
  return importInvoices([columns.join(','), ...rows].join('\n'));
}
