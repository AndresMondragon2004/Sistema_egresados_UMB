// components/ModalEliminar.js
'use client';

import { X, AlertTriangle } from 'lucide-react';

export default function ModalEliminar({ 
  isOpen, 
  onClose, 
  onConfirm, 
  egresado, 
  loading 
}) {
  // No renderizar si el modal está cerrado
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-black bg-opacity-50 transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-xl shadow-2xl max-w-md w-full p-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="bg-red-100 rounded-full p-3">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">
              Confirmar Eliminación
            </h2>
          </div>
          <button
            onClick={onClose}
            disabled={loading}
            className="text-gray-400 hover:text-gray-600 transition-colors disabled:opacity-50"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Contenido */}
        <div className="space-y-4">
          <p className="text-gray-700">
            ¿Está seguro de que desea eliminar este registro?
          </p>

          {/* Información del egresado */}
          <div className="bg-gray-50 rounded-lg p-4 space-y-2">
            <div className="flex justify-between">
              <span className="text-sm font-medium text-gray-600">Matrícula:</span>
              <span className="text-sm text-gray-900">{egresado?.matricula}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm font-medium text-gray-600">Nombre:</span>
              <span className="text-sm text-gray-900">{egresado?.nombre_completo}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm font-medium text-gray-600">Carrera:</span>
              <span className="text-sm text-gray-900 text-right">{egresado?.carrera}</span>
            </div>
          </div>

          {/* Advertencia */}
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-sm text-red-800 font-medium">
              ⚠️ Esta acción no se puede deshacer
            </p>
          </div>
        </div>

        {/* Botones */}
        <div className="flex justify-end space-x-3 mt-6">
          <button
            onClick={onClose}
            disabled={loading}
            className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Cancelar
          </button>
          <button
            onClick={onConfirm}
            disabled={loading}
            className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Eliminando...' : 'Eliminar'}
          </button>
        </div>
      </div>
    </div>
  );
}
