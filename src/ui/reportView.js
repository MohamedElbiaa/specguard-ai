/**
 * SpecGuard AI — Executive KPIs, Architecture Gaps & Jury Questions Renderer
 */

import { getLanguage, t } from './i18n.js';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

export function renderKpis(container, report) {
  container.replaceChildren();
  const { summary } = report;

  const cards = [
    {
      label: t('kpiReadiness'),
      value: `${summary.readinessScore}/100`,
      sub: `${report.durationMs} ms`,
      highlight: true
    },
    {
      label: t('kpiCoverage'),
      value: `${summary.counts.covered}/${summary.counts.total}`,
      sub: `${summary.coverageScore}% (${summary.counts.partial} ${t('status_partial')}, ${summary.counts.missing} ${t('status_missing')})`
    },
    {
      label: t('kpiArchGaps'),
      value: String(summary.counts.gaps),
      sub: `${report.detectedFilesCount} files parsed`
    },
    {
      label: t('kpiVerdict'),
      value: t(`verdict_${summary.verdict}`),
      sub: `Arch Score: ${summary.archScore}/100`,
      isVerdict: true
    }
  ];

  for (const c of cards) {
    const card = el('div', `kpi-card${c.highlight ? ' highlight' : ''}`);
    card.appendChild(el('div', 'kpi-label', c.label));
    const val = el('div', 'kpi-value', c.value);
    if (c.isVerdict) {
      val.style.fontSize = '19px';
      val.style.fontFamily = 'var(--font-sans)';
      val.style.color = summary.verdict === 'ready'
        ? 'var(--status-covered)'
        : summary.verdict === 'conditional'
          ? 'var(--status-partial)'
          : 'var(--status-missing)';
    }
    card.appendChild(val);
    card.appendChild(el('div', 'kpi-sub', c.sub));
    container.appendChild(card);
  }
}

export function renderGaps(container, gaps) {
  const lang = getLanguage();
  container.replaceChildren();

  if (gaps.length === 0) {
    const ok = el('div', 'dossier-item');
    ok.appendChild(el('p', 'item-text', t('noGaps')));
    container.appendChild(ok);
    return;
  }

  const list = el('div', 'dossier-list');
  for (const g of gaps) {
    const card = el('article', `dossier-item risk-${g.severity}`);
    const meta = el('div', 'item-meta');
    meta.append(
      el('span', `status-pill pill-${g.severity === 'high' ? 'missing' : 'partial'}`, t(`sev_${g.severity}`)),
      el('span', 'evidence-chip', g.id)
    );
    const title = el('h3', 'item-title', g.title[lang] || g.title.en);
    const detail = el('p', 'item-text', g.detail[lang] || g.detail.en);

    const fixBox = el('div', 'strategy-box');
    fixBox.append(
      el('span', 'strategy-label', t('actionLabel')),
      el('span', '', g.action[lang] || g.action.en)
    );

    card.append(meta, title, detail, fixBox);
    list.appendChild(card);
  }
  container.appendChild(list);
}

export function renderJuryQuestions(container, questions) {
  const lang = getLanguage();
  container.replaceChildren();

  const list = el('div', 'dossier-list');
  for (const q of questions) {
    const card = el('article', 'dossier-item jury-card');
    const meta = el('div', 'item-meta');
    meta.append(
      el('span', `status-pill pill-${q.difficulty === 'hard' ? 'missing' : 'partial'}`, t(`diff_${q.difficulty}`)),
      el('span', 'evidence-chip', q.id),
      el('span', 'evidence-chip', q.tag)
    );

    const title = el('h3', 'item-title', q.question[lang] || q.question.en);

    const rationale = el('p', 'item-text', `${t('rationaleLabel')} ${q.rationale[lang] || q.rationale.en}`);

    const stratBox = el('div', 'strategy-box');
    stratBox.append(
      el('span', 'strategy-label', t('strategyLabel')),
      el('span', '', q.strategy[lang] || q.strategy.en)
    );

    card.append(meta, title, rationale, stratBox);
    list.appendChild(card);
  }

  container.appendChild(list);
}
