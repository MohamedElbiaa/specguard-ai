/**
 * SpecGuard AI — Engine Orchestrator (Multi-Faculty Support)
 */

import { parsePrdRequirements, parseProjectImplementation } from './parser.js';
import { matchRequirements } from './matcher.js';
import { analyzeArchitectureGaps, computeReadiness } from './readinessScorer.js';
import { generateJuryQuestions } from './juryQuestions.js';

export function runSpecGuardAudit(prdText, projectText, options = {}) {
  const start = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const track = options.track || 'tech_ed';

  const requirements = parsePrdRequirements(prdText);
  const project = parseProjectImplementation(projectText);
  const matrix = matchRequirements(requirements, project);
  const gaps = analyzeArchitectureGaps(project, matrix, track);
  const summary = computeReadiness(matrix, gaps);
  const juryQuestions = generateJuryQuestions(matrix, gaps, project, track);

  const end = typeof performance !== 'undefined' ? performance.now() : Date.now();

  return {
    engineVersion: '2.0.0',
    track,
    mode: 'deterministic',
    auditedAt: new Date().toISOString(),
    durationMs: Number((end - start).toFixed(2)),
    detectedFilesCount: project.files.length,
    summary,
    matrix,
    gaps,
    juryQuestions
  };
}
