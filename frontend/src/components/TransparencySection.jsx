import React, { useState, useEffect } from 'react';

const API_URL = 'http://localhost:3001';

const TransparencySection = () => {
  const [copiedAccount, setCopiedAccount] = useState(null);
  const [activeModal, setActiveModal] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [loadingDocs, setLoadingDocs] = useState(true);

  const bankAccounts = [
    {
      bank: "Banrural",
      type: "Monetaria",
      number: "3157013018",
      owner: "Jackeline Jazmin Franco Juárez",
    },
    {
      bank: "Banco Industrial",
      type: "Monetaria",
      number: "7171044659",
      owner: "Angie Patricia Garcia Vázquez",
    }
  ];

  useEffect(() => {
    fetch(`${API_URL}/api/documents`)
      .then(res => res.json())
      .then(data => {
        setDocuments(data);
        setLoadingDocs(false);
      })
      .catch(() => {
        setLoadingDocs(false);
      });
  }, []);

  const handleCopy = (number) => {
    navigator.clipboard.writeText(number)
      .then(() => {
        setCopiedAccount(number);
        setTimeout(() => setCopiedAccount(null), 2000);
      });
  };

  return (
    <section id="transparencia" className="w-full py-8 border-t border-slate-100 mt-6">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <span className="text-xs font-bold text-sky-600 bg-sky-50 px-3 py-1 rounded-full uppercase tracking-wider">
          Transparencia Total
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight mt-3">
          ¿Cómo se utilizarán tus donaciones?
        </h2>
        <p className="text-slate-500 text-sm sm:text-base mt-2 leading-relaxed">
          Garantizamos la claridad absoluta del destino de los fondos. Puedes donar directamente a las cuentas bancarias de la familia o visualizar los soportes legales de la campaña.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Cuentas Bancarias */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <svg className="w-5 h-5 text-sky-600 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
              Transferencia Bancaria Directa
            </h3>
            <p className="text-xs text-slate-500 mb-6 leading-relaxed">
              Si prefieres hacer una transferencia local tradicional desde la app de tu banco, utiliza los siguientes datos directamente de la familia:
            </p>

            <div className="space-y-4">
              {bankAccounts.map((acc, index) => (
                <div key={index} className="p-4 bg-slate-50 rounded-xl border border-slate-100 relative group transition-all hover:bg-slate-50/80">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-sm text-sky-700 bg-sky-50 px-2 py-0.5 rounded">
                          {acc.bank}
                        </span>
                        <span className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">
                          Cuenta {acc.type}
                        </span>
                      </div>
                      <div className="mt-2 flex items-center gap-2">
                        <span className="text-lg font-mono font-bold text-slate-800 select-all">
                          {acc.number}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1.5 font-medium">
                        Titular: <span className="text-slate-700 font-semibold">{acc.owner}</span>
                      </p>
                    </div>

                    <button
                      onClick={() => handleCopy(acc.number)}
                      className={`py-1.5 px-3 rounded-lg text-xs font-semibold cursor-pointer transition-all flex items-center gap-1.5 ${
                        copiedAccount === acc.number
                          ? 'bg-teal-600 text-white shadow-xs'
                          : 'bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 shadow-xs'
                      }`}
                    >
                      {copiedAccount === acc.number ? (
                        <>
                          <svg className="w-3.5 h-3.5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                          <span>Copiado</span>
                        </>
                      ) : (
                        <>
                          <svg className="w-3.5 h-3.5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                          </svg>
                          <span>Copiar</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 p-3 bg-amber-50 rounded-xl border border-amber-100 text-[11px] text-amber-800 flex gap-2">
            <svg className="w-4.5 h-4.5 text-amber-600 flex-shrink-0 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <p>
              <strong>Nota:</strong> Al transferir directamente por banco, los fondos demoran en verse reflejados en la barra de progreso general en línea, ya que la familia los reporta de forma manual.
            </p>
          </div>
        </div>

        {/* Documentación de Soporte */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <svg className="w-5 h-5 text-sky-600 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Soporte y Documentos Oficiales
            </h3>
            <p className="text-xs text-slate-500 mb-6 leading-relaxed">
              Consulta los documentos y diagnósticos médicos que avalan la legitimidad y urgencia de esta campaña.
            </p>

            <div className="grid grid-cols-1 gap-3">
              {loadingDocs && (
                <div className="text-center py-8 text-slate-400 text-sm">
                  Cargando documentos...
                </div>
              )}

              {!loadingDocs && documents.length === 0 && (
                <div className="text-center py-10 px-4 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                  <svg className="w-10 h-10 text-slate-300 mx-auto mb-3 fill-none stroke-current stroke-1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <p className="text-sm font-semibold text-slate-500">Documentos próximamente</p>
                  <p className="text-xs text-slate-400 mt-1">La familia está preparando los documentos de soporte oficiales.</p>
                </div>
              )}

              {!loadingDocs && documents.map((doc) => (
                <button
                  key={doc.id}
                  onClick={() => setActiveModal(doc)}
                  className="p-4 bg-slate-50 hover:bg-slate-100/80 rounded-xl border border-slate-100 text-left transition-all duration-200 hover:-translate-y-0.5 cursor-pointer flex justify-between items-center gap-4 group"
                >
                  <div className="flex-1">
                    <span className="text-[10px] font-bold text-sky-600 bg-sky-50 px-2 py-0.5 rounded tracking-wide">
                      {doc.docType}
                    </span>
                    <h4 className="text-sm font-bold text-slate-800 mt-1 group-hover:text-sky-600 transition-colors">
                      {doc.title}
                    </h4>
                    {doc.description && (
                      <p className="text-xs text-slate-500 mt-1 line-clamp-1">
                        {doc.description}
                      </p>
                    )}
                  </div>
                  <div className="p-2 bg-white rounded-lg border border-slate-200 text-slate-400 group-hover:text-sky-600 group-hover:border-sky-100 shadow-2xs">
                    <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <p className="text-[10px] text-slate-400 text-center mt-6">
            Todos los datos médicos personales de la familia están protegidos por confidencialidad. Los documentos oficiales son aprobados directamente por los padres de Ángel Elías.
          </p>
        </div>
      </div>

      {/* Modal de Documento */}
      {activeModal && (
        <div
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-xl w-full shadow-2xl overflow-hidden border border-slate-100 flex flex-col max-h-[85vh]"
            onClick={e => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-6 bg-slate-50 border-b border-slate-100 flex justify-between items-start">
              <div>
                <span className="text-[10px] font-bold text-sky-600 bg-sky-50 px-2 py-0.5 rounded tracking-wide uppercase">
                  {activeModal.docType}
                </span>
                <h3 className="text-lg font-bold text-slate-800 mt-2">
                  {activeModal.title}
                </h3>
                {activeModal.description && (
                  <p className="text-xs text-slate-500 mt-1">{activeModal.description}</p>
                )}
              </div>
              <button
                onClick={() => setActiveModal(null)}
                className="p-1 rounded-lg hover:bg-slate-200 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
              >
                <svg className="w-6 h-6 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto flex-1">
              {activeModal.url ? (
                <div className="flex flex-col items-center gap-4">
                  <p className="text-sm text-slate-600 text-center">
                    Haz clic en el botón para ver el documento oficial:
                  </p>
                  <a
                    href={activeModal.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 py-3 px-6 bg-sky-600 hover:bg-sky-700 text-white font-semibold rounded-xl transition-colors shadow-sm"
                  >
                    <svg className="w-5 h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    Abrir Documento
                  </a>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-8 gap-3 text-center bg-amber-50 rounded-2xl border border-amber-100">
                  <svg className="w-10 h-10 text-amber-400 fill-none stroke-current stroke-1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <p className="text-sm font-bold text-amber-800">Documento pendiente de subir</p>
                  <p className="text-xs text-amber-700 max-w-xs leading-relaxed">
                    La familia está preparando este documento. Estará disponible próximamente.
                  </p>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setActiveModal(null)}
                className="py-2.5 px-5 bg-slate-800 hover:bg-slate-900 text-white rounded-xl font-semibold text-xs cursor-pointer shadow-sm transition-colors"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default TransparencySection;
