import { UserAnswers, AnalysisResult, RiskLevel } from "../types";

// --- Deterministic Scoring Logic ---
interface ScoreResult {
  score: number;
  riskLevel: string;
  redFlags: string[];
  greenFlags: string[];
  autoSummary: string;
  autoAnalysis: string;
}

const calculateDeterministicScore = (answers: UserAnswers): ScoreResult => {
  let score = 100;
  const redFlags: string[] = [];
  const greenFlags: string[] = [];
  let analysisTextParts: string[] = [];

  // Helper to add penalty
  // Removed Markdown headers (###) and bolding (**) to keep text clean
  const penalize = (points: number, reason: string, analysisNote?: string) => {
    score -= points;
    redFlags.push(reason);
    if (analysisNote) analysisTextParts.push(`⚠️ ${reason}\n${analysisNote}`);
  };

  const reward = (reason: string, analysisNote?: string) => {
    greenFlags.push(reason);
    if (analysisNote) analysisTextParts.push(`✅ ${reason}\n${analysisNote}`);
  };

  const info = (reason: string, note: string) => {
    analysisTextParts.push(`ℹ️ ${reason}\n${note}`);
  }

  // 1. Doctor Consultation
  if (answers['doctor_consultation'] === false) {
    penalize(15, "Sem consulta direta com o médico.", "A ausência de contato direto com o cirurgião antes do procedimento impede uma avaliação médica real e personalizada. Vendedores não possuem licença médica para diagnosticar alopécia.");
  } else {
    reward("Consulta médica direta garantida.", "O contato direto com o médico é o primeiro passo para um planejamento seguro e ético.");
  }

  // 2. Doctor Involvement (Critical Factor - MAX PENALTY LOGIC)
  const involvement = answers['doctor_involvement'];
  
  if (involvement === 'doctor_all') {
    reward("Médico realiza Incisões e Extração (Padrão Ouro).", "A presença do médico na extração e nas incisões garante a preservação da área doadora e o desenho artístico correto.");
  } else {
    // APPLY MAX PENALTY for ANY deviation from Gold Standard
    let specificReason = "Envolvimento insuficiente do médico.";
    if (involvement === 'doctor_incisions') specificReason = "Médico não realiza a extração (Risco Crítico).";
    else if (involvement === 'technicians_mostly') specificReason = "Médico apenas supervisiona (Risco Crítico).";
    else if (involvement === 'technicians_only') specificReason = "Cirurgia exclusiva por técnicos (Ilegal/Crítico).";
    else if (involvement === 'unknown') specificReason = "Papel do médico desconhecido (Risco Crítico).";

    penalize(60, specificReason, "ALERTA MÁXIMO: O Padrão Ouro exige que o médico realize as Pré-incisões E a Extração. Qualquer desvio disso delega etapas cirúrgicas críticas a assistentes não-médicos, aumentando drasticamente o risco de danos irreversíveis à área doadora (buracos) e resultados artificiais (cabelo de boneca).");
  }

  // 3. Donor Assessment
  const donor = answers['donor_assessment'];
  if (donor === 'not_mentioned') {
    penalize(20, "Área doadora não analisada.", "Sem microscopia, é impossível saber se você tem cabelo suficiente para cobrir a calvície sem criar falhas visíveis na nuca.");
  } else {
    // 'done' or 'will_be_done'
    reward("Análise microscópica prevista/realizada.", "A análise detalhada da área doadora previne a sobre-extração e garante longevidade ao transplante.");
  }

  // 4. Health Exams
  if (answers['health_exams'] === false) {
    penalize(50, "PERIGO: Sem exames pré-operatórios.", "Realizar procedimento cirúrgico (anestesia e cortes) sem verificar coagulação e saúde geral é negligência médica grave.");
  } else {
    reward("Exames de saúde solicitados.", "Protocolo de segurança padrão seguido corretamente.");
  }

  // 5. Graft Count
  const grafts = answers['graft_count'];
  if (grafts === 'above_6000') {
    info("Megasessão (>6000 UFs)", "Sessões acima de 6000 unidades foliculares são extremamente raras e exigem habilidade excepcional. Certifique-se que sua área doadora suporta essa retirada sem ficar rala.");
  } else if (grafts === 'upto_2000') {
    info("Sessão Menor (<2000 UFs)", "Ideal para retoques, entradas ou correções de densidade, geralmente com recuperação mais rápida.");
  }

  // 6. Density Promise
  const density = answers['density_promise'];
  if (density === 'unrealistic') {
    penalize(20, "Promessa de densidade irreal.", "Prometer voltar a ter o cabelo da adolescência é biologicamente implausível para a maioria dos casos de calvície avançada. A cirurgia visa ilusão de ótica, não substituição fio a fio.");
  } else if (density === 'guaranteed') {
    penalize(15, "Promessa de 'Garantia Total'.", "Na medicina, garantias de resultado de 100% são consideradas antiéticas, pois cada organismo reage de forma única.");
  } else if (density === 'realistic') {
    reward("Expectativa de densidade realista.", "O médico alinhou expectativas honestas baseadas na sua capacidade doadora real.");
  }

  // 7. Line Design
  const line = answers['line_design'];
  if (line === 'straight') {
    penalize(15, "Linha frontal reta (Artificial).", "Linhas retas não existem na natureza. O padrão ouro exige irregularidades macro e micro para que o transplante não seja detectável.");
  } else if (line === 'irregular') {
    reward("Desenho com irregularidades naturais.", "A naturalidade vem da imperfeição controlada (microirregularidades), imitando a linha capilar original.");
  }

  // 8. Facility Type
  const facility = answers['facility_type'];
  if (facility === 'unknown') {
    penalize(20, "Local não informado.", "O local deve possuir alvará da vigilância sanitária para procedimentos cirúrgicos.");
  } else if (facility === 'hospital') {
    reward("Ambiente hospitalar/clínico adequado.", "Infraestrutura adequada para lidar com intercorrências.");
  }

  // 9. Known Surgeon
  if (answers['known_surgeon'] === false) {
    penalize(30, "Médico não identificado.", "Você deve saber o CRM e o nome de quem é legalmente responsável por você. Clínicas 'sem rosto' dificultam a responsabilização em caso de erro.");
  }

  // Clamp score 0-100
  score = Math.max(0, Math.min(100, score));

  // Determine Risk Level
  let riskLevel = RiskLevel.CRITICAL;
  let summary = "";

  if (score >= 90) {
    riskLevel = RiskLevel.LOW;
    summary = "O cenário descrito é extremamente seguro e profissional. Você está em boas mãos, seguindo os mais altos padrões internacionais.";
  } else if (score >= 70) {
    riskLevel = RiskLevel.MODERATE;
    summary = "O cenário é aceitável, mas existem pontos de atenção que merecem ser questionados antes de fechar o contrato.";
  } else if (score >= 50) {
    riskLevel = RiskLevel.HIGH;
    summary = "Cuidado! Há indícios claros de práticas fora do padrão ouro que podem comprometer seu resultado estético e sua segurança.";
  } else {
    summary = "ALERTA MÁXIMO: As condições descritas sugerem alto risco de complicações graves, necrose ou resultado totalmente artificial.";
  }

  return { 
    score, 
    riskLevel, 
    redFlags, 
    greenFlags,
    autoSummary: summary,
    autoAnalysis: analysisTextParts.join("\n\n")
  };
};


export const generateRiskAnalysis = async (answers: UserAnswers): Promise<AnalysisResult> => {
  // Simulate a processing delay for better UX (feels like "calculating")
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  // 1. Calculate Score Locally
  const calculated = calculateDeterministicScore(answers);

  // 2. Construct the "Detailed Analysis" text
  // Cleaned up to remove excessive Markdown symbols (*, #)
  const finalMarkdown = `
${calculated.autoAnalysis}

---
Nota: Esta avaliação é baseada em algoritmos definidos por critérios de segurança médica padrão. Em caso de dúvida, consulte sempre uma segunda opinião médica.
  `.trim();

  const finalResult: AnalysisResult = {
    score: calculated.score,
    riskLevel: calculated.riskLevel,
    summary: calculated.autoSummary,
    detailedAnalysis: finalMarkdown,
    redFlags: calculated.redFlags,
    greenFlags: calculated.greenFlags
  };

  return finalResult;
};