export interface RateCsvRecord {
  id?: string;
  source: string;
  rate: number;
  rate_date?: string;
  updated_at?: string;
}

export interface CsvRateRow {
  id?: string;
  source: string;
  rate: number;
  rate_date?: string;
  updated_at?: string;
}

export interface CsvRowError {
  line: number;
  message: string;
}

export interface ParseRatesCsvResult {
  rows: CsvRateRow[];
  errors: CsvRowError[];
}

const HEADERS = ['id', 'source', 'rate', 'rate_date', 'updated_at'] as const;

function escapeCell(value: string | number | undefined): string {
  const text = value === undefined ? '' : String(value);
  if (/[",\r\n]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

export function toRatesCsv(rows: readonly RateCsvRecord[]): string {
  const lines = [HEADERS.join(',')];
  for (const row of rows) {
    lines.push(
      [
        escapeCell(row.id),
        escapeCell(row.source),
        escapeCell(row.rate),
        escapeCell(row.rate_date),
        escapeCell(row.updated_at),
      ].join(','),
    );
  }
  return lines.join('\n');
}

function splitCsvLine(line: string): string[] {
  const cells: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"' && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        current += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      cells.push(current);
      current = '';
    } else {
      current += ch;
    }
  }
  cells.push(current);
  return cells;
}

export function parseRatesCsv(csvText: string): ParseRatesCsvResult {
  const rawLines = csvText.replace(/\r\n/g, '\n').split('\n');
  const nonEmpty = rawLines
    .map((content, index) => ({ line: index + 1, content }))
    .filter((item) => item.content.trim().length > 0);

  if (nonEmpty.length === 0) {
    return { rows: [], errors: [{ line: 1, message: 'CSV vacío' }] };
  }

  const headerCells = splitCsvLine(nonEmpty[0].content).map((h) => h.trim());
  const sourceIdx = headerCells.indexOf('source');
  const rateIdx = headerCells.indexOf('rate');

  if (sourceIdx === -1 || rateIdx === -1) {
    return {
      rows: [],
      errors: [{ line: nonEmpty[0].line, message: 'Faltan columnas requeridas: source, rate' }],
    };
  }

  const idIdx = headerCells.indexOf('id');
  const rateDateIdx = headerCells.indexOf('rate_date');
  const updatedAtIdx = headerCells.indexOf('updated_at');

  const rows: CsvRateRow[] = [];
  const errors: CsvRowError[] = [];

  for (let i = 1; i < nonEmpty.length; i += 1) {
    const { line, content } = nonEmpty[i];
    const cells = splitCsvLine(content);

    const source = (cells[sourceIdx] ?? '').trim();
    const rateRaw = (cells[rateIdx] ?? '').trim();
    const rate = Number(rateRaw);

    if (!source) {
      errors.push({ line, message: 'La fuente (source) es obligatoria' });
      continue;
    }
    if (!Number.isFinite(rate) || rate <= 0) {
      errors.push({ line, message: 'La tasa (rate) debe ser mayor que cero' });
      continue;
    }

    const row: CsvRateRow = { source, rate };
    const id = idIdx >= 0 ? (cells[idIdx] ?? '').trim() : '';
    const rateDate = rateDateIdx >= 0 ? (cells[rateDateIdx] ?? '').trim() : '';
    const updatedAt = updatedAtIdx >= 0 ? (cells[updatedAtIdx] ?? '').trim() : '';

    if (id) row.id = id;
    if (rateDate) row.rate_date = rateDate;
    if (updatedAt) row.updated_at = updatedAt;

    rows.push(row);
  }

  return { rows, errors };
}
