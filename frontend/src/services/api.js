import { API_URL } from '../config';

const API_BASE = `${API_URL}/api`;
const POLL_INTERVAL_MS = 8000;

export const api = {
  /**
   * Obtiene el estado actual de la campaña desde el backend real.
   */
  getCampaignStatus: async () => {
    try {
      const response = await fetch(`${API_BASE}/donations/campaign-status`);
      if (!response.ok) throw new Error('Error al obtener el estado de la campaña.');
      return await response.json();
    } catch (error) {
      console.error(error.message);
      return { goal: 26250, raised: 0, donorsCount: 0, recentDonations: [] };
    }
  },

  getAllDonations: async () => {
    try {
      const response = await fetch(`${API_BASE}/donations`);
      if (!response.ok) throw new Error('Error al obtener las donaciones.');
      return await response.json();
    } catch (error) {
      console.error(error.message);
      return [];
    }
  },

  /**
   * Suscribe al frontend a actualizaciones reales desde el backend.
   * Hace polling cada 8 segundos y dispara el toast si hay nuevas donaciones.
   */
  subscribeToDonationUpdates: (callback) => {
    let lastDonorsCount = null;
    let intervalId = null;

    const poll = async () => {
      try {
        const response = await fetch(`${API_BASE}/donations/campaign-status`);
        if (!response.ok) return;
        const data = await response.json();

        const newest = data.latestDonation ?? (
          data.recentDonations?.length
            ? [...data.recentDonations].sort((a, b) => b.id - a.id)[0]
            : null
        );
        if (lastDonorsCount !== null && data.donorsCount > lastDonorsCount) {
          if (newest) {
            const event = new CustomEvent('live_donation', {
              detail: { name: newest.name, amount: newest.amount },
            });
            window.dispatchEvent(event);
          }
        }

        lastDonorsCount = data.donorsCount;
        callback(data);
      } catch (error) {
        console.error('Error en polling:', error.message);
      }
    };

    const startPolling = () => {
      if (intervalId) return;
      poll();
      intervalId = setInterval(poll, POLL_INTERVAL_MS);
    };

    const stopPolling = () => {
      if (!intervalId) return;
      clearInterval(intervalId);
      intervalId = null;
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        poll();
        startPolling();
      } else {
        stopPolling();
      }
    };

    startPolling();
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      stopPolling();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  },
};
