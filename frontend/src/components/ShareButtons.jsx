import React, { useState } from 'react';

const ShareButtons = () => {
  const [copied, setCopied] = useState(false);
  const [instagramCopied, setInstagramCopied] = useState(false);

  const getShareUrl = () => {
    try {
      return window.location.href;
    } catch {
      return "https://todosporangelito.help";
    }
  };

  const shareUrl = getShareUrl();
  const shareText = "Ángel Elías tiene 3 meses y necesita una cirugía urgente por Craneosinostosis en Guatemala. ¡Apoyemos compartiendo o donando! Su apoyo hoy es su mañana. ❤️ Conoce su historia y ayuda aquí:";
  
  const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText + " " + shareUrl)}`;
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

  const handleInstagramShare = () => {
    navigator.clipboard.writeText(shareUrl)
      .then(() => {
        setInstagramCopied(true);
        setTimeout(() => setInstagramCopied(false), 4000);
        // Intentar abrir Instagram en una pestaña nueva para facilitar la navegación
        window.open('https://www.instagram.com/', '_blank');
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
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {/* WhatsApp */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-2.5 px-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-medium transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 shadow-sm hover:shadow"
        >
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.451 5.403.002 9.803-4.386 9.807-9.773.002-2.61-1.01-5.063-2.85-6.905C16.39 2.085 13.934.82 11.39.82 5.981.82 1.584 5.21 1.581 10.598c-.001 1.554.41 3.078 1.192 4.436L1.83 20.9l5.95-1.56c-.053-.02-.1-.04-.13-.05zM18.067 14.9c-.29-.145-1.72-.85-1.985-.945-.268-.1-.463-.145-.66.15-.195.29-.755.945-.925 1.14-.17.195-.34.22-.63.075-.29-.145-1.223-.45-2.33-1.437-.86-.767-1.44-1.716-1.61-2.006-.17-.29-.018-.447.127-.59.13-.13.29-.34.435-.51.145-.17.195-.29.29-.485.097-.195.048-.364-.025-.51-.07-.145-.66-1.59-.905-2.18-.24-.576-.48-.5-.66-.51-.17-.008-.364-.01-.56-.01-.195 0-.514.073-.78.364-.268.29-1.02 1.002-1.02 2.44 0 1.44 1.047 2.825 1.193 3.02.145.195 2.06 3.14 4.99 4.403.697.302 1.242.482 1.668.618.7.223 1.34.19 1.84.116.56-.083 1.72-.702 1.96-1.38.24-.678.24-1.26.17-1.38-.07-.12-.26-.195-.55-.34z" />
          </svg>
          <span className="text-sm">WhatsApp</span>
        </a>

        {/* Facebook */}
        <a
          href={facebookUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-2.5 px-3 bg-[#1877f2] hover:bg-[#166fe5] text-white rounded-xl font-medium transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 shadow-sm hover:shadow"
        >
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
          </svg>
          <span className="text-sm">Facebook</span>
        </a>

        {/* Twitter / X */}
        <a
          href={twitterUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-2.5 px-3 bg-slate-900 hover:bg-black text-white rounded-xl font-medium transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 shadow-sm hover:shadow"
        >
          <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
          <span className="text-sm">Compartir</span>
        </a>

        {/* Instagram */}
        <button
          onClick={handleInstagramShare}
          className="flex items-center justify-center gap-2 py-2.5 px-3 bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] hover:brightness-110 text-white rounded-xl font-medium transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 shadow-sm hover:shadow cursor-pointer"
        >
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
          </svg>
          <span className="text-sm">Instagram</span>
        </button>

        {/* Copy Link */}
        <button
          onClick={handleCopyLink}
          className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl font-medium transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 shadow-sm hover:shadow cursor-pointer ${
            copied
              ? 'bg-teal-600 text-white'
              : 'bg-slate-200 hover:bg-slate-300 text-slate-700'
          }`}
        >
          {copied ? (
            <>
              <svg className="w-5 h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-sm">¡Copiado!</span>
            </>
          ) : (
            <>
              <svg className="w-5 h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
              </svg>
              <span className="text-sm">Copiar link</span>
            </>
          )}
        </button>
      </div>

      {/* Cartel informativo flotante para Instagram */}
      {instagramCopied && (
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 z-30 bg-slate-900 text-white text-xs py-2 px-4 rounded-xl shadow-lg border border-slate-800 text-center w-80 animate-bounce-short">
          <span className="font-bold text-pink-400 block">¡Enlace copiado!</span>
          Pégalo como <strong className="text-sky-300">Sticker de Enlace 🔗</strong> en tu Historia de Instagram.
        </div>
      )}
    </div>
  );
};

export default ShareButtons;
