const PLAIN_COLOR = /^(#[0-9a-f]{3,8}|[a-z]+)$/i;

const plainColor = (el) => {
  const styleColor = /(?:^|;)\s*background(?:-color)?\s*:\s*([^;!]+)/i.exec(el.getAttribute('style') ?? '')?.[1];
  const value = (el.getAttribute('bgcolor') || styleColor || '').trim();
  if (!PLAIN_COLOR.test(value) || /^(transparent|inherit|initial|none)$/i.test(value)) return null;
  return value;
};

const lastTableOf = (td) => {
  const last = td.lastElementChild;
  if (last?.localName !== 'table') return null;
  for (let node = last.nextSibling; node; node = node.nextSibling) {
    if (node.nodeType === Node.TEXT_NODE && node.textContent.trim()) return null;
    if (node.nodeType === Node.ELEMENT_NODE) return null;
  }
  return last;
};

const bottomColor = (td, depth = 0) => {
  const own = plainColor(td);
  if (own || depth > 5) return own;

  const table = td.lastElementChild?.localName === 'table' ? td.lastElementChild : null;
  if (!table) return null;

  const tableColor = plainColor(table);
  const rows = Array.from(table.rows ?? []);
  const lastRow = rows[rows.length - 1];
  const lastCell = lastRow?.cells?.[lastRow.cells.length - 1];
  const rowColor = lastRow ? plainColor(lastRow) : null;
  const cellColor = lastCell ? bottomColor(lastCell, depth + 1) : null;

  return cellColor ?? rowColor ?? tableColor;
};

export const addOutlookSeamFix = (html) => {
  if (typeof DOMParser === 'undefined' || !html) return html;

  const doc = new DOMParser().parseFromString(`<table><tbody>${html}</tbody></table>`, 'text/html');
  const table = doc.body.firstElementChild;
  if (doc.body.children.length !== 1 || table?.localName !== 'table' || table.tBodies.length !== 1) return html;

  const rows = Array.from(table.tBodies[0].children);
  if (rows.some((tr) => tr.localName !== 'tr')) return html;

  for (const tr of rows) {
    if (tr.cells.length !== 1) continue;
    const td = tr.cells[0];
    if (!lastTableOf(td)) continue;

    const color = bottomColor(td);
    if (!color) continue;

    td.insertAdjacentHTML(
      'beforeend',
      `<!--[if mso]><div style="background-color: ${color}; font-size: 1px; line-height: 1px; mso-line-height-rule: exactly;">&nbsp;</div><![endif]-->`,
    );
  }

  return table.tBodies[0].innerHTML;
};
