import React, { useState } from 'react';
import { buildDonationWhatsAppUrl } from '../utils/whatsappDonation';

const DonationCard = () => {
  const [selectedAmount, setSelectedAmount] = useState(100);
  const [customAmount, setCustomAmount] = useState('');

  const quickAmounts = [50, 100, 250];

  const handleQuickSelect = (amount) => {
    setSelectedAmount(amount);
    setCustomAmount('');
  };

  const handleCustomChange = (e) => {
    const value = e.target.value;
    if (value === '' || (/^\d+$/.test(value) && parseInt(value) >= 0)) {
      setCustomAmount(value);
      setSelectedAmount(null);
    }
  };

  const getFinalAmount = () => {
    if (selectedAmount !== null) return selectedAmount;
    const custom = parseInt(customAmount);
    return isNaN(custom) ? 0 : custom;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const amount = getFinalAmount();
    if (amount <= 0) {
      alert('Por favor, ingresa o selecciona un monto válido para donar.');
      return;
    }

    window.open(buildDonationWhatsAppUrl(amount), '_blank');
  };

  const amount = getFinalAmount();

  return (
    <div id="colaborar-tarjeta" className="w-full bg-white rounded-2xl p-6 shadow-sm border border-slate-100 scroll-mt-24">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          Colaborar con Tarjeta
        </h2>
        <span className="bg-green-100 text-green-700 text-xs font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider">
          WhatsApp
        </span>
      </div>

      <p className="text-slate-500 text-sm mb-6 leading-relaxed">
        Selecciona el monto y te conectaremos por WhatsApp con la familia. Ellos te enviarán el link seguro de <strong>Recurrente.com</strong> para completar tu donación con tarjeta.
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">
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

        <button
          type="submit"
          disabled={amount <= 0}
          className={`w-full py-4 px-6 rounded-xl font-bold text-white shadow-lg transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer ${
            amount > 0
              ? 'bg-green-600 hover:bg-green-700 shadow-green-100 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0'
              : 'bg-slate-300 shadow-none cursor-not-allowed'
          }`}
        >
          <span>Solicitar link por WhatsApp — Q{amount.toLocaleString('es-GT')}</span>
        </button>
      </form>
    </div>
  );
};

export default DonationCard;
