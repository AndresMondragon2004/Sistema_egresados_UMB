// components/GraficaColumnas.js
'use client';

import { useState } from 'react';

export default function GraficaColumnas({ 
  datos, 
  titulo, 
  altura = 300, 
  colores = ['#3b82f6', '#10b981', '#f59e0b'],
  horizontal = false 
}) {
  const [hoveredIndex, setHoveredIndex] = useState(null);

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

  // Calcular el valor máximo para escalar las barras
  const maxValor = Math.max(...datos.map(d => d.valor));
  const total = datos.reduce((sum, d) => sum + d.valor, 0);

  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-shadow duration-300">
      <h3 className="text-lg font-bold text-gray-900 mb-6">{titulo}</h3>
      
      <div style={{ height: `${altura}px` }} className="relative">
        {horizontal ? (
          // Barras horizontales con efectos mejorados
          <div className="space-y-6 h-full flex flex-col justify-around py-4">
            {datos.map((item, index) => {
              const porcentaje = maxValor > 0 ? (item.valor / maxValor) * 100 : 0;
              const porcentajeTotal = total > 0 ? ((item.valor / total) * 100).toFixed(1) : 0;
              const isHovered = hoveredIndex === index;
              
              return (
                <div 
                  key={index} 
                  className="flex items-center gap-4 group"
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <div className="w-24 text-right">
                    <span className="text-sm font-semibold text-gray-700">{item.nombre}</span>
                  </div>
                  <div className="flex-1 relative">
                    <div 
                      className="h-12 rounded-xl transition-all duration-500 flex items-center justify-between px-4 relative overflow-hidden"
                      style={{ 
                        width: `${porcentaje}%`,
                        backgroundColor: colores[index % colores.length],
                        minWidth: item.valor > 0 ? '80px' : '0px',
                        transform: isHovered ? 'scale(1.05)' : 'scale(1)',
                        boxShadow: isHovered 
                          ? `0 8px 16px ${colores[index % colores.length]}40`
                          : '0 2px 4px rgba(0,0,0,0.1)'
                      }}
                    >
                      {/* Gradiente sutil */}
                      <div 
                        className="absolute inset-0 opacity-20"
                        style={{
                          background: `linear-gradient(135deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0) 100%)`
                        }}
                      />
                      
                      <span className="text-white font-bold text-lg relative z-10">{item.valor}</span>
                      <span className="text-white text-xs font-medium relative z-10 opacity-90">
                        {porcentajeTotal}%
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          // Barras verticales con efectos mejorados
          <div className="h-full flex items-end justify-around gap-6 px-4">
            {datos.map((item, index) => {
              const porcentaje = maxValor > 0 ? (item.valor / maxValor) * 100 : 0;
              const porcentajeTotal = total > 0 ? ((item.valor / total) * 100).toFixed(1) : 0;
              const isHovered = hoveredIndex === index;
              
              return (
                <div 
                  key={index} 
                  className="flex-1 flex flex-col items-center gap-3 group"
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <div className="w-full relative flex flex-col items-center justify-end" style={{ height: '85%' }}>
                    {/* Valor y porcentaje arriba */}
                    <div className="mb-2 text-center">
                      <div className="text-2xl font-bold text-gray-900">{item.valor}</div>
                      <div className="text-xs text-gray-500 font-medium">{porcentajeTotal}%</div>
                    </div>
                    
                    {/* Barra con gradiente y efectos */}
                    <div 
                      className="w-full rounded-t-xl transition-all duration-500 relative overflow-hidden"
                      style={{ 
                        height: `${porcentaje}%`,
                        backgroundColor: colores[index % colores.length],
                        minHeight: item.valor > 0 ? '40px' : '0px',
                        transform: isHovered ? 'scaleY(1.05)' : 'scaleY(1)',
                        transformOrigin: 'bottom',
                        boxShadow: isHovered 
                          ? `0 -8px 16px ${colores[index % colores.length]}40, 0 4px 8px rgba(0,0,0,0.1)`
                          : '0 -2px 8px rgba(0,0,0,0.1)'
                      }}
                    >
                      {/* Gradiente sutil */}
                      <div 
                        className="absolute inset-0 opacity-30"
                        style={{
                          background: `linear-gradient(to top, rgba(255,255,255,0) 0%, rgba(255,255,255,0.4) 100%)`
                        }}
                      />
                      
                      {/* Brillo en hover */}
                      {isHovered && (
                        <div 
                          className="absolute inset-0 animate-pulse"
                          style={{
                            background: `linear-gradient(135deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0) 50%, rgba(255,255,255,0.3) 100%)`
                          }}
                        />
                      )}
                    </div>
                  </div>
                  
                  {/* Etiqueta sin rotación */}
                  <div className="text-center pt-2 border-t-2 border-gray-200 w-full">
                    <span className="text-sm font-semibold text-gray-700 block">
                      {item.nombre}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
      
      {/* Leyenda de colores al final */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex flex-wrap gap-4 justify-center">
          {datos.map((item, index) => (
            <div 
              key={index} 
              className="flex items-center gap-2 cursor-pointer transition-transform hover:scale-110"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div 
                className="w-4 h-4 rounded-full"
                style={{ 
                  backgroundColor: colores[index % colores.length],
                  boxShadow: hoveredIndex === index 
                    ? `0 0 8px ${colores[index % colores.length]}`
                    : 'none'
                }}
              />
              <span className={`text-xs font-medium ${hoveredIndex === index ? 'text-gray-900' : 'text-gray-600'}`}>
                {item.nombre}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
