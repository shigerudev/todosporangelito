import React, { useEffect, useState } from 'react';

const ProgressBar = ({ raised = 0, goal = 26250, donorsCount = 0 }) => {
  const [width, setWidth] = useState(0);

  const percentage = Math.min(100, (raised / goal) * 100);
  const formattedPercentage = percentage.toFixed(1);

  useEffect(() => {
    // Retraso corto para permitir la animación de entrada
    const timer = setTimeout(() => {
      setWidth(percentage);
    }, 150);
    return () => clearTimeout(timer);
  }, [percentage]);

  const formatGTQ = (amount) => {
    return new Intl.NumberFormat('es-GT', {
      style: 'currency',
      currency: 'GTQ',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount).replace('GTQ', 'Q');
  };

  return (
    <div className="w-full bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
      <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-2 mb-4">
        {/* Recaudado */}
        <div>
          <span className="text-sm font-medium text-slate-500 block uppercase tracking-wider">Recaudado</span>
          <div className="flex items-baseline gap-1.5">
            <span className="text-3xl sm:text-4xl font-extrabold text-slate-800 tracking-tight">
              {formatGTQ(raised)}
            </span>
            <span className="text-slate-400 text-sm">
              de {formatGTQ(goal)} meta
            </span>
          </div>
        </div>

        {/* Porcentaje y donantes */}
        <div className="flex justify-between md:flex-col md:items-end gap-1 border-t border-slate-50 md:border-t-0 pt-2 md:pt-0">
          <div className="flex items-center gap-1.5">
            <span className="text-2xl font-bold text-sky-600">
              {formattedPercentage}%
            </span>
          </div>
          <span className="text-xs sm:text-sm text-slate-500 flex items-center gap-1">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500"></span>
            </span>
            <span className="font-semibold text-slate-700">{donorsCount}</span> donantes
          </span>
        </div>
      </div>

      {/* Progress Bar Container */}
      <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden relative">
        <div
          className="h-full bg-gradient-to-r from-sky-400 via-sky-500 to-teal-500 rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${width}%` }}
        />
      </div>

      {/* Frase motivacional corta */}
      <div className="mt-4 flex justify-between items-center text-xs text-slate-500">
        <span>¡Cada quetzal nos acerca más a la cirugía!</span>
        <span className="font-medium text-sky-600">Ángel Elías te da las gracias</span>
      </div>
    </div>
  );
};

export default ProgressBar;
