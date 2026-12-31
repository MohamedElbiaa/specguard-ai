/**
 * SpecGuard AI — PRD & Project Implementation Parser
 * Extracts structured requirements (AR/EN) and parses project file trees & code artifacts.
 */

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'with', 'that', 'this', 'from', 'into', 'must', 'should', 'will', 'system',
  'user', 'users', 'allow', 'support', 'using', 'based', 'have', 'data', 'all', 'are', 'can',
  'في', 'من', 'على', 'إلى', 'عن', 'مع', 'هذا', 'هذه', 'التي', 'الذي', 'يجب', 'يمكن', 'نظام', 'النظام', 'المستخدم', 'المستخدمين', 'دعم', 'توفير'
]);

export function normalizeText(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, '') // Remove Arabic diacritics
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه');
}

export function extractTokens(text) {
  const normalized = normalizeText(text);
  const raw = normalized.match(/[a-z0-9_]{2,}|[\u0600-\u06FF]{2,}/g) || [];
  return [...new Set(raw.filter((t) => !STOP_WORDS.has(t)))];
}

export function parsePrdRequirements(prdText) {
  if (typeof prdText !== 'string' || !prdText.trim()) {
    throw new Error('EMPTY_PRD');
  }

  const lines = prdText.replace(/\r\n/g, '\n').split('\n');
  const requirements = [];
  let currentSection = 'General';

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;

    // Track section headers
    const headerMatch = line.match(/^#{1,4}\s+(.+)/);
    if (headerMatch) {
      currentSection = headerMatch[1].trim();
      continue;
    }

    // Match bullet points, numbered lists, or REQ-/FR- lines
    const reqMatch = line.match(/^(?:[-*•]|\d+[.)]|(?:REQ|FR|NFR)[-_]?\d+[:.)]?)\s+(.+)/i);
    if (!reqMatch) continue;

    const cleanText = reqMatch[1].replace(/\*\*/g, '').trim();
    if (cleanText.length < 8) continue;

    const isCritical = /\b(?:must|critical|required|security|auth|mandatory)\b|إلزامي|أساسي|أمان|حرج/i.test(cleanText);
    const id = `REQ-${String(requirements.length + 1).padStart(2, '0')}`;

    requirements.push({
      id,
      section: currentSection,
      text: cleanText,
      priority: isCritical ? 'must' : 'should',
      tokens: extractTokens(cleanText)
    });
  }

  if (requirements.length === 0) {
    throw new Error('NO_REQUIREMENTS_FOUND');
  }

  return requirements;
}

export function parseProjectImplementation(projectText) {
  if (typeof projectText !== 'string' || !projectText.trim()) {
    throw new Error('EMPTY_PROJECT');
  }

  const lines = projectText.replace(/\r\n/g, '\n').split('\n');
  const files = [];
  const filePattern = /([a-zA-Z0-9_\-./]+\.(?:js|ts|jsx|tsx|py|java|cs|cpp|go|php|rb|sql|html|css|json|md|yml|yaml|env|example|test\.js|spec\.ts))/gi;

  for (const line of lines) {
    const matches = line.match(filePattern);
    if (matches) {
      for (const f of matches) {
        files.push(f.replace(/^[\s├└│─]+/, ''));
      }
    }
  }

  const uniqueFiles = [...new Set(files)];
  const tokens = extractTokens(projectText);

  return {
    rawText: projectText,
    normalizedText: normalizeText(projectText),
    files: uniqueFiles,
    tokens,
    lineCount: lines.length
  };
}
