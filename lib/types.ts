// Tipos canónicos compartidos en toda la app

export interface Level {
  number: 1 | 2 | 3 | 4;
  name: string;
  description: string;
}

export interface Skill {
  id: string;
  name: string;
  description: string;
  levels: [string, string, string, string]; // Texto de niveles 1-4
}

export interface Block {
  id: string;
  name: string;
  skills: Record<string, Skill>;
}

export interface AggregationRule {
  type: 'majority';
  block_threshold: number; // e.g., 0.75 = 3 de 4 skills
  overall_threshold: number;
  level_names: Record<number, string>;
}

export interface QuestionOption {
  label: string;
  level: 1 | 2 | 3 | 4;
}

export interface Question {
  id: number;
  role_id: string;
  block_id: string;
  skill_id: string | null;
  type: 'single_skill' | 'cross_skill';
  question: string;
  options: QuestionOption[];
  cross_skills: string[] | null;
}

export interface Role {
  name: string;
  blocks: Record<string, Block>;
  aggregation_rule: AggregationRule;
  questions: Question[];
}

export interface SkillsFramework {
  version: string;
  roles: Record<string, Role>;
}

// Quiz state durante la sesión
export interface QuizState {
  role_id: string;
  answers: Record<number, number>; // questionId → level elegido (1-4)
  started_at: number;
}

// Resultado final
export interface QuizResult {
  role_id: string;
  skill_levels: Record<string, number>; // skillId → level (1-4)
  block_levels: Record<string, number>; // blockId → level (1-4)
  overall_level: number; // IC1-5 o PL1-5 (1-5)
  completed_at: number;
}

// Para el editor de contenido
export interface AdminState {
  content: SkillsFramework;
  dirty: boolean;
  errors: string[];
}
