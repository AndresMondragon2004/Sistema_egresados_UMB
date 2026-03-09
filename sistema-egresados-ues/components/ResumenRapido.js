// components/ResumenRapido.js
'use client';

import { Trophy, Calendar, Award, TrendingUp } from 'lucide-react';

export default function ResumenRapido({ 
  carreraMasPopular, 
  generacionMasPopular, 
  tasaTitulacion,
  totalEsteAnio 
}) {
  // Función para abreviar nombre de carrera
  const abreviarCarrera = (carrera) => {
    const abreviaciones = {
      'Ingeniería en Sistemas Computacionales': 'ISC',
      'Licenciatura en Contaduría': 'LC',
      'Ingeniería en Innovación Agrícola Sustentable': 'IIAS'
    };
    return abreviaciones[carrera] || carrera;
  };

  const cards = [
    {
      titulo: 'Carrera destacada',
      valor: carreraMasPopular?.nombre ? abreviarCarrera(carreraMasPopular.nombre) : 'N/A',
      descripcion: `${carreraMasPopular?.cantidad || 0} egresados`,
      icono: Trophy,
      gradiente: 'from-blue-50 to-blue-100',
      iconColor: 'text-blue-600'
    },
    {
      titulo: 'Generación destacada',
      valor: generacionMasPopular?.nombre || 'N/A',
      descripcion: `${generacionMasPopular?.cantidad || 0} egresados`,
      icono: Calendar,
      gradiente: 'from-green-50 to-green-100',
      iconColor: 'text-green-600'
    },
    {
      titulo: 'Tasa de titulación',
      valor: `${tasaTitulacion || 0}%`,
      descripcion: 'han obtenido su título',
      icono: Award,
      gradiente: 'from-purple-50 to-purple-100',
      iconColor: 'text-purple-600'
    },
    {
      titulo: 'Registros este año',
      valor: totalEsteAnio || 0,
      descripcion: 'registros en 2026',
      icono: TrendingUp,
      gradiente: 'from-yellow-50 to-yellow-100',
      iconColor: 'text-yellow-600'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {cards.map((card, index) => {
        const Icono = card.icono;
        return (
          <div
            key={index}
            className={`bg-linear-to-br ${card.gradiente} rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow`}
          >
            {/* Ícono y título */}
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-medium text-gray-600">
                {card.titulo}
              </h4>
              <Icono className={`w-6 h-6 ${card.iconColor}`} />
            </div>

            {/* Valor principal */}
            <div className="text-center mb-2">
              <p className="text-2xl font-bold text-gray-900">
                {card.valor}
              </p>
            </div>

            {/* Descripción */}
            <div className="text-center">
              <p className="text-xs text-gray-600">
                {card.descripcion}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
