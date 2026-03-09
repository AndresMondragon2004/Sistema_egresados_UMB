// components/GraficaLinea.js
'use client';

import { useId } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area
} from 'recharts';

// Tooltip personalizado
const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0];
    
    return (
      <div className="bg-white border border-gray-200 shadow-lg rounded-lg p-3">
        <p className="text-sm font-semibold text-gray-900">
          Generación {data.payload.nombre}
        </p>
        <p className="text-sm text-gray-600">
          Egresados: <span className="font-bold" style={{ color: data.color }}>{data.value}</span>
        </p>
      </div>
    );
  }
  return null;
};

export default function GraficaLinea({ datos, titulo, altura = 300, color = '#8b5cf6' }) {
  const generatedId = useId();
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

  // ID único para el gradiente
  const gradientId = `gradient-${generatedId.replace(/:/g, '')}`;

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="text-lg font-bold text-gray-900 mb-4">{titulo}</h3>
      
      <ResponsiveContainer width="100%" height={altura}>
        <LineChart
          data={datos}
          margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
        >
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.3}/>
              <stop offset="95%" stopColor={color} stopOpacity={0}/>
            </linearGradient>
          </defs>
          
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis 
            dataKey="nombre" 
            tick={{ fill: '#6b7280', fontSize: 12 }}
          />
          <YAxis 
            tick={{ fill: '#6b7280', fontSize: 12 }}
            allowDecimals={false}
          />
          <Tooltip content={<CustomTooltip />} />
          
          {/* Área bajo la línea con gradiente */}
          <Area
            type="monotone"
            dataKey="valor"
            stroke="none"
            fill={`url(#${gradientId})`}
            animationBegin={0}
            animationDuration={800}
          />
          
          {/* Línea principal */}
          <Line 
            type="monotone" 
            dataKey="valor" 
            stroke={color}
            strokeWidth={2}
            dot={{ fill: color, r: 5 }}
            activeDot={{ r: 7 }}
            animationBegin={0}
            animationDuration={800}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
