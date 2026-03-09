// components/TarjetaEstadistica.js
'use client';

export default function TarjetaEstadistica({ 
  titulo, 
  valor, 
  icono: Icono, 
  color = 'blue',
  porcentaje,
  descripcion 
}) {
  // Mapeo de colores
  const colores = {
    blue: {
      bg: 'bg-blue-50',
      text: 'text-blue-700',
      border: 'border-blue-200',
      iconBg: 'bg-blue-100'
    },
    green: {
      bg: 'bg-green-50',
      text: 'text-green-700',
      border: 'border-green-200',
      iconBg: 'bg-green-100'
    },
    yellow: {
      bg: 'bg-yellow-50',
      text: 'text-yellow-700',
      border: 'border-yellow-200',
      iconBg: 'bg-yellow-100'
    },
    purple: {
      bg: 'bg-purple-50',
      text: 'text-purple-700',
      border: 'border-purple-200',
      iconBg: 'bg-purple-100'
    }
  };

  const colorClasses = colores[color] || colores.blue;

  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
      {/* Header con ícono y título */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`${colorClasses.iconBg} p-3 rounded-full`}>
            <Icono className={`w-6 h-6 ${colorClasses.text}`} />
          </div>
          <h3 className="text-sm font-medium text-gray-600">
            {titulo}
          </h3>
        </div>
      </div>

      {/* Valor principal */}
      <div className="mb-2">
        <p className="text-4xl font-bold text-gray-900">
          {valor.toLocaleString('es-MX')}
        </p>
      </div>

      {/* Porcentaje y descripción */}
      <div className="space-y-1">
        {porcentaje !== undefined && (
          <p className="text-sm text-gray-500">
            {porcentaje}% del total
          </p>
        )}
        {descripcion && (
          <p className="text-xs text-gray-400">
            {descripcion}
          </p>
        )}
      </div>
    </div>
  );
}
