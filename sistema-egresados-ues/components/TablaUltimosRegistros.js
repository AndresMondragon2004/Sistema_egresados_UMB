// components/TablaUltimosRegistros.js
'use client';

import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { ArrowRight } from 'lucide-react';

export default function TablaUltimosRegistros({ egresados, onVerTodos }) {
  // Si no hay egresados
  if (!egresados || egresados.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Últimos registros</h3>
        <div className="flex items-center justify-center h-32">
          <p className="text-gray-500">No hay registros aún</p>
        </div>
      </div>
    );
  }

  // Función para abreviar nombre de carrera
  const abreviarCarrera = (carrera) => {
    const abreviaciones = {
      'Ingeniería en Sistemas Computacionales': 'ISC',
      'Licenciatura en Contaduría': 'Contaduría',
      'Ingeniería en Innovación Agrícola Sustentable': 'Agrícola'
    };
    return abreviaciones[carrera] || carrera;
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Últimos registros</h3>
      
      {/* Tabla */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 tracking-wider">
                Matrícula
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 tracking-wider">
                Nombre
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 tracking-wider hidden md:table-cell">
                Carrera
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 tracking-wider">
                Fecha
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {egresados.map((egresado) => (
              <tr 
                key={egresado.id}
                className="hover:bg-gray-50 transition-colors"
              >
                <td className="px-4 py-3 text-sm font-medium text-gray-900">
                  {egresado.matricula}
                </td>
                <td className="px-4 py-3 text-sm text-gray-900">
                  {egresado.nombre_completo}
                </td>
                <td className="px-4 py-3 text-sm text-gray-600 hidden md:table-cell">
                  {abreviarCarrera(egresado.carrera)}
                </td>
                <td className="px-4 py-3 text-sm text-gray-600">
                  {format(new Date(egresado.created_at), "d MMM yyyy", { locale: es })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer con link "Ver todos" */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <button
          onClick={onVerTodos}
          className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
        >
          Ver todos
          <ArrowRight className="w-4 h-4 ml-1" />
        </button>
      </div>
    </div>
  );
}
