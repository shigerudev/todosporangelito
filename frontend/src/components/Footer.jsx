import React from 'react';
import { useNavigate } from 'react-router-dom';
import angelIcon from '../assets/angel.png';

const Footer = () => {
  const navigate = useNavigate();

  const handleSecretClick = () => {
    // Lógica para detectar múltiples clics si se desea en el futuro
    navigate('/admin');
  };

  return (
    <footer className="w-full bg-slate-900 text-slate-400 rounded-t-3xl mt-16 p-8 md:p-12">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 border-b border-slate-800 pb-8">
        
        {/* Logo e Info de la causa */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <div className="flex items-center gap-3">
            <img
              src={angelIcon}
              alt="Logo Todos por Angelito"
              className="h-10 w-auto object-contain"
            />
            <span className="text-white font-bold text-lg">todosporangelito.help</span>
          </div>
          <p className="text-xs text-slate-500 mt-2 max-w-sm">
            Plataforma solidaria creada con el único fin de centralizar el apoyo económico para la craneoplastía correctiva del bebé Ángel Elías.
          </p>
        </div>

        {/* Enlaces rápidos */}
        <div className="flex gap-6 text-xs sm:text-sm font-semibold">
          <a href="#donar-seccion" className="hover:text-white transition-colors">Donar</a>
          <a href="#transparencia" className="hover:text-white transition-colors">Cuentas Bancarias</a>
          <a href="#transparencia" className="hover:text-white transition-colors">Documentos Médicos</a>
        </div>
      </div>

      <div className="max-w-6xl mx-auto pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500 text-center sm:text-left">
        <div>
          <p>© 2026 Todos por Ángel Elías. Todos los derechos reservados.</p>
          <p className="mt-1">Campaña de recaudación de fondos de carácter estrictamente humanitario y social.</p>
        </div>
        <div className="flex items-center gap-2 cursor-pointer" onClick={handleSecretClick}>
          <span>Desarrollado con ❤️ para Ángel Elías</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
