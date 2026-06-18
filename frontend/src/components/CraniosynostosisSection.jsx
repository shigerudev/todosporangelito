import React, { useEffect, useState } from 'react';
import imagenA from '../assets/ImagenIlustrativaA.jpeg';
import imagenB from '../assets/ImagenIlustrativaB.jpeg';
import vistaAerea from '../assets/VistaAereaAngelito.jpeg';
import vistaLateral from '../assets/VistaLateralAngelito.jpeg';

const slides = [
  { src: vistaAerea, alt: 'Vista aérea de Ángel Elías', orientation: 'portrait' },
  { src: vistaLateral, alt: 'Vista lateral de Ángel Elías', orientation: 'portrait' },
  { src: imagenA, alt: 'Ilustración de craneosinostosis', orientation: 'landscape' },
  { src: imagenB, alt: 'Ilustración médica de craneosinostosis', orientation: 'landscape' },
];

const tabs = [
  {
    id: 'que-es',
    label: '¿Qué es la craneosinostosis?',
    title: '¿Qué es la craneosinostosis?',
    body: [
      'La craneosinostosis es una condición en la que una o más suturas del cráneo del bebé se cierran antes de tiempo. Estas suturas son las uniones entre los huesos de la cabeza que normalmente permanecen abiertas mientras el cerebro crece.',
      'Cuando una sutura se cierra prematuramente, el cráneo no puede expandirse correctamente y puede cambiar su forma. En el caso de la sutura sagital, puede hacer que la cabecita crezca más larga y estrecha.',
      'La cirugía es necesaria porque permite darle al cerebro el espacio adecuado para seguir desarrollándose, ayuda a prevenir problemas relacionados con el aumento de presión dentro del cráneo y también puede mejorar la forma de la cabeza.',
    ],
  },
  {
    id: 'aprende',
    label: 'Aprende Más',
    title: 'Por qué la cirugía es urgente',
    body: [
      'La atención temprana es clave porque el cerebro de un bebé crece muy rápido durante los primeros meses de vida.',
      'El objetivo de la cirugía es corregir el cierre prematuro y permitir un desarrollo más seguro para Ángel Elías.',
      'Tu ayuda contribuye a cubrir gastos hospitalarios, insumos quirúrgicos y cuidados posteriores.',
    ],
    sources: [
      {
        title: 'Mayo Clinic (Clínica Mayo)',
        description: 'Consulta el desglose médico completo sobre síntomas, causas y cirugía en Mayo Clinic.',
        url: 'https://www.mayoclinic.org/es/diseases-conditions/craniosynostosis/symptoms-causes/syc-20354513',
      },
      {
        title: "Nicklaus Children's Hospital",
        description: "Lee la guía de orientación para padres sobre el tratamiento de la craneosinostosis del Nicklaus Children's Hospital.",
        url: 'https://www.nicklauschildrens.org/condiciones/craneosinostosis',
      },
    ],
  },
];

const CraniosynostosisSection = () => {
  const [activeTab, setActiveTab] = useState(tabs[0].id);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((index) => (index + 1) % slides.length);
    }, 9000);

    return () => clearInterval(timer);
  }, []);

  const activeContent = tabs.find((tab) => tab.id === activeTab) ?? tabs[0];
  const currentSlide = slides[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((index) => (index - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setCurrentIndex((index) => (index + 1) % slides.length);
  };

  return (
    <section className="mt-10 bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-100">
      <div className="text-center max-w-3xl mx-auto mb-8">
        <span className="text-xs font-bold text-sky-600 bg-sky-50 px-3 py-1 rounded-full uppercase tracking-wider">
          Información Médica
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight mt-3">
          Entendiendo la Craneosinostosis
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div>
          <div className="flex flex-wrap gap-2 mb-5">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-sky-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <h3 className="text-xl font-extrabold text-slate-800 mb-4">
            {activeContent.title}
          </h3>
          <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
            {activeContent.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {activeContent.sources && (
            <div className="mt-6">
              <p className="text-xs font-semibold text-slate-500 mb-3">
                Fuentes oficiales y médicas para profundizar en la condición de Ángel Elías:
              </p>
              <div className="space-y-3">
                {activeContent.sources.map((source) => (
                  <a
                    key={source.title}
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-4 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-100 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h4 className="text-sm font-bold text-slate-800">
                          {source.title}
                        </h4>
                        <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                          {source.description}
                        </p>
                      </div>
                      <span className="text-slate-400" aria-hidden="true">↗</span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="relative rounded-3xl bg-slate-50 border border-slate-100 overflow-hidden shadow-sm">
          <div className={currentSlide.orientation === 'portrait' ? 'h-[min(72vh,520px)] flex items-center justify-center' : 'aspect-[4/3]'}>
            <img
              src={currentSlide.src}
              alt={currentSlide.alt}
              className={currentSlide.orientation === 'portrait' ? 'h-full w-auto object-contain' : 'h-full w-full object-cover'}
            />
          </div>

          <button
            type="button"
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/85 hover:bg-white text-slate-800 rounded-full flex items-center justify-center shadow-md transition-all z-10 cursor-pointer"
            aria-label="Imagen anterior"
          >
            <span aria-hidden="true">‹</span>
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/85 hover:bg-white text-slate-800 rounded-full flex items-center justify-center shadow-md transition-all z-10 cursor-pointer"
            aria-label="Siguiente imagen"
          >
            <span aria-hidden="true">›</span>
          </button>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setCurrentIndex(index)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  index === currentIndex ? 'w-6 bg-sky-500' : 'w-2 bg-white/70 hover:bg-white'
                }`}
                aria-label={`Ir a imagen ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CraniosynostosisSection;
