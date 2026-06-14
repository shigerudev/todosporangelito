/**
 * Servicio de API (Simulado para Frontend)
 * Permite manejar el estado de la campaña y simular la integración con Recurrente.com
 */

// Estado inicial simulado en LocalStorage para persistencia local durante el desarrollo
const INITIAL_STATUS = {
  goal: 26250,
  raised: 15450,
  donorsCount: 128,
  recentDonations: [
    { id: 1, name: "María C.", amount: 100, time: "Hace 5 min" },
    { id: 2, name: "Carlos S.", amount: 50, time: "Hace 20 min" },
    { id: 3, name: "Anónimo", amount: 250, time: "Hace 1 hora" },
    { id: 4, name: "Sofía G.", amount: 100, time: "Hace 3 horas" },
    { id: 5, name: "Juan P.", amount: 50, time: "Hace 5 horas" },
  ]
};

const getStorageData = () => {
  const data = localStorage.getItem('todosporangelito_campaign_data');
  if (!data) {
    localStorage.setItem('todosporangelito_campaign_data', JSON.stringify(INITIAL_STATUS));
    return INITIAL_STATUS;
  }
  return JSON.parse(data);
};

const saveStorageData = (data) => {
  localStorage.setItem('todosporangelito_campaign_data', JSON.stringify(data));
};

export const api = {
  /**
   * Obtiene el estado actual de la campaña
   */
  getCampaignStatus: async () => {
    // Simula retraso de red de 300ms
    await new Promise(resolve => setTimeout(resolve, 300));
    return getStorageData();
  },

  /**
   * Simula la creación de un link de pago con Recurrente.com
   * @param {number} amount Monto en Quetzales
   */
  createCheckoutSession: async (amount) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Aquí iría el fetch real hacia el backend, por ejemplo:
    // const response = await fetch('/api/donations/checkout', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ amount })
    // });
    // return await response.json();

    // Simulación del link de checkout en la pasarela de Recurrente.com
    return {
      success: true,
      checkoutUrl: `https://app.recurrente.com/s/todos-por-angelito/donar-q${amount}`,
      amount
    };
  },

  /**
   * Suscribe al frontend a actualizaciones simuladas en tiempo real.
   * Esto simulará donaciones que caen aleatoriamente para demostrar el funcionamiento dinámico.
   * @param {function} callback Función que recibe el estado actualizado
   */
  subscribeToDonationUpdates: (callback) => {
    const interval = setInterval(() => {
      // 10% de probabilidad de que ocurra una donación simulada cada 25 segundos
      if (Math.random() < 0.15) {
        const currentData = getStorageData();
        
        // Si ya llegamos a la meta, no simular más donaciones automáticas
        if (currentData.raised >= currentData.goal) return;

        const possibleAmounts = [50, 100, 150, 200, 250, 500];
        const randomAmount = possibleAmounts[Math.floor(Math.random() * possibleAmounts.length)];
        const names = ["Roberto M.", "Ana L.", "Fernando T.", "Gabriela R.", "Anónimo", "Estuardo P.", "Lucía V."];
        const randomName = names[Math.floor(Math.random() * names.length)];

        const updatedData = {
          ...currentData,
          raised: currentData.raised + randomAmount,
          donorsCount: currentData.donorsCount + 1,
          recentDonations: [
            {
              id: Date.now(),
              name: randomName,
              amount: randomAmount,
              time: "¡Justo ahora!"
            },
            ...currentData.recentDonations.slice(0, 4) // Mantener solo las últimas 5
          ]
        };

        saveStorageData(updatedData);
        callback(updatedData);

        // Desparar un evento personalizado de donación en vivo para las alertas
        const event = new CustomEvent('live_donation', { detail: { name: randomName, amount: randomAmount } });
        window.dispatchEvent(event);
      }
    }, 20000); // Revisar cada 20 segundos

    return () => clearInterval(interval);
  },

  /**
   * Método de utilidad para simular una donación exitosa localmente (para probar la UI)
   */
  simulateLocalDonation: (amount, name = "Tú") => {
    const currentData = getStorageData();
    const updatedData = {
      ...currentData,
      raised: currentData.raised + amount,
      donorsCount: currentData.donorsCount + 1,
      recentDonations: [
        {
          id: Date.now(),
          name: name,
          amount: amount,
          time: "¡Justo ahora!"
        },
        ...currentData.recentDonations.slice(0, 4)
      ]
    };
    saveStorageData(updatedData);
    
    // Desparar evento personalizado
    const event = new CustomEvent('live_donation', { detail: { name, amount } });
    window.dispatchEvent(event);
    
    return updatedData;
  }
};
