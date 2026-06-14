import React, { useState } from 'react';
import { api } from '../services/api';

const DonationCard = ({ onDonationSuccess }) => {
  const [selectedAmount, setSelectedAmount] = useState(100);
  const [customAmount, setCustomAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [simulatedUrl, setSimulatedUrl] = useState(null);

  const quickAmounts = [50, 100, 250];

  const handleQuickSelect = (amount) => {
    setSelectedAmount(amount);
    setCustomAmount('');
    setSimulatedUrl(null);
  };

  const handleCustomChange = (e) => {
    const value = e.target.value;
    if (value === '' || (/^\d+$/.test(value) && parseInt(value) >= 0)) {
      setCustomAmount(value);
      setSelectedAmount(null);
      setSimulatedUrl(null);
    }
  };

  const getFinalAmount = () => {
    if (selectedAmount !== null) return selectedAmount;
    const custom = parseInt(customAmount);
    return isNaN(custom) ? 0 : custom;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const amount = getFinalAmount();
    if (amount <= 0) {
      alert("Por favor, ingresa o selecciona un monto válido para donar.");
      return;
    }

    setLoading(true);
    try {
      const response = await api.createCheckoutSession(amount);
      if (response.success) {
        setSimulatedUrl(response.checkoutUrl);
        // Simular redirección abriendo una nueva pestaña
        setTimeout(() => {
          setLoading(false);
          window.open(response.checkoutUrl, '_blank');
        }, 1200);
      }
    } catch (err) {
      console.error(err);
      setLoading(false);
      alert("Ocurrió un error al procesar la donación.");
    }
  };

  // Función para probar localmente la barra de progreso sin pasarela
  const handleSimulateLocalSuccess = () => {
    const amount = getFinalAmount();
    if (amount <= 0) {
      alert("Por favor, ingresa o selecciona un monto válido.");
      return;
    }
    const updatedData = api.simulateLocalDonation(amount);
    if (onDonationSuccess) {
      onDonationSuccess(updatedData);
    }
    // Pequeño feedback visual temporal
    alert(`¡Simulación exitosa! Se sumaron Q${amount} a la campaña local.`);
  };

  const amount = getFinalAmount();

  return (
    <div className="w-full bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            Colaborar con Tarjeta
          </h2>
          <span className="bg-sky-100 text-sky-700 text-xs font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider">
            Recurrente
          </span>
        </div>
        
        <p className="text-slate-500 text-sm mb-6 leading-relaxed">
          Haz una donación en línea segura usando tu tarjeta de crédito o débito a través de la pasarela **Recurrente.com**.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Botones rápidos */}
          <div className="grid grid-cols-3 gap-3">
            {quickAmounts.map((amt) => (
              <button
                key={amt}
                type="button"
                onClick={() => handleQuickSelect(amt)}
                className={`py-3.5 px-2 rounded-xl text-center font-bold transition-all duration-200 cursor-pointer text-base md:text-lg hover:shadow-sm ${
                  selectedAmount === amt
                    ? 'bg-sky-600 text-white shadow-md shadow-sky-100 scale-[1.02]'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-100'
                }`}
              >
                Q{amt}
              </button>
            ))}
          </div>

          {/* Monto personalizado */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
              Monto Personalizado (GTQ)
            </label>
            <div className="relative rounded-xl shadow-sm">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <span className="text-slate-400 font-semibold text-lg">Q</span>
              </div>
              <input
                type="text"
                name="amount"
                id="amount"
                className="block w-full pl-9 pr-4 py-3.5 bg-slate-50 border border-slate-100 rounded-xl text-slate-800 font-bold placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 focus:bg-white text-lg transition-all"
                placeholder="Ingresar otro monto"
                value={customAmount}
                onChange={handleCustomChange}
              />
            </div>
          </div>

          {/* Botón de envío */}
          <button
            type="submit"
            disabled={loading || amount <= 0}
            className={`w-full py-4 px-6 rounded-xl font-bold text-white shadow-lg transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer ${
              amount > 0
                ? 'bg-sky-600 hover:bg-sky-700 shadow-sky-100 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0'
                : 'bg-slate-300 shadow-none cursor-not-allowed'
            }`}
          >
            {loading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Redirigiendo a Recurrente...
              </>
            ) : (
              <>
                <span>Donar Q{amount.toLocaleString('es-GT')}</span>
                <svg className="w-5 h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </>
            )}
          </button>
        </form>

        {/* Link simulado si fue generado */}
        {simulatedUrl && (
          <div className="mt-4 p-3 bg-sky-50 rounded-xl border border-sky-100 text-xs text-sky-800 text-center">
            <p className="font-semibold">¡Checkout generado con éxito!</p>
            <p className="mt-1">
              Si no se abrió automáticamente,{' '}
              <a
                href={simulatedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-bold text-sky-900"
              >
                haz clic aquí para abrir la pasarela
              </a>.
            </p>
          </div>
        )}
      </div>

      {/* Sección para simulación local para testing */}
      <div className="mt-6 pt-4 border-t border-slate-100 bg-slate-50/50 rounded-xl p-3 text-center">
        <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block mb-2">
          Área de Pruebas (Frontend)
        </span>
        <button
          type="button"
          onClick={handleSimulateLocalSuccess}
          disabled={amount <= 0}
          className={`text-xs py-2 px-4 rounded-lg border font-semibold transition-all cursor-pointer ${
            amount > 0
              ? 'bg-white hover:bg-slate-100 border-slate-200 text-slate-700 hover:shadow-xs'
              : 'bg-slate-100 border-transparent text-slate-400 cursor-not-allowed'
          }`}
        >
          Simular pago exitoso localmente
        </button>
        <span className="text-[10px] text-slate-400 block mt-1">
          Actualiza la barra de progreso en vivo al instante.
        </span>
      </div>
    </div>
  );
};

export default DonationCard;
