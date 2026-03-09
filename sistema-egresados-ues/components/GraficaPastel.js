// components/GraficaPastel.js
'use client';

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

// Tooltip personalizado
const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0];
    const total = payload[0].payload.total || 0;
    const porcentaje = total > 0 
      ? ((data.value / total) * 100).toFixed(1)
      : 0;

    return (
      <div className="bg-white border border-gray-200 shadow-lg rounded-lg p-3">
        <p className="text-sm font-semibold text-gray-900">
          {data.name}
        </p>
        <p className="text-sm text-gray-600">
          Cantidad: <span className="font-bold">{data.value}</span>
        </p>
        <p className="text-sm text-gray-600">
          Porcentaje: <span className="font-bold">{porcentaje}%</span>
        </p>
      </div>
    );
  }
  return null;
};

export default function GraficaPastel({ datos, titulo, altura = 300 }) {
  // Calcular total para el tooltip
  const total = datos.reduce((sum, item) => sum + item.valor, 0);
  
  // Agregar total a cada item para el tooltip
  const datosConTotal = datos.map(item => ({
    ...item,
    name: item.nombre,
    value: item.valor,
    total
  }));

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
        <PieChart>
          <Pie
            data={datosConTotal}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
            animationBegin={0}
            animationDuration={800}
          >
            {datosConTotal.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend 
            verticalAlign="bottom" 
            height={36}
            formatter={(value, entry) => (
              <span className="text-sm text-gray-700">{value}</span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
