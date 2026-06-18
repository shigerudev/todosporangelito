import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import { API_URL } from '../config';
import { getAdminHeaders } from '../utils/adminApi';

const AdminPanel = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('donations');

  // --- Donaciones ---
  const [donations, setDonations] = useState([]);
  const [donorName, setDonorName] = useState('');
  const [amount, setAmount] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [editingDonationId, setEditingDonationId] = useState(null);
  const [donationStatus, setDonationStatus] = useState({ loading: false, error: null, success: false });
  const [campaignGoal, setCampaignGoal] = useState('');
  const [goalStatus, setGoalStatus] = useState({ loading: false, error: null, success: false });

  // --- Documentos ---
  const [documents, setDocuments] = useState([]);
  const [docTitle, setDocTitle] = useState('');
  const [docDescription, setDocDescription] = useState('');
  const [docType, setDocType] = useState('');
  const [docUrl, setDocUrl] = useState('');
  const [editingDocId, setEditingDocId] = useState(null);
  const [docStatus, setDocStatus] = useState({ loading: false, error: null, success: false });

  useEffect(() => {
    fetch(`${API_URL}/api/donations`)
      .then(res => res.json())
      .then(data => setDonations(data))
      .catch(err => console.error(err));

    fetch(`${API_URL}/api/documents`)
      .then(res => res.json())
      .then(data => setDocuments(data))
      .catch(err => console.error(err));

    fetch(`${API_URL}/api/donations/campaign-status`)
      .then(res => res.json())
      .then(data => setCampaignGoal(data.goal || ''))
      .catch(err => console.error(err));
  }, []);

  // ===================== DONACIONES =====================

  const handleDonationSubmit = async (e) => {
    e.preventDefault();
    if ((!isAnonymous && !donorName) || !amount) return;
    setDonationStatus({ loading: true, error: null, success: false });

    const donationData = {
      name: isAnonymous ? 'Anónimo' : donorName,
      amount: parseFloat(amount),
    };

    const url = editingDonationId
      ? `${API_URL}/api/donations/${editingDonationId}`
      : `${API_URL}/api/donations`;
    const method = editingDonationId ? 'PUT' : 'POST';

    try {
      const response = await fetch(url, {
        method,
        headers: getAdminHeaders(),
        body: JSON.stringify(donationData),
      });
      if (!response.ok) throw new Error(`Error al ${editingDonationId ? 'actualizar' : 'registrar'} la donación.`);
      const result = await response.json();

      setDonations(prev =>
        editingDonationId
          ? prev.map(d => d.id === editingDonationId ? result : d)
          : [...prev, result]
      );
      resetDonationForm();
      setDonationStatus({ loading: false, error: null, success: true });
      setTimeout(() => setDonationStatus(prev => ({ ...prev, success: false })), 3000);
    } catch (error) {
      setDonationStatus({ loading: false, error: error.message, success: false });
    }
  };

  const handleDeleteDonation = async (id) => {
    if (!window.confirm('¿Eliminar esta donación?')) return;
    try {
      const res = await fetch(`${API_URL}/api/donations/${id}`, {
        method: 'DELETE',
        headers: getAdminHeaders(),
      });
      if (!res.ok) throw new Error('Error al eliminar.');
      setDonations(prev => prev.filter(d => d.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const handleEditDonation = (donation) => {
    setEditingDonationId(donation.id);
    setDonorName(donation.name === 'Anónimo' ? '' : donation.name);
    setAmount(donation.amount);
    setIsAnonymous(donation.name === 'Anónimo');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetDonationForm = () => {
    setEditingDonationId(null);
    setDonorName('');
    setAmount('');
    setIsAnonymous(false);
  };

  const handleGoalSubmit = async (e) => {
    e.preventDefault();
    const goal = parseFloat(campaignGoal);

    if (Number.isNaN(goal) || goal <= 0) {
      setGoalStatus({ loading: false, error: 'Ingresa una meta válida mayor a cero.', success: false });
      return;
    }

    setGoalStatus({ loading: true, error: null, success: false });

    try {
      const response = await fetch(`${API_URL}/api/donations/campaign-goal`, {
        method: 'PUT',
        headers: getAdminHeaders(),
        body: JSON.stringify({ goal }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || 'Error al actualizar la meta.');
      }

      const result = await response.json();
      setCampaignGoal(result.goal);
      setGoalStatus({ loading: false, error: null, success: true });
      setTimeout(() => setGoalStatus(prev => ({ ...prev, success: false })), 3000);
    } catch (error) {
      setGoalStatus({ loading: false, error: error.message, success: false });
    }
  };

  // ===================== DOCUMENTOS =====================

  const handleDocSubmit = async (e) => {
    e.preventDefault();
    if (!docTitle || !docType) return;
    setDocStatus({ loading: true, error: null, success: false });

    const docData = {
      title: docTitle,
      description: docDescription,
      docType,
      url: docUrl || null,
    };

    const url = editingDocId
      ? `${API_URL}/api/documents/${editingDocId}`
      : `${API_URL}/api/documents`;
    const method = editingDocId ? 'PUT' : 'POST';

    try {
      const response = await fetch(url, {
        method,
        headers: getAdminHeaders(),
        body: JSON.stringify(docData),
      });
      if (!response.ok) throw new Error(`Error al ${editingDocId ? 'actualizar' : 'agregar'} el documento.`);
      const result = await response.json();

      setDocuments(prev =>
        editingDocId
          ? prev.map(d => d.id === editingDocId ? result : d)
          : [...prev, result]
      );
      resetDocForm();
      setDocStatus({ loading: false, error: null, success: true });
      setTimeout(() => setDocStatus(prev => ({ ...prev, success: false })), 3000);
    } catch (error) {
      setDocStatus({ loading: false, error: error.message, success: false });
    }
  };

  const handleDeleteDoc = async (id) => {
    if (!window.confirm('¿Eliminar este documento?')) return;
    try {
      const res = await fetch(`${API_URL}/api/documents/${id}`, {
        method: 'DELETE',
        headers: getAdminHeaders(),
      });
      if (!res.ok) throw new Error('Error al eliminar.');
      setDocuments(prev => prev.filter(d => d.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const handleEditDoc = (doc) => {
    setEditingDocId(doc.id);
    setDocTitle(doc.title);
    setDocDescription(doc.description || '');
    setDocType(doc.docType);
    setDocUrl(doc.url || '');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetDocForm = () => {
    setEditingDocId(null);
    setDocTitle('');
    setDocDescription('');
    setDocType('');
    setDocUrl('');
  };

  // ===================== RENDER =====================

  return (
    <div className="min-h-screen bg-slate-100 p-4">
      <div className="w-full max-w-2xl mx-auto">

        {/* Header */}
        <div className="flex justify-between items-center mb-6 bg-white rounded-2xl shadow-sm p-5 border border-slate-100">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-800 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Inicio
          </button>
          <div className="text-center">
            <h1 className="text-xl font-bold text-slate-800">Panel de Administrador</h1>
            <p className="text-slate-400 text-xs">Todos por Angelito</p>
          </div>
          <div className="w-16" />
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setActiveTab('donations')}
            className={`flex-1 py-2.5 rounded-xl font-semibold text-sm transition-all ${
              activeTab === 'donations'
                ? 'bg-sky-600 text-white shadow-sm'
                : 'bg-white text-slate-500 hover:bg-slate-50 border border-slate-200'
            }`}
          >
            Donaciones
          </button>
          <button
            onClick={() => setActiveTab('documents')}
            className={`flex-1 py-2.5 rounded-xl font-semibold text-sm transition-all ${
              activeTab === 'documents'
                ? 'bg-sky-600 text-white shadow-sm'
                : 'bg-white text-slate-500 hover:bg-slate-50 border border-slate-200'
            }`}
          >
            Documentos de Soporte
          </button>
        </div>

        {/* ===== TAB: DONACIONES ===== */}
        {activeTab === 'donations' && (
          <div className="bg-white rounded-2xl shadow-sm p-6 border border-slate-100">
            <div className="mb-8 pb-6 border-b border-slate-100">
              <h2 className="text-base font-bold text-slate-800 mb-1">
                Meta de Donaciones
              </h2>
              <p className="text-xs text-slate-400 mb-4">
                Actualiza la meta que aparece en la barra de progreso pública.
              </p>

              <form onSubmit={handleGoalSubmit} className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Meta (GTQ)</label>
                  <input
                    type="number"
                    value={campaignGoal}
                    onChange={(e) => setCampaignGoal(e.target.value)}
                    placeholder="Ej. 26250"
                    required
                    min="1"
                    step="1"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-sky-500 focus:border-sky-500"
                  />
                </div>

                {goalStatus.error && <p className="text-sm text-red-500 font-semibold">{goalStatus.error}</p>}
                {goalStatus.success && <p className="text-sm text-green-600 font-semibold">¡Meta actualizada correctamente!</p>}

                <button
                  type="submit"
                  disabled={goalStatus.loading}
                  className="w-full py-3 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl transition-all shadow-sm disabled:bg-slate-400"
                >
                  {goalStatus.loading ? 'Guardando...' : 'Guardar Meta'}
                </button>
              </form>
            </div>

            <h2 className="text-base font-bold text-slate-800 mb-5">
              {editingDonationId ? 'Editar Donación' : 'Registrar Donación Manual'}
            </h2>

            <form onSubmit={handleDonationSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Nombre del Donante</label>
                <input
                  type="text"
                  value={donorName}
                  onChange={(e) => setDonorName(e.target.value)}
                  placeholder="Ej. Juan Pérez"
                  disabled={isAnonymous}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-sky-500 focus:border-sky-500 disabled:bg-slate-100 disabled:text-slate-400"
                />
              </div>

              <label className="flex items-center gap-2 cursor-pointer text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={isAnonymous}
                  onChange={(e) => setIsAnonymous(e.target.checked)}
                  className="h-4 w-4 rounded border-gray-300 text-sky-600 focus:ring-sky-500"
                />
                Marcar como donante anónimo
              </label>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Monto (GTQ)</label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Ej. 100"
                  required
                  min="1"
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-sky-500 focus:border-sky-500"
                />
              </div>

              {donationStatus.error && <p className="text-sm text-red-500 font-semibold">{donationStatus.error}</p>}
              {donationStatus.success && <p className="text-sm text-green-600 font-semibold">¡Operación exitosa!</p>}

              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={donationStatus.loading}
                  className="flex-1 py-3 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl transition-all shadow-sm disabled:bg-slate-400"
                >
                  {editingDonationId ? 'Actualizar' : 'Registrar Donación'}
                </button>
                {editingDonationId && (
                  <button
                    type="button"
                    onClick={resetDonationForm}
                    className="flex-1 py-3 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold rounded-xl transition-colors"
                  >
                    Cancelar
                  </button>
                )}
              </div>
            </form>

            <div className="mt-8">
              <h3 className="text-sm font-bold text-slate-700 mb-3">Donaciones Registradas ({donations.length})</h3>
              {donations.length > 0 ? (
                <div className="divide-y divide-slate-100 border border-slate-100 rounded-xl overflow-hidden">
                  {donations.map(donation => (
                    <div key={donation.id} className="flex justify-between items-center p-3">
                      <div>
                        <p className="font-bold text-slate-800 text-sm">{donation.name}</p>
                        <p className="text-xs text-slate-400">{new Date(donation.time).toLocaleString('es-GT')}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-sky-600 text-sm">Q{donation.amount.toFixed(2)}</span>
                        <button
                          onClick={() => handleEditDonation(donation)}
                          className="p-1.5 text-slate-400 hover:text-sky-500 rounded-lg hover:bg-sky-50 transition-colors"
                          title="Editar"
                        >
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" />
                            <path fillRule="evenodd" d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" clipRule="evenodd" />
                          </svg>
                        </button>
                        <button
                          onClick={() => handleDeleteDonation(donation.id)}
                          className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                          title="Eliminar"
                        >
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-sm text-slate-400 py-6 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                  Aún no se han registrado donaciones manuales.
                </p>
              )}
            </div>
          </div>
        )}

        {/* ===== TAB: DOCUMENTOS ===== */}
        {activeTab === 'documents' && (
          <div className="bg-white rounded-2xl shadow-sm p-6 border border-slate-100">
            <h2 className="text-base font-bold text-slate-800 mb-1">
              {editingDocId ? 'Editar Documento' : 'Agregar Documento de Soporte'}
            </h2>
            <p className="text-xs text-slate-400 mb-5">
              Agrega los documentos médicos y legales que avalan la campaña. Puedes subir el archivo a Google Drive y pegar el enlace aquí.
            </p>

            <form onSubmit={handleDocSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Título del Documento <span className="text-red-400">*</span></label>
                <input
                  type="text"
                  value={docTitle}
                  onChange={(e) => setDocTitle(e.target.value)}
                  placeholder="Ej. Diagnóstico Médico"
                  required
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-sky-500 focus:border-sky-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Tipo de Documento <span className="text-red-400">*</span></label>
                <input
                  type="text"
                  value={docType}
                  onChange={(e) => setDocType(e.target.value)}
                  placeholder="Ej. Certificado Médico, Cotización, Carta"
                  required
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-sky-500 focus:border-sky-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Descripción (opcional)</label>
                <textarea
                  value={docDescription}
                  onChange={(e) => setDocDescription(e.target.value)}
                  placeholder="Breve descripción del documento..."
                  rows={2}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-sky-500 focus:border-sky-500 resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Enlace al Documento (Google Drive, PDF, etc.)
                </label>
                <input
                  type="url"
                  value={docUrl}
                  onChange={(e) => setDocUrl(e.target.value)}
                  placeholder="https://drive.google.com/..."
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-sky-500 focus:border-sky-500"
                />
                <p className="text-[11px] text-slate-400 mt-1">
                  Si aún no tienes el enlace, puedes dejarlo vacío y editarlo después.
                </p>
              </div>

              {docStatus.error && <p className="text-sm text-red-500 font-semibold">{docStatus.error}</p>}
              {docStatus.success && <p className="text-sm text-green-600 font-semibold">¡Documento guardado correctamente!</p>}

              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={docStatus.loading}
                  className="flex-1 py-3 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl transition-all shadow-sm disabled:bg-slate-400"
                >
                  {editingDocId ? 'Actualizar Documento' : 'Agregar Documento'}
                </button>
                {editingDocId && (
                  <button
                    type="button"
                    onClick={resetDocForm}
                    className="flex-1 py-3 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold rounded-xl transition-colors"
                  >
                    Cancelar
                  </button>
                )}
              </div>
            </form>

            <div className="mt-8">
              <h3 className="text-sm font-bold text-slate-700 mb-3">Documentos Publicados ({documents.length})</h3>
              {documents.length > 0 ? (
                <div className="divide-y divide-slate-100 border border-slate-100 rounded-xl overflow-hidden">
                  {documents.map(doc => (
                    <div key={doc.id} className="flex justify-between items-start p-3 gap-3">
                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] font-bold text-sky-600 bg-sky-50 px-2 py-0.5 rounded">
                          {doc.docType}
                        </span>
                        <p className="font-bold text-slate-800 text-sm mt-1 truncate">{doc.title}</p>
                        {doc.url ? (
                          <a
                            href={doc.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-sky-500 hover:underline truncate block"
                          >
                            Ver enlace
                          </a>
                        ) : (
                          <span className="text-xs text-amber-500">Sin enlace aún</span>
                        )}
                      </div>
                      <div className="flex items-center gap-1 flex-shrink-0">
                        <button
                          onClick={() => handleEditDoc(doc)}
                          className="p-1.5 text-slate-400 hover:text-sky-500 rounded-lg hover:bg-sky-50 transition-colors"
                          title="Editar"
                        >
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" />
                            <path fillRule="evenodd" d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" clipRule="evenodd" />
                          </svg>
                        </button>
                        <button
                          onClick={() => handleDeleteDoc(doc.id)}
                          className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                          title="Eliminar"
                        >
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-sm text-slate-400 py-6 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                  No hay documentos publicados aún. Agrégalos con el formulario de arriba.
                </p>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default AdminPanel;
