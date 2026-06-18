import React, { useState, useEffect } from 'react';
import angelitoA from '../assets/Angelito A.jpg';
import angelitoB from '../assets/Angelito B.jpg';
import angelitoC from '../assets/Angelito C.jpg';
import logo from '../assets/todosPorAngelito.png'; // Logo circular para el slide
import angelColorIcon from '../assets/angel_color.png';

const Hero = () => {
  const images = [logo, angelitoA, angelitoB, angelitoC];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) {
      return; // No hacer nada si está pausado
    }

    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 10000); // Rotar cada 10 segundos

    return () => clearInterval(timer);
  }, [isPaused, images.length]);

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };
  
  const handlePause = () => setIsPaused(true);
  const handleResume = () => setIsPaused(false);
  const togglePause = () => setIsPaused(!isPaused);

  return (
    <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12 py-6 sm:py-10">
      {/* Carrusel de Imágenes */}
      <div className="w-full lg:w-1/2 flex-shrink-0">
        <div 
          className="relative aspect-[4/5] sm:aspect-square w-full bg-slate-100 rounded-3xl overflow-hidden shadow-md group border border-slate-100"
          onMouseEnter={handlePause}
          onMouseLeave={handleResume}
          onTouchStart={handlePause}
          onTouchEnd={handleResume}
        >
          
          {/* Imágenes */}
          {images.map((img, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              <img
                src={img}
                alt={`Ángel Elías - Imagen ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}

          {/* Degradado sobre la imagen */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent z-20 pointer-events-none" />

          {/* Botón de Pausa/Play (Visible en Desktop) */}
          <button
            onClick={togglePause}
            className="absolute top-4 right-4 w-10 h-10 bg-white/80 hover:bg-white text-slate-800 rounded-full items-center justify-center shadow-md transition-all duration-200 opacity-0 group-hover:opacity-100 z-30 cursor-pointer hover:scale-105 active:scale-95 hidden lg:flex"
            aria-label={isPaused ? "Reanudar carrusel" : "Pausar carrusel"}
          >
            {isPaused ? (
              <svg className="w-5 h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 3l14 9-14 9V3z" />
              </svg>
            ) : (
              <svg className="w-5 h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 4h4v16H6zM14 4h4v16h-4z" />
              </svg>
            )}
          </button>

          {/* Flechas de Navegación */}
          <button
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white text-slate-800 rounded-full flex items-center justify-center shadow-md transition-all duration-200 opacity-0 group-hover:opacity-100 z-30 cursor-pointer hover:scale-105 active:scale-95"
            aria-label="Imagen anterior"
          >
            <svg className="w-5 h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white text-slate-800 rounded-full flex items-center justify-center shadow-md transition-all duration-200 opacity-0 group-hover:opacity-100 z-30 cursor-pointer hover:scale-105 active:scale-95"
            aria-label="Siguiente imagen"
          >
            <svg className="w-5 h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Indicadores (Dots) */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-30">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  index === currentIndex ? 'w-6 bg-sky-500' : 'w-2 bg-white/60 hover:bg-white'
                }`}
                aria-label={`Ir a imagen ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Historia de Ángel Elías */}
      <div className="w-full lg:w-1/2 text-left flex flex-col justify-center">
        <div className="flex items-center gap-3 mb-4">
          <img
            src={angelColorIcon}
            alt="Logo Todos por Angelito"
            className="h-12 w-auto object-contain"
          />
          <div className="h-6 w-px bg-slate-200" />
          <span className="text-xs font-bold text-sky-600 bg-sky-50 px-2.5 py-1 rounded-full uppercase tracking-wider">
            Campaña Activa
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-800 tracking-tight leading-tight mb-4">
          Unidos por la salud de <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-teal-600">Ángel Elías</span>
        </h1>

        <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
          <p className="font-semibold text-slate-800 text-base sm:text-lg">
            Ángel Elías es un hermoso bebé de 3 meses en Guatemala diagnosticado con Craneosinostosis Sagital (Escafocefalia).
          </p>
          <p>
            Esta condición provoca que los huesos de su cráneo se unan prematuramente antes de que su cerebro crezca por completo. Para evitar daños en el desarrollo cognitivo y presión intracraneal, Ángel requiere de una <strong>cirugía reconstructiva urgente (Craneoplastía)</strong> antes de cumplir los 6 meses de edad.
          </p>
          <p>
            Al ser una intervención médica compleja, los costos hospitalarios, insumos quirúrgicos y postoperatorios exceden los recursos de su familia. El objetivo principal de este espacio es democratizar el apoyo facilitando las donaciones y eliminando las barreras burocráticas.
          </p>
          <p className="border-l-4 border-sky-400 pl-4 italic bg-slate-50 py-3 pr-2 rounded-r-xl">
            "Tu apoyo hoy, es su mañana. ¡Gracias por ser un ángel en su vida!"
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="#colaborar-tarjeta"
            className="py-3 px-6 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl shadow-md shadow-sky-100 hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2"
          >
            <span>Donar Ahora</span>
            <svg className="w-4 h-4 fill-none stroke-current stroke-2 animate-bounce-horizontal" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </a>
          <a
            href="#transparencia"
            className="py-3 px-6 bg-white hover:bg-slate-50 text-slate-700 font-semibold rounded-xl border border-slate-200 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
          >
            Ver Transparencia
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;
