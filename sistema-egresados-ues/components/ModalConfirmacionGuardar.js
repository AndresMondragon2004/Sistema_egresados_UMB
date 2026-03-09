// components/ModalConfirmacionGuardar.js
'use client';

import { X, CheckCircle, AlertCircle } from 'lucide-react';

export default function ModalConfirmacionGuardar({
  isOpen,
  onClose,
  onConfirm,
  titulo = '¿Confirmar guardado?',
  datos = {},
  tipo = 'nuevo' // 'nuevo' o 'editar'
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
        className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full animate-fadeIn overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative p-6 bg-gradient-to-r from-green-500 to-green-600">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white bg-opacity-20 rounded-full backdrop-blur-sm">
                <CheckCircle className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">{titulo}</h3>
                <p className="text-white text-opacity-90 text-sm mt-1">
                  {tipo === 'nuevo' ? 'Revisa los datos antes de guardar' : 'Revisa los cambios antes de actualizar'}
                </p>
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

        {/* Body - Resumen de datos */}
        <div className="p-6 max-h-96 overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {datos.matricula && (
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-xs text-gray-600 font-medium">Matrícula</p>
                <p className="text-sm text-gray-900 font-semibold mt-1">{datos.matricula}</p>
              </div>
            )}
            {datos.nombre_completo && (
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-xs text-gray-600 font-medium">Nombre completo</p>
                <p className="text-sm text-gray-900 font-semibold mt-1">{datos.nombre_completo}</p>
              </div>
            )}
            {datos.carrera && (
              <div className="bg-gray-50 p-3 rounded-lg md:col-span-2">
                <p className="text-xs text-gray-600 font-medium">Carrera</p>
                <p className="text-sm text-gray-900 font-semibold mt-1">{datos.carrera}</p>
              </div>
            )}
            {datos.generacion && (
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-xs text-gray-600 font-medium">Generación</p>
                <p className="text-sm text-gray-900 font-semibold mt-1">{datos.generacion}</p>
              </div>
            )}
            {datos.estatus && (
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-xs text-gray-600 font-medium">Estatus</p>
                <p className="text-sm text-gray-900 font-semibold mt-1">{datos.estatus}</p>
              </div>
            )}
            {datos.genero && (
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-xs text-gray-600 font-medium">Género</p>
                <p className="text-sm text-gray-900 font-semibold mt-1">{datos.genero}</p>
              </div>
            )}
            {datos.correo_electronico && (
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-xs text-gray-600 font-medium">Correo electrónico</p>
                <p className="text-sm text-gray-900 font-semibold mt-1">{datos.correo_electronico}</p>
              </div>
            )}
            {datos.telefono && (
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-xs text-gray-600 font-medium">Teléfono</p>
                <p className="text-sm text-gray-900 font-semibold mt-1">{datos.telefono}</p>
              </div>
            )}
            {datos.domicilio && (
              <div className="bg-gray-50 p-3 rounded-lg md:col-span-2">
                <p className="text-xs text-gray-600 font-medium">Domicilio</p>
                <p className="text-sm text-gray-900 font-semibold mt-1">{datos.domicilio}</p>
              </div>
            )}
          </div>

          {/* Warning box */}
          <div className="mt-6 p-4 rounded-xl border-l-4 bg-green-50 border-green-500">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 mt-0.5 shrink-0 text-green-600" />
              <div>
                <p className="text-sm font-semibold text-green-900">
                  {tipo === 'nuevo' ? 'Nuevo registro' : 'Actualización de registro'}
                </p>
                <p className="text-sm mt-1 text-green-700">
                  {tipo === 'nuevo' 
                    ? 'Se creará un nuevo egresado con la información mostrada arriba.'
                    : 'Se actualizará el registro del egresado con los cambios realizados.'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 pb-6 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-6 py-3 border-2 border-gray-300 rounded-xl text-gray-700 font-semibold hover:bg-gray-50 hover:border-gray-400 transition-all transform hover:scale-105 active:scale-95"
          >
            Cancelar
          </button>
          <button
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="flex-1 px-6 py-3 rounded-xl text-white font-semibold transition-all transform hover:scale-105 active:scale-95 shadow-lg bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 shadow-green-500/50"
          >
            {tipo === 'nuevo' ? 'Confirmar y guardar' : 'Confirmar y actualizar'}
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
