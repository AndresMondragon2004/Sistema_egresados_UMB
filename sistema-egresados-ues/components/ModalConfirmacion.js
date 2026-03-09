// components/ModalConfirmacion.js
'use client';

import { X, AlertTriangle, Trash2 } from 'lucide-react';

export default function ModalConfirmacion({
  isOpen,
  onClose,
  onConfirm,
  titulo = '¿Estás seguro?',
  mensaje = 'Esta acción no se puede deshacer.',
  textoConfirmar = 'Confirmar',
  textoCancelar = 'Cancelar',
  tipo = 'danger' // 'danger' o 'warning'
}) {
  if (!isOpen) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
      onClick={handleBackdropClick}
    >
      <div 
        className="bg-white rounded-2xl shadow-2xl max-w-md w-full animate-fadeIn overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header con gradiente */}
        <div className={`relative p-6 ${tipo === 'danger' ? 'bg-gradient-to-r from-red-500 to-red-600' : 'bg-gradient-to-r from-yellow-500 to-yellow-600'}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white bg-opacity-20 rounded-full backdrop-blur-sm">
                {tipo === 'danger' ? (
                  <Trash2 className="w-7 h-7 text-white" />
                ) : (
                  <AlertTriangle className="w-7 h-7 text-white" />
                )}
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">{titulo}</h3>
                <p className="text-white text-opacity-90 text-sm mt-1">Acción irreversible</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:bg-white hover:bg-opacity-20 p-2 rounded-lg transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body con diseño mejorado */}
        <div className="p-8">
          <div className="mb-6">
            <p className="text-gray-700 text-base leading-relaxed">{mensaje}</p>
          </div>

          {/* Warning box */}
          <div className={`p-4 rounded-xl border-l-4 ${
            tipo === 'danger' 
              ? 'bg-red-50 border-red-500' 
              : 'bg-yellow-50 border-yellow-500'
          }`}>
            <div className="flex items-start gap-3">
              <AlertTriangle className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                tipo === 'danger' ? 'text-red-600' : 'text-yellow-600'
              }`} />
              <div>
                <p className={`text-sm font-semibold ${
                  tipo === 'danger' ? 'text-red-900' : 'text-yellow-900'
                }`}>
                  Advertencia importante
                </p>
                <p className={`text-sm mt-1 ${
                  tipo === 'danger' ? 'text-red-700' : 'text-yellow-700'
                }`}>
                  Esta acción no se puede deshacer. Todos los datos asociados se perderán permanentemente.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer con botones mejorados */}
        <div className="px-8 pb-8 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-6 py-3 border-2 border-gray-300 rounded-xl text-gray-700 font-semibold hover:bg-gray-50 hover:border-gray-400 transition-all transform hover:scale-105 active:scale-95"
          >
            {textoCancelar}
          </button>
          <button
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className={`flex-1 px-6 py-3 rounded-xl text-white font-semibold transition-all transform hover:scale-105 active:scale-95 shadow-lg ${
              tipo === 'danger'
                ? 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 shadow-red-500/50'
                : 'bg-gradient-to-r from-yellow-600 to-yellow-700 hover:from-yellow-700 hover:to-yellow-800 shadow-yellow-500/50'
            }`}
          >
            {textoConfirmar}
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.9) translateY(-20px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
      `}</style>
    </div>
  );
}
