import { SkillsFramework, QuizResult, Role, AggregationRule } from './types';

/**
 * Motor de scoring puro. Funciones sin estado, sin IO.
 */

/**
 * Calcula el nivel de una skill a partir del nivel elegido en la pregunta.
 * (Trivial, pero aquí por completitud y testabilidad)
 */
export function answerToSkillLevel(answerLevel: 1 | 2 | 3 | 4): number {
  return answerLevel;
}

/**
 * Agrega niveles de skills de un bloque a un nivel de bloque.
 * Regla: mayoría simple según threshold en aggregationRule.
 * e.g., threshold 0.75 = al menos 75% de skills en nivel N → bloque nivel N.
 */
export function aggregateBlockLevel(
  skillLevels: number[],
  rule: AggregationRule
): number {
  if (skillLevels.length === 0) return 1;

  const threshold = Math.ceil(skillLevels.length * rule.block_threshold);

  for (let level = 4; level >= 1; level--) {
    const count = skillLevels.filter((l) => l >= level).length;
    if (count >= threshold) return level;
  }

  return 1;
}

/**
 * Agrega niveles de bloques a un nivel general (IC1-5 o PL1-5).
 * Regla: mayoría simple según threshold.
 */
export function aggregateOverallLevel(
  blockLevels: number[],
  rule: AggregationRule
): number {
  if (blockLevels.length === 0) return 1;

  const threshold = Math.ceil(blockLevels.length * rule.overall_threshold);

  for (let level = 4; level >= 1; level--) {
    const count = blockLevels.filter((l) => l >= level).length;
    if (count >= threshold) return level;
  }

  return 1;
}

/**
 * Calcula el resultado final del quiz.
 * Entrada: rol, respuestas por pregunta.
 * Salida: niveles por skill, por bloque, y nivel general.
 */
export function computeQuizResult(
  role: Role,
  answers: Record<number, number> // questionId → level (1-4)
): QuizResult {
  const skillLevels: Record<string, number> = {};
  const blockLevels: Record<string, number> = {};

  // Agrupar respuestas por skill
  const answersPerSkill: Record<string, number[]> = {};
  const answersPerBlock: Record<string, number[]> = {};

  for (const question of role.questions) {
    const answerLevel = answers[question.id];
    if (answerLevel === undefined) continue;

    // Single-skill: mapea directamente a la skill
    if (question.type === 'single_skill' && question.skill_id) {
      if (!answersPerSkill[question.skill_id]) {
        answersPerSkill[question.skill_id] = [];
      }
      answersPerSkill[question.skill_id].push(answerLevel);
    }

    // Cross-skill: afecta a todas las skills mencionadas
    if (question.type === 'cross_skill' && question.cross_skills) {
      for (const skillId of question.cross_skills) {
        if (!answersPerSkill[skillId]) {
          answersPerSkill[skillId] = [];
        }
        answersPerSkill[skillId].push(answerLevel);
      }
    }

    // Track block para después
    const blockId = question.block_id;
    if (!answersPerBlock[blockId]) {
      answersPerBlock[blockId] = [];
    }
    answersPerBlock[blockId].push(answerLevel);
  }

  // Calcular nivel por skill (promedio de respuestas)
  for (const skillId in answersPerSkill) {
    const levels = answersPerSkill[skillId];
    const avg = Math.round(levels.reduce((a, b) => a + b, 0) / levels.length);
    skillLevels[skillId] = Math.min(4, Math.max(1, avg));
  }

  // Calcular nivel por bloque
  for (const blockId in role.blocks) {
    const block = role.blocks[blockId];
    const skillIds = Object.keys(block.skills);
    const levelsInBlock = skillIds
      .map((sid) => skillLevels[sid] || 1)
      .filter((l) => l);

    blockLevels[blockId] = aggregateBlockLevel(
      levelsInBlock,
      role.aggregation_rule
    );
  }

  // Calcular nivel general
  const blockLevelsList = Object.values(blockLevels);
  const overallLevel = aggregateOverallLevel(
    blockLevelsList,
    role.aggregation_rule
  );

  return {
    role_id: role.name,
    skill_levels: skillLevels,
    block_levels: blockLevels,
    overall_level: overallLevel,
    completed_at: Date.now(),
  };
}

/**
 * Formato legible de nivel
 */
export function formatLevel(level: number, levelNames: Record<number, string>): string {
  return levelNames[level] || `Nivel ${level}`;
}
