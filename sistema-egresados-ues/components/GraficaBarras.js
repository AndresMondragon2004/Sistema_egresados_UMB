// components/GraficaBarras.js
'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';

// Tooltip personalizado
const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0];
    
    return (
      <div className="bg-white border border-gray-200 shadow-lg rounded-lg p-3">
        <p className="text-sm font-semibold text-gray-900">
          {data.payload.nombre}
        </p>
        <p className="text-sm text-gray-600">
          Cantidad: <span className="font-bold" style={{ color: data.fill }}>{data.value}</span>
        </p>
      </div>
    );
  }
  return null;
};

export default function GraficaBarras({ 
  datos, 
  titulo, 
  altura = 300, 
  color = '#3b82f6',
  colores = null,
  horizontal = false 
}) {
  // Si no hay datos
  if (!datos || datos.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">{titulo}</h3>
        <div className="flex items-center justify-center h-64">
          <p className="text-gray-500">No hay datos disponibles</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="text-lg font-bold text-gray-900 mb-4">{titulo}</h3>
      
      <ResponsiveContainer width="100%" height={altura}>
        <BarChart
          data={datos}
          layout={horizontal ? 'horizontal' : 'vertical'}
          margin={horizontal 
            ? { top: 5, right: 30, left: 80, bottom: 5 }
            : { top: 5, right: 30, left: 20, bottom: 80 }
          }
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          
          {horizontal ? (
            <>
              <XAxis 
                type="number"
                tick={{ fill: '#6b7280', fontSize: 12 }}
                allowDecimals={false}
              />
              <YAxis 
                type="category"
                dataKey="nombre" 
                tick={{ fill: '#6b7280', fontSize: 12 }}
                width={70}
              />
            </>
          ) : (
            <>
              <XAxis 
                dataKey="nombre" 
                tick={{ fill: '#6b7280', fontSize: 12 }}
                angle={-45}
                textAnchor="end"
                height={80}
              />
              <YAxis 
                tick={{ fill: '#6b7280', fontSize: 12 }}
                allowDecimals={false}
              />
            </>
          )}
          
          <Tooltip content={<CustomTooltip />} />
          
          <Bar 
            dataKey="valor" 
            radius={horizontal ? [0, 8, 8, 0] : [8, 8, 0, 0]}
          >
            {datos.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={colores ? colores[index % colores.length] : color}
                stroke="none"
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
