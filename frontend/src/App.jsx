import React, { useEffect, useState } from 'react';
import Hero from './components/Hero';
import CraniosynostosisSection from './components/CraniosynostosisSection';
import ProgressBar from './components/ProgressBar';
import DonationCard from './components/DonationCard';
import ShareButtons from './components/ShareButtons';
import TransparencySection from './components/TransparencySection';
import Footer from './components/Footer';
import { api } from './services/api';
import { formatDonationTime } from './utils/formatDonationTime';
import { sortDonationsByAmountThenRecent } from './utils/sortDonations';
import angelIcon from './assets/angel.png';

function App() {
  const [campaignData, setCampaignData] = useState({
    goal: 26250,
    raised: 0,
    donorsCount: 0,
    recentDonations: [],
  });
  const [toast, setToast] = useState(null);
  const [campaignLoaded, setCampaignLoaded] = useState(false);
  const [showAllDonors, setShowAllDonors] = useState(false);
  const [allDonations, setAllDonations] = useState([]);
  const [loadingAllDonors, setLoadingAllDonors] = useState(false);

  useEffect(() => {
    localStorage.removeItem('todosporangelito_campaign_data');

    const unsubscribe = api.subscribeToDonationUpdates((updatedData) => {
      setCampaignData(updatedData);
      setCampaignLoaded(true);
    });

    const handleLiveDonation = (event) => {
      const { name, amount } = event.detail;
      setToast({ name, amount });
      const timer = setTimeout(() => setToast(null), 6000);
      return () => clearTimeout(timer);
    };

    window.addEventListener('live_donation', handleLiveDonation);

    return () => {
      unsubscribe();
      window.removeEventListener('live_donation', handleLiveDonation);
    };
  }, []);

  const formatGTQ = (amount) => {
    return new Intl.NumberFormat('es-GT', {
      style: 'currency',
      currency: 'GTQ',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount).replace('GTQ', 'Q');
  };

  const handleOpenAllDonors = async () => {
    setShowAllDonors(true);
    setLoadingAllDonors(true);
    const donations = sortDonationsByAmountThenRecent(await api.getAllDonations());
    setAllDonations(donations);
    setLoadingAllDonors(false);
  };

  const featuredDonations = sortDonationsByAmountThenRecent(campaignData.recentDonations);

  return (
    <div className="min-h-screen bg-[#faf9f6] text-slate-800 antialiased selection:bg-sky-100 selection:text-sky-900">
      <header className="sticky top-0 bg-[#faf9f6]/80 backdrop-blur-md border-b border-slate-100/50 z-40 transition-all duration-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <img src={angelIcon} alt="Todos por Angelito" className="w-8 h-8" />
            <span className="font-extrabold text-base sm:text-lg tracking-tight text-slate-800">
              Todos por Angelito
            </span>
          </div>
          <a
            href="#colaborar-tarjeta"
            className="py-2 px-4 sm:px-5 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs sm:text-sm rounded-xl shadow-xs transition-all hover:scale-105 active:scale-95"
          >
            Donar con Tarjeta
          </a>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
        <Hero />
        <CraniosynostosisSection />

        <section id="donar-seccion" className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-12 items-start scroll-mt-24">
          <div className="lg:col-span-7">
            <ProgressBar
              raised={campaignData.raised}
              goal={campaignData.goal}
              donorsCount={campaignData.donorsCount}
            />
          </div>

          <div className="lg:col-span-5 space-y-6">
            <DonationCard />
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
              <ShareButtons />
            </div>
          </div>

          <div className="lg:col-span-12 bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
                </span>
                Corazones Solidarios
              </h3>
              {campaignLoaded && campaignData.donorsCount > 0 && (
                <button
                  type="button"
                  onClick={handleOpenAllDonors}
                  className="text-xs font-semibold text-sky-600 hover:text-sky-700 bg-sky-50 hover:bg-sky-100 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                >
                  Ver todos los donadores ({campaignData.donorsCount})
                </button>
              )}
            </div>

            {!campaignLoaded ? (
              <p className="text-xs text-slate-400 italic text-center py-4">
                Cargando aportes solidarios...
              </p>
            ) : featuredDonations.length > 0 ? (
              <div className="divide-y divide-slate-50">
                {featuredDonations.map((donation) => (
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
                Aún no hay aportes registrados. ¡Sé el primero en donar!
              </p>
            )}
          </div>
        </section>

        <TransparencySection />
      </main>

      <Footer />

      {showAllDonors && (
        <div
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50"
          onClick={() => setShowAllDonors(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-lg w-full shadow-2xl overflow-hidden border border-slate-100 flex flex-col max-h-[85vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 bg-slate-50 border-b border-slate-100 flex justify-between items-start">
              <div>
                <h3 className="text-lg font-bold text-slate-800">Todos los donadores</h3>
                <p className="text-xs text-slate-500 mt-1">
                  {campaignData.donorsCount} aporte{campaignData.donorsCount !== 1 ? 's' : ''} solidario{campaignData.donorsCount !== 1 ? 's' : ''}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAllDonors(false)}
                className="p-1 rounded-lg hover:bg-slate-200 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
                aria-label="Cerrar"
              >
                <svg className="w-6 h-6 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="p-4 overflow-y-auto flex-1 max-h-[70vh]">
              {loadingAllDonors ? (
                <p className="text-sm text-slate-400 italic text-center py-8">Cargando donadores...</p>
              ) : allDonations.length === 0 ? (
                <p className="text-sm text-slate-400 italic text-center py-8">Aún no hay aportes registrados.</p>
              ) : (
                <div className="divide-y divide-slate-50">
                  {allDonations.map((donation) => (
                    <div key={donation.id} className="flex justify-between items-center py-3 first:pt-0 last:pb-0">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 font-bold text-sm flex items-center justify-center">
                          {donation.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-800">{donation.name}</p>
                          <p className="text-[11px] text-slate-400 font-medium">
                            {formatDonationTime(donation.time)}
                          </p>
                        </div>
                      </div>
                      <span className="text-sm font-extrabold text-sky-600 bg-sky-50 px-3 py-1 rounded-xl">
                        +{formatGTQ(donation.amount)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:w-80 bg-white shadow-2xl rounded-2xl border border-teal-100 p-4 z-50 animate-fade-in">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center text-teal-600 font-bold">
              {toast.name.charAt(0)}
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800">¡Nuevo aporte solidario!</p>
              <p className="text-xs text-slate-500">
                {toast.name} donó {formatGTQ(toast.amount)}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
