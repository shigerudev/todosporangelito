import { API_URL } from '../config';

const API_BASE = `${API_URL}/api`;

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

  /**
   * Redirige al checkout de Recurrente.com con el monto indicado.
   */
  createCheckoutSession: async (amount) => {
    return {
      success: true,
      checkoutUrl: `https://app.recurrente.com/s/todos-por-angelito/donar-q${amount}`,
      amount
    };
  },

  /**
   * Suscribe al frontend a actualizaciones reales desde el backend.
   * Hace polling cada 15 segundos y dispara el toast si hay nuevas donaciones.
   */
  subscribeToDonationUpdates: (callback) => {
    let lastDonorsCount = null;

    const poll = async () => {
      try {
        const response = await fetch(`${API_BASE}/donations/campaign-status`);
        if (!response.ok) return;
        const data = await response.json();

        // Si hay más donantes que antes, es una donación nueva → mostrar toast
        if (lastDonorsCount !== null && data.donorsCount > lastDonorsCount) {
          const newest = data.recentDonations[0];
          if (newest) {
            const event = new CustomEvent('live_donation', {
              detail: { name: newest.name, amount: newest.amount }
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

    poll(); // Ejecutar de inmediato al suscribirse
    const interval = setInterval(poll, 15000); // Luego cada 15 segundos

    return () => clearInterval(interval);
  },
};
