/**
 * SpecGuard AI — Requirement Coverage Matrix Renderer (Self-XSS Safe DOM)
 */

import { t } from './i18n.js';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

export function renderCoverageMatrix(container, matrix) {
  container.replaceChildren();

  const wrap = el('div', 'table-wrap');
  const table = el('table', 'matrix-table');

  const thead = document.createElement('thead');
  const headRow = document.createElement('tr');
  for (const key of ['colId', 'colRequirement', 'colPriority', 'colStatus', 'colEvidence', 'colConfidence']) {
    headRow.appendChild(el('th', '', t(key)));
  }
  thead.appendChild(headRow);
  table.appendChild(thead);

  const tbody = document.createElement('tbody');
  for (const row of matrix) {
    const tr = document.createElement('tr');

    tr.appendChild(el('td', 'mono', row.id));
    tr.appendChild(el('td', '', row.text));
    tr.appendChild(el('td', '', t(`priority_${row.priority}`)));

    const statusTd = document.createElement('td');
    statusTd.appendChild(el('span', `status-pill pill-${row.status}`, t(`status_${row.status}`)));
    tr.appendChild(statusTd);

    const evidenceTd = document.createElement('td');
    if (row.matchedFiles.length > 0 || row.matchedTokens.length > 0) {
      const tags = el('div', 'evidence-tags');
      for (const f of row.matchedFiles) {
        tags.appendChild(el('span', 'evidence-chip', f));
      }
      if (row.matchedFiles.length === 0) {
        for (const tok of row.matchedTokens) {
          tags.appendChild(el('span', 'evidence-chip', tok));
        }
      }
      evidenceTd.appendChild(tags);
    } else {
      const empty = el('span', '', t('noEvidence'));
      empty.style.color = 'var(--ink-muted)';
      empty.style.fontSize = '12px';
      evidenceTd.appendChild(empty);
    }
    tr.appendChild(evidenceTd);

    tr.appendChild(el('td', 'mono', `${row.confidence}%`));
    tbody.appendChild(tr);
  }

  table.appendChild(tbody);
  wrap.appendChild(table);
  container.appendChild(wrap);
}
