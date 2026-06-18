import { WHATSAPP_DONATION_PHONE } from '../config';

export function buildDonationWhatsAppUrl(amount) {
  const formattedAmount = amount.toLocaleString('es-GT');
  const message = `Hola, quiero donar Q${formattedAmount} para la campaña de Ángel Elías (Todos por Angelito).`;
  return `https://wa.me/${WHATSAPP_DONATION_PHONE}?text=${encodeURIComponent(message)}`;
}
