import React from 'react';

interface GaugeProps {
  score: number;
}

export const Gauge: React.FC<GaugeProps> = ({ score }) => {
  // Calculate color based on score
  let color = "text-red-500";
  let statusText = "Crítico";
  
  if (score >= 90) {
    color = "text-emerald-500";
    statusText = "Excelente";
  } else if (score >= 70) {
    color = "text-blue-500";
    statusText = "Bom";
  } else if (score >= 50) {
    color = "text-yellow-500";
    statusText = "Atenção";
  }

  // SVG properties
  const radius = 85;
  const circumference = 2 * Math.PI * radius;
  // Only show half circle (semicircle gauge) implies logic adjustment, 
  // but full circle gauge is easier for responsive. Let's do a partial circle (220 degrees).
  
  const offset = circumference - ((score / 100) * circumference);

  return (
    <div className="relative flex flex-col items-center justify-center w-64 h-64 mx-auto">
      <svg className="transform -rotate-90 w-full h-full" viewBox="0 0 200 200">
        {/* Background Circle */}
        <circle
          cx="100"
          cy="100"
          r={radius}
          stroke="currentColor"
          strokeWidth="15"
          fill="transparent"
          className="text-slate-200"
        />
        {/* Progress Circle */}
        <circle
          cx="100"
          cy="100"
          r={radius}
          stroke="currentColor"
          strokeWidth="15"
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className={`${color} transition-all duration-1000 ease-out`}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className={`text-5xl font-bold ${color}`}>{score}</span>
        <span className="text-slate-500 text-sm uppercase tracking-widest mt-1">Score</span>
        <span className={`text-sm font-medium mt-2 px-3 py-1 rounded-full bg-slate-100 ${color}`}>
          {statusText}
        </span>
      </div>
    </div>
  );
};
