export enum QuestionType {
  BOOLEAN = 'BOOLEAN',
  SELECT = 'SELECT',
  NUMBER = 'NUMBER'
}

export interface Option {
  label: string;
  value: string | number | boolean;
}

export interface Question {
  id: string;
  text: string;
  subtext?: string;
  type: QuestionType;
  options?: Option[]; // For SELECT type
  placeholder?: string; // For NUMBER type
}

export interface UserAnswers {
  [key: string]: string | number | boolean;
}

export enum RiskLevel {
  LOW = 'Baixo Risco (Seguro)',
  MODERATE = 'Risco Moderado',
  HIGH = 'Alto Risco',
  CRITICAL = 'Risco Crítico (Perigo)'
}

export interface AnalysisResult {
  score: number; // 0 to 100
  riskLevel: string;
  summary: string;
  detailedAnalysis: string;
  redFlags: string[];
  greenFlags: string[];
}
