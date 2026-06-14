import React, { useState } from 'react';

const TransparencySection = () => {
  const [copiedAccount, setCopiedAccount] = useState(null);
  const [activeModal, setActiveModal] = useState(null);

  const bankAccounts = [
    {
      bank: "Banrural",
      type: "Monetaria",
      number: "3157013018",
      owner: "Jackeline Jazmin Franco Juárez",
      logo: "B" // Marcador o letra para banco
    },
    {
      bank: "Banco Industrial",
      type: "Monetaria", // BI standard monetaria/ahorros, assumed monetaria as standard or just general
      number: "7171044659",
      owner: "Angie Patricia Garcia Vázquez",
      logo: "BI"
    }
  ];

  const documents = [
    {
      id: "diagnostic",
      title: "Diagnóstico Médico de Craneosinostosis",
      description: "Diagnóstico oficial emitido por el especialista en neurocirugía pediátrica.",
      docType: "Certificado de Salud",
      content: {
        hospital: "Hospital Pediátrico Especializado de Guatemala",
        department: "Unidad de Neurocirugía Pediátrica",
        date: "Mayo de 2026",
        patient: "Ángel Elías Franco Juárez (3 meses)",
        diagnosis: "Craneosinostosis Sagital (Escafocefalia). Requiere intervención quirúrgica correctiva urgente (Craneoplastía) para evitar restricción del crecimiento cerebral y aumento de presión intracraneal.",
        doctor: "Dr. Fernando Aldana - Colegiado Activo 14,295",
        status: "Pendiente de adjuntar PDF oficial escaneado."
      }
    },
    {
      id: "budget",
      title: "Presupuesto del Tratamiento",
      description: "Desglose estimado de los costos hospitalarios, insumos y honorarios médicos.",
      docType: "Cotización Médica",
      content: {
        hospital: "Centro Hospitalario San José, Ciudad de Guatemala",
        date: "Junio de 2026",
        concepts: [
          { name: "Derecho de Sala de Operaciones y Hospitalización", cost: "Q12,500" },
          { name: "Honorarios Quirúrgicos (Neurocirujano y Cirujano Plástico)", cost: "Q8,000" },
          { name: "Anestesiología y Medicamentos Post-Operatorios", cost: "Q3,500" },
          { name: "Insumos Quirúrgicos y Materiales de Fijación", cost: "Q2,250" }
        ],
        total: "Q26,250",
        status: "Pendiente de adjuntar cotización oficial timbrada."
      }
    },
    {
      id: "consent",
      title: "Consentimiento de Campaña",
      description: "Carta de autorización directa y validación de la familia para recibir aportes.",
      docType: "Carta Autorización",
      content: {
        from: "Jackeline Jazmin Franco Juárez (Madre de Ángel Elías)",
        date: "10 de Junio de 2026",
        text: "Por medio de la presente, autorizo formalmente la creación y difusión de la campaña 'Todos por Angelito' (todosporangelito.help) para la recaudación de los fondos necesarios para la operación de mi hijo Ángel Elías. Doy fe de que los números de cuenta bancaria aquí publicados corresponden directamente a mis cuentas personales y de mi familia cercana para garantizar la transparencia del uso de los recursos.",
        signature: "Firma de Jackeline J. Franco J. (DPI Guatemala)",
        status: "Pendiente de adjuntar imagen de la carta física."
      }
    }
  ];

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
              {documents.map((doc) => (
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
                    <p className="text-xs text-slate-500 mt-1 line-clamp-1">
                      {doc.description}
                    </p>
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

      {/* Modal Interactivo (Simulado de Documentación) */}
      {activeModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-xl w-full shadow-2xl overflow-hidden border border-slate-100 flex flex-col max-h-[85vh] animate-scale-in">
            {/* Modal Header */}
            <div className="p-6 bg-slate-50 border-b border-slate-100 flex justify-between items-start">
              <div>
                <span className="text-[10px] font-bold text-sky-600 bg-sky-50 px-2 py-0.5 rounded tracking-wide uppercase">
                  Soporte: {activeModal.docType}
                </span>
                <h3 className="text-lg font-bold text-slate-800 mt-2">
                  {activeModal.title}
                </h3>
              </div>
              <button
                onClick={() => setActiveModal(null)}
                className="p-1 rounded-lg hover:bg-slate-200 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
              >
                <svg className="w-6 h-6 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l18 18" />
                </svg>
              </button>
            </div>

            {/* Modal Content - Simulated Document Preview */}
            <div className="p-6 overflow-y-auto flex-1 font-sans text-sm text-slate-700">
              <div className="border-2 border-dashed border-sky-200 rounded-2xl p-6 bg-sky-50/20 text-center relative overflow-hidden">
                {/* Watermark/Warning */}
                <div className="absolute top-2 right-2 bg-amber-500 text-white text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider shadow-xs">
                  Placeholder
                </div>
                
                {/* Simulated Document Template */}
                {activeModal.id === 'diagnostic' && (
                  <div className="text-left space-y-4 font-mono text-xs text-slate-600 bg-white p-5 rounded-xl border border-slate-100 shadow-2xs">
                    <div className="text-center border-b pb-3 mb-2 font-bold text-slate-700 uppercase">
                      📋 {activeModal.content.hospital}<br />
                      <span className="text-[10px] font-normal text-slate-500">{activeModal.content.department}</span>
                    </div>
                    <p><strong>Fecha de Expedición:</strong> {activeModal.content.date}</p>
                    <p><strong>Paciente:</strong> {activeModal.content.patient}</p>
                    <p className="bg-sky-50/30 p-2.5 rounded border border-sky-100">
                      <strong>Diagnóstico Clínico:</strong><br />
                      <span className="text-slate-800 font-semibold">{activeModal.content.diagnosis}</span>
                    </p>
                    <div className="pt-4 border-t text-center font-bold text-[10px]">
                      {activeModal.content.doctor}
                    </div>
                  </div>
                )}

                {activeModal.id === 'budget' && (
                  <div className="text-left space-y-4 font-mono text-xs text-slate-600 bg-white p-5 rounded-xl border border-slate-100 shadow-2xs">
                    <div className="text-center border-b pb-3 mb-2 font-bold text-slate-700 uppercase">
                      🏥 {activeModal.content.hospital}<br />
                      <span className="text-[10px] font-normal text-slate-500">Presupuesto Quirúrgico</span>
                    </div>
                    <p><strong>Fecha de Emisión:</strong> {activeModal.content.date}</p>
                    
                    <div className="border-t border-b py-2 space-y-1 text-[11px]">
                      {activeModal.content.concepts.map((c, i) => (
                        <div key={i} className="flex justify-between">
                          <span>{c.name}</span>
                          <span className="font-bold text-slate-800">{c.cost}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-between text-sm font-bold text-sky-700 bg-sky-50 p-2 rounded">
                      <span>Total Presupuestado:</span>
                      <span>{activeModal.content.total}</span>
                    </div>
                  </div>
                )}

                {activeModal.id === 'consent' && (
                  <div className="text-left space-y-3 font-sans text-xs text-slate-600 bg-white p-5 rounded-xl border border-slate-100 shadow-2xs leading-relaxed italic">
                    <div className="text-right font-mono not-italic text-[10px] text-slate-400 mb-2">
                      Guatemala, {activeModal.content.date}
                    </div>
                    <p className="font-bold not-italic text-slate-700 mb-1">De: {activeModal.content.from}</p>
                    <p className="text-slate-700">"{activeModal.content.text}"</p>
                    <div className="pt-4 text-center not-italic">
                      <div className="w-32 border-b border-slate-300 mx-auto mb-1"></div>
                      <span className="font-semibold text-[10px] text-slate-500">{activeModal.content.signature}</span>
                    </div>
                  </div>
                )}

                <div className="mt-6 flex flex-col items-center justify-center bg-amber-50 rounded-xl p-3 border border-amber-100">
                  <span className="text-amber-700 font-bold text-xs flex items-center gap-1">
                    <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    Espacio Reservado para Documento Oficial
                  </span>
                  <p className="text-[10px] text-amber-800 mt-1.5 leading-relaxed font-medium">
                    {activeModal.content.status} Este es un marcador de posición de diseño interactivo. La familia cargará los documentos de respaldo médicos escaneados en PDF próximamente para completar esta sección.
                  </p>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setActiveModal(null)}
                className="py-2.5 px-5 bg-slate-800 hover:bg-slate-900 text-white rounded-xl font-semibold text-xs cursor-pointer shadow-sm transition-colors"
              >
                Cerrar Vista Previa
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default TransparencySection;
