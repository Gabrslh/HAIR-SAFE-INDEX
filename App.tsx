import React, { useState, useRef, useEffect } from 'react';
import { QUESTIONS } from './constants';
import { UserAnswers, AnalysisResult, Question } from './types';
import { generateRiskAnalysis } from './services/geminiService';
import { ResultView } from './components/ResultView';

const App: React.FC = () => {
  const [step, setStep] = useState<number>(0); // 0 = Intro, 1...N = Questions, N+1 = Loading, N+2 = Result
  const [answers, setAnswers] = useState<UserAnswers>({});
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);

  const handleStart = () => {
    setStep(1);
    window.scrollTo(0, 0);
  };

  const handleAnswer = (questionId: string, value: string | number | boolean) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const handleNext = () => {
    if (step < QUESTIONS.length) {
      setStep(s => s + 1);
      window.scrollTo(0, 0);
    } else {
      handleSubmit();
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(s => s - 1);
    else setStep(0);
  };

  const handleSubmit = async () => {
    setStep(QUESTIONS.length + 1); // Loading state
    window.scrollTo(0, 0);
    try {
      const result = await generateRiskAnalysis(answers);
      setAnalysis(result);
      setStep(QUESTIONS.length + 2); // Result state
    } catch (error) {
      console.error("Failed", error);
      setStep(QUESTIONS.length); // Go back to allow retry
    }
  };

  const handleReset = () => {
    setAnswers({});
    setAnalysis(null);
    setStep(0);
    window.scrollTo(0, 0);
  };

  const currentQuestion: Question | undefined = QUESTIONS[step - 1];

  // Render Introduction
  if (step === 0) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center p-4 md:p-6">
        <div className="max-w-2xl w-full bg-white rounded-3xl shadow-2xl shadow-stone-200/50 overflow-hidden flex flex-col">
          <div className="bg-navy-900 p-8 md:p-10 text-center relative overflow-hidden">
            {/* Decorative background element */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
            
            <div className="relative z-10">
              <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full bg-emerald-600 mb-6 shadow-lg border-4 border-navy-800">
                <svg className="w-8 h-8 md:w-10 md:h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              </div>
              <h1 className="text-3xl md:text-5xl font-bold text-white mb-3 tracking-tight">HairSafe Index</h1>
              <p className="text-emerald-100/80 font-light tracking-wide text-sm md:text-base uppercase">Calculadora de Segurança Capilar</p>
            </div>
          </div>
          
          <div className="p-6 md:p-10 space-y-6 md:space-y-8 flex-grow">
            <div className="space-y-4">
              <p className="text-lg md:text-xl text-stone-700 leading-relaxed font-serif">
                Você está prestes a realizar um transplante capilar? A qualidade do procedimento varia drasticamente.
              </p>
              <p className="text-stone-600 leading-relaxed">
                Esta ferramenta utiliza protocolos baseados na <strong>International Society of Hair Restoration Surgery (ISHRS)</strong> para avaliar o nível de profissionalismo e segurança da sua cirurgia.
              </p>
            </div>

            <div className="bg-emerald-50 border-l-4 border-emerald-500 p-4 rounded-r-lg">
              <p className="text-sm text-emerald-800 font-medium">
                🛡️ Análise imparcial baseada em critérios médicos rigorosos.
              </p>
            </div>

            <button 
              onClick={handleStart}
              className="w-full py-4 md:py-5 bg-navy-900 hover:bg-navy-800 text-white rounded-xl font-bold text-lg shadow-xl shadow-navy-900/10 transition-all transform hover:scale-[1.01] active:scale-[0.99]"
            >
              Começar Avaliação Gratuita
            </button>

            <div className="pt-4 border-t border-stone-100 text-center">
               <p className="text-sm text-stone-400 font-serif italic">
                Desenvolvido pelo Dr. Gabriel Saleh
               </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Render Loading
  if (step === QUESTIONS.length + 1) {
    return (
      <div className="min-h-screen bg-stone-50 flex flex-col items-center justify-center p-4 text-center">
        <div className="relative w-24 h-24 mb-8">
          <div className="absolute top-0 left-0 w-full h-full border-4 border-stone-200 rounded-full"></div>
          <div className="absolute top-0 left-0 w-full h-full border-4 border-emerald-500 rounded-full animate-spin border-t-transparent"></div>
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-navy-900 mb-3 font-serif">Processando Análise</h2>
        <p className="text-stone-500 animate-pulse">Comparando dados com o padrão ouro...</p>
      </div>
    );
  }

  // Render Results
  if (step === QUESTIONS.length + 2 && analysis) {
    return (
      <div className="min-h-screen bg-stone-50 py-8 px-4 md:py-12">
        <div className="max-w-4xl mx-auto">
          <ResultView result={analysis} onReset={handleReset} />
        </div>
      </div>
    );
  }

  // Render Questionnaire
  return (
    <div className="min-h-screen bg-stone-50 flex flex-col items-center md:justify-center py-8 px-4 md:px-6">
      <div className="w-full max-w-2xl flex flex-col h-full md:h-auto">
        
        {/* Header / Progress */}
        <div className="mb-6 md:mb-8">
          <div className="flex justify-between items-center mb-3 px-1">
            <span className="text-xs font-bold tracking-widest text-emerald-600 uppercase">
              Passo {step} de {QUESTIONS.length}
            </span>
            <button 
              onClick={handleBack} 
              className="text-stone-400 hover:text-navy-900 transition-colors text-sm font-medium flex items-center"
            >
              <span className="mr-1">←</span> Voltar
            </button>
          </div>
          <div className="w-full bg-stone-200 rounded-full h-1.5 md:h-2">
            <div 
              className="bg-navy-900 h-1.5 md:h-2 rounded-full transition-all duration-500 ease-out" 
              style={{ width: `${((step - 1) / QUESTIONS.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-3xl shadow-xl shadow-stone-200/60 p-6 md:p-10 flex-grow flex flex-col justify-center relative animate-fade-in">
          
          <div className="mb-8 md:mb-10">
            <h2 className="text-2xl md:text-4xl font-bold text-navy-900 mb-4 leading-tight font-serif">
              {currentQuestion?.text}
            </h2>
            {currentQuestion?.subtext && (
              <p className="text-stone-500 text-base md:text-lg leading-relaxed border-l-2 border-emerald-400 pl-4">
                {currentQuestion.subtext}
              </p>
            )}
          </div>

          <div className="space-y-3 md:space-y-4">
            {currentQuestion?.type === 'BOOLEAN' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button
                  onClick={() => { handleAnswer(currentQuestion.id, true); handleNext(); }}
                  className={`p-5 md:p-6 rounded-xl border-2 text-left transition-all duration-200 group hover:shadow-md ${answers[currentQuestion.id] === true ? 'border-emerald-500 bg-emerald-50' : 'border-stone-100 hover:border-emerald-300 hover:bg-white bg-stone-50'}`}
                >
                  <span className={`text-lg font-bold block mb-1 group-hover:text-emerald-700 ${answers[currentQuestion.id] === true ? 'text-emerald-800' : 'text-navy-900'}`}>Sim</span>
                  <span className="text-stone-500 text-sm">Confirmar</span>
                </button>
                <button
                  onClick={() => { handleAnswer(currentQuestion.id, false); handleNext(); }}
                  className={`p-5 md:p-6 rounded-xl border-2 text-left transition-all duration-200 group hover:shadow-md ${answers[currentQuestion.id] === false ? 'border-emerald-500 bg-emerald-50' : 'border-stone-100 hover:border-emerald-300 hover:bg-white bg-stone-50'}`}
                >
                  <span className={`text-lg font-bold block mb-1 group-hover:text-emerald-700 ${answers[currentQuestion.id] === false ? 'text-emerald-800' : 'text-navy-900'}`}>Não</span>
                  <span className="text-stone-500 text-sm">Negar</span>
                </button>
              </div>
            )}

            {currentQuestion?.type === 'SELECT' && currentQuestion.options?.map((opt) => (
              <button
                key={opt.value.toString()}
                onClick={() => { handleAnswer(currentQuestion.id, opt.value); setTimeout(handleNext, 150); }}
                className={`w-full p-5 rounded-xl border-2 text-left transition-all duration-200 group flex items-center hover:shadow-md ${answers[currentQuestion.id] === opt.value ? 'border-emerald-500 bg-emerald-50 ring-1 ring-emerald-500' : 'border-stone-100 hover:border-emerald-300 hover:bg-white bg-stone-50'}`}
              >
                <div className={`w-5 h-5 rounded-full border-2 mr-4 flex items-center justify-center flex-shrink-0 ${answers[currentQuestion.id] === opt.value ? 'border-emerald-600 bg-emerald-600' : 'border-stone-300 group-hover:border-emerald-400'}`}>
                  {answers[currentQuestion.id] === opt.value && <div className="w-2 h-2 bg-white rounded-full" />}
                </div>
                <span className={`font-medium md:text-lg group-hover:text-navy-900 ${answers[currentQuestion.id] === opt.value ? 'text-navy-900 font-bold' : 'text-stone-700'}`}>{opt.label}</span>
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default App;