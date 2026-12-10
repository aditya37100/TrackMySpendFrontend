function to24HourTime(timeStr) {
  const m = timeStr.match(/(\d{1,2}):(\d{2})\s*(am|pm)?/i);
  if (!m) return '';
  let hours = parseInt(m[1], 10);
  const mins = m[2];
  const meridiem = m[3]?.toLowerCase();
  if (meridiem === 'pm' && hours < 12) hours += 12;
  if (meridiem === 'am' && hours === 12) hours = 0;
  return `${String(hours).padStart(2, '0')}:${mins}`;
}

function toIsoDate(rawDate) {
  const dmy = rawDate.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/);
  if (dmy) {
    const [, d, m, y] = dmy;
    return `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`;
  }
  const monthMap = {
    jan: '01', feb: '02', mar: '03', apr: '04', may: '05', jun: '06',
    jul: '07', aug: '08', sep: '09', oct: '10', nov: '11', dec: '12',
  };
  const named = rawDate.match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/);
  if (named) {
    const [, d, mon, y] = named;
    const mm = monthMap[mon.toLowerCase().slice(0, 3)];
    if (mm) return `${y}-${mm}-${d.padStart(2, '0')}`;
  }
  return '';
}

export function parseTextIntoFields(ocrText) {
  const lines = ocrText
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  const full = lines.join('\n');

  // 1) Determine expense vs income
  let isExpense = true;
  if (/credited\s+to|received\s+from/i.test(full)) {
    isExpense = false;
  } else if (/debited\s+from|paid\s+to|paid\s+on/i.test(full)) {
    isExpense = true;
  }

  // 2) Extract To / From (supports both "To Name" and "To\nName")
  let toParty = '';
  let fromParty = '';
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const toSameLine = line.match(/^(?:To|Paid to)\s+(.+)$/i);
    if (toSameLine && !toParty) {
      toParty = toSameLine[1].trim();
      continue;
    }
    if (/^(?:To|Paid to)$/i.test(line) && lines[i + 1] && !toParty) {
      toParty = lines[i + 1].trim();
      continue;
    }
    const fromSameLine = line.match(/^(?:From|Received from)\s+(.+)$/i);
    if (fromSameLine && !fromParty) {
      fromParty = fromSameLine[1].trim();
      continue;
    }
    if (/^(?:From|Received from)$/i.test(line) && lines[i + 1] && !fromParty) {
      fromParty = lines[i + 1].trim();
    }
  }

  const partyName = isExpense
    ? (toParty || fromParty || lines[0] || '')
    : (fromParty || toParty || lines[0] || '');

  // 3) Amount (prefer ₹ / Rs amounts, fall back to standalone numbers before Transaction ID)
  let amount = 0;
  const txIdx = lines.findIndex((l) => /transaction\s*id/i.test(l));
  const searchLines = txIdx === -1 ? lines : lines.slice(0, txIdx);

  for (const line of searchLines) {
    if (/\d{1,2}[-/]\d{1,2}[-/]\d{4}|\d{1,2}\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)/i.test(line)) {
      continue;
    }
    if (/\+91|@/.test(line)) continue;

    const rupeeMatch = line.match(/(?:₹|Rs\.?)\s*([\d,]+(?:\.\d{1,2})?)/i);
    if (rupeeMatch) {
      const val = parseFloat(rupeeMatch[1].replace(/,/g, ''));
      if (val > 0 && val < 1000000) {
        amount = val;
        break;
      }
    }
  }

  if (!amount) {
    for (const line of searchLines) {
      if (/\d{1,2}[-/]\d{1,2}[-/]\d{4}|\d{1,2}\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)/i.test(line)) {
        continue;
      }
      if (/\+91|@|completed|successful/i.test(line)) continue;
      const numMatch = line.match(/^\s*([\d,]+(?:\.\d{1,2})?)\s*$/);
      if (numMatch) {
        const val = parseFloat(numMatch[1].replace(/,/g, ''));
        if (val > 0 && val < 1000000) {
          amount = val;
          break;
        }
      }
    }
  }

  // 4) Date & Time (supports DD-MM-YYYY, DD/MM/YYYY, and DD Mon YYYY)
  let date = '';
  let time = '';
  const dtNumeric = full.match(/(\d{1,2}[-/]\d{1,2}[-/]\d{4})(?:,?\s*(\d{1,2}:\d{2}\s*(?:am|pm)?))?/i);
  const dtNamed = full.match(/(\d{1,2}\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+\d{4})(?:,?\s*(\d{1,2}:\d{2}\s*(?:am|pm)?))?/i);

  const dtMatch = dtNumeric || dtNamed;
  if (dtMatch) {
    date = toIsoDate(dtMatch[1]);
    if (dtMatch[2]) time = to24HourTime(dtMatch[2]);
  }

  return {
    isExpense,
    partyName,
    to: toParty || (isExpense ? partyName : ''),
    from: fromParty || (!isExpense ? partyName : ''),
    amount,
    date,
    time,
    count: 1,
  };
}
