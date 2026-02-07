
import React, { useState } from 'react';
import { getHealthAdvice } from '../services/geminiService';

const AIHealthAssistant: React.FC = () => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleConsult = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setResponse('');
    const advice = await getHealthAdvice(query);
    setResponse(advice || 'Lo siento, no pude procesar tu consulta.');
    setLoading(false);
  };

  return (
    <div className="fixed bottom-6 left-6 z-[60]">
      {isOpen ? (
        <div className="bg-white w-80 sm:w-96 rounded-2xl shadow-2xl border border-emerald-100 flex flex-col animate-bounce-in overflow-hidden">
          <div className="bg-emerald-600 p-4 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <i className="fas fa-robot"></i>
              </div>
              <span className="font-bold">Asistente BOTIMIN</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:text-emerald-200">
              <i className="fas fa-times"></i>
            </button>
          </div>

          <div className="p-4 max-h-96 overflow-y-auto bg-slate-50 min-h-[100px]">
            {response ? (
              <div className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                {response}
              </div>
            ) : (
              <div className="text-center text-slate-400 py-8">
                <i className="fas fa-comment-dots text-4xl mb-3 opacity-20"></i>
                <p className="text-xs">Pregúntame sobre cuidados generales, síntomas o información de fármacos.</p>
              </div>
            )}
            {loading && (
              <div className="flex justify-center py-4">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-emerald-600"></div>
              </div>
            )}
          </div>

          <div className="p-3 bg-white border-t border-slate-100 flex gap-2">
            <input 
              type="text" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="¿Para qué sirve el paracetamol?"
              className="flex-1 bg-slate-100 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              onKeyPress={(e) => e.key === 'Enter' && handleConsult()}
            />
            <button 
              onClick={handleConsult}
              disabled={loading}
              className="bg-emerald-600 text-white p-2 rounded-lg hover:bg-emerald-700 transition-colors disabled:opacity-50"
            >
              <i className="fas fa-paper-plane"></i>
            </button>
          </div>
          <div className="px-4 py-2 bg-amber-50">
            <p className="text-[10px] text-amber-800 font-bold uppercase">Uso responsable:</p>
            <p className="text-[9px] text-amber-700 italic">No reemplaza el diagnóstico médico profesional.</p>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="group relative bg-emerald-600 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl hover:bg-emerald-700 transition-all hover:scale-110"
        >
          <i className="fas fa-robot text-2xl"></i>
          <span className="absolute left-16 bg-white text-emerald-800 px-3 py-1 rounded-lg text-xs font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity border border-emerald-100 shadow-lg">
            ¿Necesitas ayuda?
          </span>
        </button>
      )}

      <style>{`
        @keyframes bounce-in {
          0% { transform: scale(0.3); opacity: 0; }
          70% { transform: scale(1.05); opacity: 1; }
          100% { transform: scale(1); }
        }
        .animate-bounce-in {
          animation: bounce-in 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default AIHealthAssistant;
