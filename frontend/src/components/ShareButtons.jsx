import React, { useState } from 'react';

const ShareButtons = () => {
  const [copied, setCopied] = useState(false);

  const getShareUrl = () => {
    try {
      return window.location.origin + window.location.pathname;
    } catch {
      return 'https://todosporangelito.help';
    }
  };

  const shareUrl = getShareUrl();
  const shareText = 'Ángel Elías tiene 3 meses y necesita una cirugía urgente por Craneosinostosis en Guatemala. ¡Apoyemos compartiendo o donando! Su apoyo hoy es su mañana. Conoce su historia y ayuda aquí:';
  const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`;
  const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch((err) => {
        console.error('Error al copiar el enlace: ', err);
      });
  };

  return (
    <div className="w-full py-4 relative">
      <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider text-center mb-3">
        ¿No puedes donar? ¡Apóyanos compartiendo!
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-2.5 px-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-medium transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 shadow-sm hover:shadow"
        >
          <span className="text-sm">WhatsApp</span>
        </a>

        <a
          href={facebookUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-2.5 px-3 bg-[#1877f2] hover:bg-[#166fe5] text-white rounded-xl font-medium transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 shadow-sm hover:shadow"
        >
          <span className="text-sm">Facebook</span>
        </a>

        <a
          href={twitterUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-2.5 px-3 bg-slate-900 hover:bg-black text-white rounded-xl font-medium transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 shadow-sm hover:shadow"
        >
          <span className="text-sm">Compartir</span>
        </a>

        <button
          onClick={handleCopyLink}
          className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl font-medium transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 shadow-sm hover:shadow cursor-pointer ${
            copied
              ? 'bg-teal-600 text-white'
              : 'bg-slate-200 hover:bg-slate-300 text-slate-700'
          }`}
        >
          <span className="text-sm">{copied ? '¡Copiado!' : 'Copiar link'}</span>
        </button>
      </div>
    </div>
  );
};

export default ShareButtons;
