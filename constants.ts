import { Question, QuestionType } from './types';

export const APP_NAME = "HairSafe Index";

export const QUESTIONS: Question[] = [
  {
    id: 'doctor_consultation',
    text: "Você teve OU vai ter uma consulta prévia DIRETAMENTE com o médico cirurgião?",
    subtext: "Conversar apenas com vendedores ou consultores não conta como avaliação médica.",
    type: QuestionType.BOOLEAN
  },
  {
    id: 'known_surgeon',
    text: "Você sabe o NOME e CRM do médico que vai te operar?",
    subtext: "É fundamental saber exatamente quem será o responsável legal pelo procedimento.",
    type: QuestionType.BOOLEAN
  },
  {
    id: 'doctor_involvement',
    text: "Qual será o papel do médico na cirurgia?",
    subtext: "O Padrão Ouro exige envolvimento ativo nas etapas críticas.",
    type: QuestionType.SELECT,
    options: [
      { label: "O Médico realiza as pré-incisões E a extração dos folículos", value: "doctor_all" },
      { label: "O Médico realiza apenas as pré-incisões", value: "doctor_incisions" },
      { label: "O Médico supervisiona, mas técnicos operam a maior parte", value: "technicians_mostly" },
      { label: "Apenas técnicos realizam a cirurgia", value: "technicians_only" },
      { label: "Não sei / Não foi informado", value: "unknown" }
    ]
  },
  {
    id: 'health_exams',
    text: "Foram solicitados exames de sangue e outros pré-operatórios?",
    subtext: "Cirurgia exige protocolos de segurança de saúde.",
    type: QuestionType.BOOLEAN
  },
  {
    id: 'donor_assessment',
    text: "Foi feita (ou será feita) análise microscópica da sua área doadora?",
    subtext: "Necessário para calcular a capacidade real de doação sem deixar falhas.",
    type: QuestionType.SELECT,
    options: [
      { label: "Sim, já foi feita", value: "done" },
      { label: "Será feita no dia ou antes da cirurgia", value: "will_be_done" },
      { label: "Não foi mencionado", value: "not_mentioned" }
    ]
  },
  {
    id: 'graft_count',
    text: "Qual a quantidade de Unidades Foliculares planejada?",
    subtext: "Atenção: Unidade Folicular (UF) é diferente de fios. Uma UF contém de 1 a 4 fios.",
    type: QuestionType.SELECT,
    options: [
      { label: "Até 2000 unidades foliculares", value: "upto_2000" },
      { label: "3000 a 4500 unidades foliculares", value: "3000_4500" },
      { label: "4500 a 6000 unidades foliculares", value: "4500_6000" },
      { label: "Acima de 6000 unidades foliculares", value: "above_6000" }
    ]
  },
  {
    id: 'density_promise',
    text: "O que foi prometido sobre a densidade (volume)?",
    type: QuestionType.SELECT,
    options: [
      { label: "Densidade adequada à minha área doadora", value: "realistic" },
      { label: "Voltar a ter o cabelo da adolescência", value: "unrealistic" },
      { label: "Cobertura total garantida", value: "guaranteed" }
    ]
  },
  {
    id: 'line_design',
    text: "Sobre o desenho da linha frontal (entradas), qual o estilo do cirurgião (visto em consulta ou portfólio)?",
    type: QuestionType.SELECT,
    options: [
      { label: "Prioriza irregularidades e microirregularidades (Aspecto Natural)", value: "irregular" },
      { label: "Linhas mais retas, simétricas ou bem marcadas (Desenho Geométrico)", value: "straight" },
      { label: "Ainda não avaliei o estilo de desenho do médico", value: "not_discussed" }
    ]
  },
  {
    id: 'facility_type',
    text: "Local da cirurgia:",
    type: QuestionType.SELECT,
    options: [
      { label: "Hospital ou Clínica Cirúrgica Regularizada", value: "hospital" },
      { label: "Sala comercial / Consultório adaptado", value: "office" },
      { label: "Não sei onde será", value: "unknown" }
    ]
  }
];