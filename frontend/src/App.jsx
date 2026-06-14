import React, { useEffect, useState } from 'react';
import Hero from './components/Hero';
import ProgressBar from './components/ProgressBar';
import DonationCard from './components/DonationCard';
import ShareButtons from './components/ShareButtons';
import TransparencySection from './components/TransparencySection';
import Footer from './components/Footer';
import { api } from './services/api';

function App() {
  const [campaignData, setCampaignData] = useState({
    goal: 26250,
    raised: 15450,
    donorsCount: 128,
    recentDonations: []
  });
  
  const [toast, setToast] = useState(null);

  useEffect(() => {
    // Cargar datos iniciales de la campaña
    const loadCampaignData = async () => {
      const data = await api.getCampaignStatus();
      setCampaignData(data);
    };

    loadCampaignData();

    // Suscribirse a actualizaciones en tiempo real (simuladas)
    const unsubscribe = api.subscribeToDonationUpdates((updatedData) => {
      setCampaignData(updatedData);
    });

    // Escuchar eventos de donación en vivo para mostrar el Toast
    const handleLiveDonation = (event) => {
      const { name, amount } = event.detail;
      setToast({ name, amount });
      
      // Ocultar el toast tras 6 segundos
      const timer = setTimeout(() => {
        setToast(null);
      }, 6000);

      return () => clearTimeout(timer);
    };

    window.addEventListener('live_donation', handleLiveDonation);

    return () => {
      unsubscribe();
      window.removeEventListener('live_donation', handleLiveDonation);
    };
  }, []);

  const handleDonationSuccess = (updatedData) => {
    setCampaignData(updatedData);
  };

  const formatGTQ = (amount) => {
    return new Intl.NumberFormat('es-GT', {
      style: 'currency',
      currency: 'GTQ',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount).replace('GTQ', 'Q');
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] text-slate-800 antialiased selection:bg-sky-100 selection:text-sky-900">
      
      {/* Navbar Minimalista */}
      <header className="sticky top-0 bg-[#faf9f6]/80 backdrop-blur-md border-b border-slate-100/50 z-40 transition-all duration-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <span className="w-8 h-8 rounded-full bg-gradient-to-tr from-sky-400 to-teal-500 flex items-center justify-center text-white font-black text-sm shadow-sm">
              👼
            </span>
            <span className="font-extrabold text-base sm:text-lg tracking-tight text-slate-800">
              Todos por Angelito
            </span>
          </div>
          <a
            href="#donar-seccion"
            className="py-2 px-4 sm:px-5 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs sm:text-sm rounded-xl shadow-xs transition-all hover:scale-105 active:scale-95"
          >
            Donar con Tarjeta
          </a>
        </div>
      </header>

      {/* Contenido Principal */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
        
        {/* Sección de Presentación (Hero) */}
        <Hero />

        {/* Sección de Donaciones e Impacto */}
        <section id="donar-seccion" className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-12 items-start scroll-mt-24">
          
          {/* Columna Izquierda: Progreso, Compartir e Historial de donantes */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Barra de progreso interactiva */}
            <ProgressBar
              raised={campaignData.raised}
              goal={campaignData.goal}
              donorsCount={campaignData.donorsCount}
            />

            {/* Compartir causa */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
              <ShareButtons />
            </div>

            {/* Lista de donaciones recientes para dar dinamismo */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
              <h3 className="text-base font-bold text-slate-800 mb-4 flex items-center gap-2">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
                </span>
                Corazones Solidarios Recientes
              </h3>
              
              {campaignData.recentDonations && campaignData.recentDonations.length > 0 ? (
                <div className="divide-y divide-slate-50">
                  {campaignData.recentDonations.map((donation) => (
                    <div key={donation.id} className="flex justify-between items-center py-3 first:pt-0 last:pb-0 animate-fade-in">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 font-bold text-sm flex items-center justify-center">
                          {donation.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-800">{donation.name}</p>
                          <p className="text-[11px] text-slate-400 font-medium">{donation.time}</p>
                        </div>
                      </div>
                      <span className="text-sm font-extrabold text-sky-600 bg-sky-50 px-3 py-1 rounded-xl">
                        +{formatGTQ(donation.amount)}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-400 italic text-center py-4">
                  Cargando aportes solidarios...
                </p>
              )}
            </div>

          </div>

          {/* Columna Derecha: Tarjeta de Donación */}
          <div className="lg:col-span-5 h-full">
            <DonationCard onDonationSuccess={handleDonationSuccess} />
          </div>

        </section>

        {/* Sección de Transparencia y Cuentas Bancarias */}
        <TransparencySection />

      </main>

      {/* Footer */}
      <Footer />

      {/* Toast Notificación de Donaciones en Vivo */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white rounded-2xl py-4 px-5 shadow-2xl flex items-center gap-4 max-w-sm border border-slate-800 animate-slide-in-right">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-sky-400 to-teal-500 flex items-center justify-center text-xl flex-shrink-0 animate-bounce">
            ❤️
          </div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">¡Nuevo aporte recibido!</p>
            <p className="text-sm font-medium mt-0.5">
              <span className="font-bold text-sky-400">{toast.name}</span> acaba de donar{' '}
              <span className="font-extrabold text-teal-300">{formatGTQ(toast.amount)}</span>.
            </p>
          </div>
          <button
            onClick={() => setToast(null)}
            className="text-slate-400 hover:text-white transition-colors p-1 rounded-lg cursor-pointer"
          >
            <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l18 18" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
