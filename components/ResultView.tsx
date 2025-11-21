import React from 'react';
import { AnalysisResult } from '../types';
import { Gauge } from './Gauge';
import ReactMarkdown from 'react-markdown';

interface ResultViewProps {
  result: AnalysisResult;
  onReset: () => void;
}

export const ResultView: React.FC<ResultViewProps> = ({ result, onReset }) => {
  return (
    <div className="animate-fade-in-up space-y-6 md:space-y-8 pb-12">
      
      {/* Header Section */}
      <div className="text-center space-y-3 md:space-y-4">
        <div className="inline-block px-4 py-1 rounded-full bg-navy-900 text-emerald-400 text-xs font-bold tracking-widest uppercase mb-2">Relatório Final</div>
        <h2 className="text-3xl md:text-5xl font-bold text-navy-900 font-serif">Diagnóstico de Risco</h2>
        <p className="text-stone-500 max-w-xl mx-auto">Análise baseada nos protocolos internacionais de segurança capilar.</p>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-3xl shadow-xl shadow-stone-200/50 border border-stone-100 overflow-hidden">
        {/* Top Gradient Line */}
        <div className="h-2 w-full bg-gradient-to-r from-navy-900 via-emerald-500 to-navy-900"></div>
        
        <div className="p-6 md:p-10">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12">
            
            {/* Left Column: Gauge */}
            <div className="w-full md:w-1/3 flex flex-col items-center justify-center pt-4">
              <Gauge score={result.score} />
              <p className="mt-6 text-center text-navy-900 font-serif font-medium text-lg italic leading-snug">
                "{result.summary}"
              </p>
            </div>

            {/* Right Column: Flags */}
            <div className="w-full md:w-2/3 space-y-6">
              {/* Red Flags */}
              <div className="bg-red-50/50 border border-red-100 rounded-2xl p-5 md:p-6">
                <h3 className="text-red-800 font-bold flex items-center mb-3 font-serif text-lg">
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-red-100 text-red-600 mr-2 text-xs">⚠️</span>
                  Pontos de Atenção
                </h3>
                {result.redFlags.length > 0 ? (
                  <ul className="space-y-3">
                    {result.redFlags.map((flag, idx) => (
                      <li key={idx} className="flex items-start text-red-900/80 text-sm md:text-base">
                        <span className="mr-2 mt-1.5 w-1.5 h-1.5 bg-red-400 rounded-full flex-shrink-0"></span>
                        {flag}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-red-400 italic pl-8">Nenhum ponto crítico detectado.</p>
                )}
              </div>

              {/* Green Flags */}
              <div className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-5 md:p-6">
                <h3 className="text-emerald-800 font-bold flex items-center mb-3 font-serif text-lg">
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 mr-2 text-xs">✓</span>
                  Pontos Fortes
                </h3>
                {result.greenFlags.length > 0 ? (
                  <ul className="space-y-3">
                    {result.greenFlags.map((flag, idx) => (
                      <li key={idx} className="flex items-start text-emerald-900/80 text-sm md:text-base">
                        <span className="mr-2 mt-1.5 w-1.5 h-1.5 bg-emerald-500 rounded-full flex-shrink-0"></span>
                        {flag}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-emerald-400 italic pl-8">Poucos pontos positivos claros.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Analysis Text */}
      <div className="bg-white p-6 md:p-10 rounded-3xl shadow-lg border border-stone-100">
        <h3 className="text-2xl font-bold text-navy-900 mb-6 font-serif flex items-center">
          <span className="w-8 h-1 bg-emerald-500 mr-4 rounded-full"></span>
          Relatório Técnico Detalhado
        </h3>
        <div className="prose prose-stone prose-lg max-w-none text-stone-600 whitespace-pre-wrap leading-relaxed font-light">
          <ReactMarkdown>{result.detailedAnalysis}</ReactMarkdown>
        </div>
      </div>

      <div className="space-y-6 text-center">
        <button 
          onClick={onReset}
          className="w-full md:w-auto px-12 py-4 bg-navy-900 text-white rounded-xl font-bold hover:bg-navy-800 transition-colors shadow-xl shadow-navy-900/10 transform hover:-translate-y-0.5"
        >
          Realizar Nova Avaliação
        </button>
        
        <p className="text-stone-400 font-serif italic text-sm pt-4">
          Desenvolvido pelo Dr. Gabriel Saleh
        </p>
      </div>
    </div>
  );
};