// app/dashboard/estadisticas/page.js
'use client';

import { useState, useEffect } from 'react';
import { Download, Filter, X } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { CARRERAS } from '@/utils/constants';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import toast from 'react-hot-toast';

export default function EstadisticasPage() {
  const [egresados, setEgresados] = useState([]);
  const [egresadosFiltrados, setEgresadosFiltrados] = useState([]);
  const [filtros, setFiltros] = useState({ carrera: '', anio: '' });
  const [loading, setLoading] = useState(true);

  // Obtener años únicos de los egresados
  const obtenerAnios = () => {
    const anios = egresados.map(e => new Date(e.created_at).getFullYear());
    return [...new Set(anios)].sort((a, b) => b - a);
  };

  // Cargar datos iniciales
  useEffect(() => {
    const fetchEgresados = async () => {
      try {
        const response = await fetch('/api/egresados');
        const data = await response.json();
        if (data.success) {
          setEgresados(data.data);
          setEgresadosFiltrados(data.data);
        }
      } catch (error) {
        console.error('Error al cargar egresados:', error);
        toast.error('Error al cargar los datos');
      } finally {
        setLoading(false);
      }
    };

    fetchEgresados();
  }, []);

  // Aplicar filtros
  useEffect(() => {
    let resultado = [...egresados];

    if (filtros.carrera) {
      resultado = resultado.filter(e => e.carrera === filtros.carrera);
    }

    if (filtros.anio) {
      resultado = resultado.filter(e => 
        new Date(e.created_at).getFullYear() === parseInt(filtros.anio)
      );
    }

    setEgresadosFiltrados(resultado);
  }, [filtros, egresados]);

  // Limpiar filtros
  const limpiarFiltros = () => {
    setFiltros({ carrera: '', anio: '' });
  };

  // Calcular estadísticas por carrera
  const calcularEstadisticasPorCarrera = () => {
    const carreras = ['Ingeniería en Sistemas Computacionales', 'Licenciatura en Contaduría', 'Ingeniería en Innovación Agrícola Sustentable'];
    const stats = carreras.map(carrera => {
      const egresadosCarrera = egresadosFiltrados.filter(e => e.carrera === carrera);
      const total = egresadosCarrera.length;
      const titulados = egresadosCarrera.filter(e => e.estatus === 'Titulado').length;
      const egresadosSinTitulo = egresadosCarrera.filter(e => e.estatus === 'Egresado').length;
      const enSeguimiento = egresadosCarrera.filter(e => e.estatus === 'En seguimiento').length;

      return {
        carrera: carrera === 'Ingeniería en Sistemas Computacionales' ? 'ISC' :
                carrera === 'Licenciatura en Contaduría' ? 'LC' : 'IIAS',
        total,
        titulados,
        tituladosPct: total > 0 ? ((titulados / total) * 100).toFixed(1) : 0,
        egresados: egresadosSinTitulo,
        egresadosPct: total > 0 ? ((egresadosSinTitulo / total) * 100).toFixed(1) : 0,
        enSeguimiento,
        enSeguimientoPct: total > 0 ? ((enSeguimiento / total) * 100).toFixed(1) : 0
      };
    });

    // Agregar fila de totales
    const total = egresadosFiltrados.length;
    const titulados = egresadosFiltrados.filter(e => e.estatus === 'Titulado').length;
    const egresadosSinTitulo = egresadosFiltrados.filter(e => e.estatus === 'Egresado').length;
    const enSeguimiento = egresadosFiltrados.filter(e => e.estatus === 'En seguimiento').length;

    stats.push({
      carrera: 'TOTAL',
      total,
      titulados,
      tituladosPct: total > 0 ? ((titulados / total) * 100).toFixed(1) : 0,
      egresados: egresadosSinTitulo,
      egresadosPct: total > 0 ? ((egresadosSinTitulo / total) * 100).toFixed(1) : 0,
      enSeguimiento,
      enSeguimientoPct: total > 0 ? ((enSeguimiento / total) * 100).toFixed(1) : 0
    });

    return stats;
  };

  // Calcular datos para gráfica de evolución temporal
  const calcularEvolucionTemporal = () => {
    const generaciones = [...new Set(egresadosFiltrados.map(e => e.generacion))].sort();
    
    return generaciones.map(gen => {
      const egresadosGen = egresadosFiltrados.filter(e => e.generacion === gen);
      return {
        generacion: gen,
        ISC: egresadosGen.filter(e => e.carrera === 'Ingeniería en Sistemas Computacionales').length,
        LC: egresadosGen.filter(e => e.carrera === 'Licenciatura en Contaduría').length,
        IIAS: egresadosGen.filter(e => e.carrera === 'Ingeniería en Innovación Agrícola Sustentable').length
      };
    });
  };

  // Calcular tasa de titulación por carrera
  const calcularTasaTitulacion = () => {
    const carreras = [
      { nombre: 'ISC', nombreCompleto: 'Ingeniería en Sistemas Computacionales', color: '#3b82f6' },
      { nombre: 'LC', nombreCompleto: 'Licenciatura en Contaduría', color: '#10b981' },
      { nombre: 'IIAS', nombreCompleto: 'Ingeniería en Innovación Agrícola Sustentable', color: '#f59e0b' }
    ];

    const totalGeneral = egresadosFiltrados.length;
    const tituladosGeneral = egresadosFiltrados.filter(e => e.estatus === 'Titulado').length;
    const promedioGeneral = totalGeneral > 0 ? ((tituladosGeneral / totalGeneral) * 100).toFixed(1) : 0;

    return carreras.map(carrera => {
      const egresadosCarrera = egresadosFiltrados.filter(e => e.carrera === carrera.nombreCompleto);
      const total = egresadosCarrera.length;
      const titulados = egresadosCarrera.filter(e => e.estatus === 'Titulado').length;
      const tasa = total > 0 ? ((titulados / total) * 100).toFixed(1) : 0;

      return {
        nombre: carrera.nombre,
        tasa: parseFloat(tasa),
        color: carrera.color,
        promedioGeneral: parseFloat(promedioGeneral)
      };
    });
  };

  // Exportar estadísticas a Excel
  const handleExportarReporte = () => {
    try {
      // Crear libro de trabajo
      const workbook = XLSX.utils.book_new();

      // Hoja 1: Resumen General
      const resumenData = [
        ['REPORTE DE ESTADÍSTICAS DE EGRESADOS'],
        ['Fecha de generación:', new Date().toLocaleDateString('es-MX')],
        [''],
        ['RESUMEN GENERAL'],
        ['Total de egresados:', egresadosFiltrados.length],
        ['Titulados:', egresadosFiltrados.filter(e => e.estatus === 'Titulado').length],
        ['Egresados:', egresadosFiltrados.filter(e => e.estatus === 'Egresado').length],
        ['En seguimiento:', egresadosFiltrados.filter(e => e.estatus === 'En seguimiento').length],
        [''],
        ['FILTROS APLICADOS'],
        ['Carrera:', filtros.carrera || 'Todas'],
        ['Año:', filtros.anio || 'Todos']
      ];
      const wsResumen = XLSX.utils.aoa_to_sheet(resumenData);
      XLSX.utils.book_append_sheet(workbook, wsResumen, 'Resumen');

      // Hoja 2: Análisis por Carrera
      const datosCarrera = statsCarrera.map(stat => ({
        'Carrera': stat.carrera,
        'Total': stat.total,
        'Titulados': stat.titulados,
        '% Titulados': `${stat.tituladosPct}%`,
        'Egresados': stat.egresados,
        '% Egresados': `${stat.egresadosPct}%`,
        'En Seguimiento': stat.enSeguimiento,
        '% En Seguimiento': `${stat.enSeguimientoPct}%`
      }));
      const wsCarrera = XLSX.utils.json_to_sheet(datosCarrera);
      XLSX.utils.book_append_sheet(workbook, wsCarrera, 'Por Carrera');

      // Hoja 3: Evolución Temporal
      const wsEvolucion = XLSX.utils.json_to_sheet(datosEvolucion);
      XLSX.utils.book_append_sheet(workbook, wsEvolucion, 'Evolución Temporal');

      // Hoja 4: Tasa de Titulación
      const datosTasa = datosTitulacion.map(dato => ({
        'Carrera': dato.nombre,
        'Tasa de Titulación': `${dato.tasa}%`,
        'Promedio General': `${dato.promedioGeneral}%`
      }));
      const wsTasa = XLSX.utils.json_to_sheet(datosTasa);
      XLSX.utils.book_append_sheet(workbook, wsTasa, 'Tasa de Titulación');

      // Generar archivo
      const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
      const blob = new Blob([excelBuffer], { 
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
      });
      
      const fecha = new Date().toISOString().split('T')[0];
      saveAs(blob, `estadisticas_egresados_${fecha}.xlsx`);
      
      toast.success('Reporte exportado exitosamente');
    } catch (error) {
      console.error('Error al exportar:', error);
      toast.error('Error al exportar el reporte');
    }
  };

  const statsCarrera = calcularEstadisticasPorCarrera();
  const datosEvolucion = calcularEvolucionTemporal();
  const datosTitulacion = calcularTasaTitulacion();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 mx-auto mb-4" style={{ borderColor: '#8BC53F' }}></div>
          <p className="text-gray-600">Cargando estadísticas...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Estadísticas detalladas</h1>
          <p className="text-gray-600 mt-1">
            Análisis avanzado de egresados por carrera y generación
          </p>
        </div>
      </div>

      {/* Filtros */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex items-center mb-4">
          <Filter className="w-5 h-5 mr-2 text-gray-600" />
          <h2 className="text-lg font-bold text-gray-900">Filtros</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Carrera
            </label>
            <select
              value={filtros.carrera}
              onChange={(e) => setFiltros({ ...filtros, carrera: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-opacity-50 transition-colors text-gray-900"
              style={{ outline: 'none' }}
              onFocus={(e) => {
                e.target.style.borderColor = '#8BC53F';
                e.target.style.boxShadow = '0 0 0 2px rgba(139, 197, 63, 0.2)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#d1d5db';
                e.target.style.boxShadow = 'none';
              }}
            >
              <option value="">Todas</option>
              {CARRERAS.map(carrera => (
                <option key={carrera} value={carrera}>{carrera}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Año
            </label>
            <select
              value={filtros.anio}
              onChange={(e) => setFiltros({ ...filtros, anio: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-opacity-50 transition-colors text-gray-900"
              style={{ outline: 'none' }}
              onFocus={(e) => {
                e.target.style.borderColor = '#8BC53F';
                e.target.style.boxShadow = '0 0 0 2px rgba(139, 197, 63, 0.2)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#d1d5db';
                e.target.style.boxShadow = 'none';
              }}
            >
              <option value="">Todos</option>
              {obtenerAnios().map(anio => (
                <option key={anio} value={anio}>{anio}</option>
              ))}
            </select>
          </div>
          <div className="flex items-end">
            <button
              onClick={limpiarFiltros}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors flex items-center justify-center"
            >
              <X className="w-5 h-5 mr-2" />
              Limpiar filtros
            </button>
          </div>
        </div>
      </div>

      {/* Análisis por Carrera */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Análisis por carrera</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600">Carrera</th>
                <th className="px-4 py-3 text-center text-xs font-medium text-gray-600">Total</th>
                <th className="px-4 py-3 text-center text-xs font-medium text-gray-600">Titulados</th>
                <th className="px-4 py-3 text-center text-xs font-medium text-gray-600">Egresados</th>
                <th className="px-4 py-3 text-center text-xs font-medium text-gray-600">En seguimiento</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {statsCarrera.map((stat, index) => (
                <tr key={index} className={stat.carrera === 'TOTAL' ? 'bg-gray-50 font-bold' : 'hover:bg-gray-50'}>
                  <td className="px-4 py-3 text-sm text-gray-900">{stat.carrera}</td>
                  <td className="px-4 py-3 text-sm text-center text-gray-900">{stat.total}</td>
                  <td className="px-4 py-3 text-sm text-center">
                    <span className="text-green-700">{stat.titulados}</span>
                    <span className="text-gray-500 text-xs ml-1">({stat.tituladosPct}%)</span>
                  </td>
                  <td className="px-4 py-3 text-sm text-center">
                    <span className="text-blue-700">{stat.egresados}</span>
                    <span className="text-gray-500 text-xs ml-1">({stat.egresadosPct}%)</span>
                  </td>
                  <td className="px-4 py-3 text-sm text-center">
                    <span className="text-yellow-700">{stat.enSeguimiento}</span>
                    <span className="text-gray-500 text-xs ml-1">({stat.enSeguimientoPct}%)</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Evolución Temporal */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Evolución temporal por carrera</h2>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={datosEvolucion} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="generacion" tick={{ fill: '#6b7280', fontSize: 12 }} />
            <YAxis tick={{ fill: '#6b7280', fontSize: 12 }} allowDecimals={false} />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="ISC" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} />
            <Line type="monotone" dataKey="LC" stroke="#10b981" strokeWidth={2} dot={{ r: 4 }} />
            <Line type="monotone" dataKey="IIAS" stroke="#f59e0b" strokeWidth={2} dot={{ r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Tasa de Titulación */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Tasa de titulación por carrera</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {datosTitulacion.map((dato, index) => (
            <div key={index} className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-gray-900">{dato.nombre}</h3>
                <span className="text-2xl font-bold" style={{ color: dato.color }}>
                  {dato.tasa}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="h-3 rounded-full transition-all"
                  style={{ width: `${dato.tasa}%`, backgroundColor: dato.color }}
                ></div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
