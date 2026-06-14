import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_URL } from '../config';

const PinLock = () => {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(false);

    try {
      const response = await fetch(`${API_URL}/api/admin/verify-pin`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin }),
      });

      if (response.ok) {
        sessionStorage.setItem('isAdminAuthenticated', 'true');
        sessionStorage.setItem('adminPin', pin);
        navigate('/admin/panel');
      } else {
        setError(true);
        setPin('');
      }
    } catch {
      setError(true);
      setPin('');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg p-8 text-center">
        <h1 className="text-2xl font-bold text-slate-800 mb-2">Acceso Restringido</h1>
        <p className="text-slate-500 text-sm mb-6">Por favor, ingresa el PIN para continuar.</p>

        <form onSubmit={handleSubmit}>
          <input
            type="password"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            maxLength="6"
            className={`w-full text-center text-2xl tracking-[0.5em] font-mono bg-slate-50 border ${error ? 'border-red-500' : 'border-slate-300'} rounded-lg p-3 focus:ring-sky-500 focus:border-sky-500`}
            placeholder="_ _ _ _ _ _"
            autoFocus
            disabled={loading}
          />
          {error && <p className="text-red-500 text-xs mt-2">PIN incorrecto. Inténtalo de nuevo.</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-6 py-3 px-4 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-lg transition-all duration-200 shadow-md active:scale-95 disabled:bg-slate-400"
          >
            {loading ? 'Verificando...' : 'Desbloquear'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PinLock;
