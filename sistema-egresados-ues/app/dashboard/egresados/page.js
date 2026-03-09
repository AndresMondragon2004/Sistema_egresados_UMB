// app/dashboard/egresados/page.js
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { UserPlus, Search, Filter, X, Download } from 'lucide-react';
import TablaEgresados from '@/components/TablaEgresados';
import { CARRERAS, GENERACIONES, ESTATUS, GENEROS } from '@/utils/constants';
import { exportarEgresadosAExcel } from '@/utils/exportToExcel';
import { useUser } from '@/contexts/UserContext';
import toast from 'react-hot-toast';

export default function EgresadosPage() {
  const router = useRouter();
  const { canCreate } = useUser();
  const [egresados, setEgresados] = useState([]);
  const [egresadosFiltrados, setEgresadosFiltrados] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mostrarFiltros, setMostrarFiltros] = useState(false);
  const [busqueda, setBusqueda] = useState('');
  const [filtros, setFiltros] = useState({
    carrera: '',
    generacion: '',
    estatus: '',
    genero: ''
  });

  // Cargar egresados al montar el componente
  useEffect(() => {
    cargarEgresados();
  }, []);

  // Aplicar filtros cuando cambian
  useEffect(() => {
    aplicarFiltros();
  }, [busqueda, filtros, egresados]);

  // Cargar egresados desde la API
  const cargarEgresados = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/egresados');
      const data = await response.json();

      if (data.success) {
        setEgresados(data.data);
        setEgresadosFiltrados(data.data);
      } else {
        toast.error('Error al cargar egresados');
      }
    } catch (error) {
      console.error('Error al cargar egresados:', error);
      toast.error('Error al cargar egresados');
    } finally {
      setLoading(false);
    }
  };

  // Aplicar filtros de búsqueda
  const aplicarFiltros = () => {
    let resultados = [...egresados];

    // Filtrar por búsqueda de texto
    if (busqueda) {
      const busquedaLower = busqueda.toLowerCase();
      resultados = resultados.filter(egresado => 
        egresado.matricula.toLowerCase().includes(busquedaLower) ||
        egresado.nombre_completo.toLowerCase().includes(busquedaLower) ||
        egresado.correo_electronico.toLowerCase().includes(busquedaLower)
      );
    }

    // Filtrar por carrera
    if (filtros.carrera) {
      resultados = resultados.filter(egresado => egresado.carrera === filtros.carrera);
    }

    // Filtrar por generación
    if (filtros.generacion) {
      resultados = resultados.filter(egresado => egresado.generacion === filtros.generacion);
    }

    // Filtrar por estatus
    if (filtros.estatus) {
      resultados = resultados.filter(egresado => egresado.estatus === filtros.estatus);
    }

    // Filtrar por género
    if (filtros.genero) {
      resultados = resultados.filter(egresado => egresado.genero === filtros.genero);
    }

    setEgresadosFiltrados(resultados);
  };

  // Limpiar todos los filtros
  const limpiarFiltros = () => {
    setBusqueda('');
    setFiltros({
      carrera: '',
      generacion: '',
      estatus: '',
      genero: ''
    });
  };

  // Verificar si hay filtros activos
  const hayFiltrosActivos = () => {
    return busqueda || filtros.carrera || filtros.generacion || filtros.estatus || filtros.genero;
  };

  // Contar filtros activos
  const contarFiltrosActivos = () => {
    let count = 0;
    if (filtros.carrera) count++;
    if (filtros.generacion) count++;
    if (filtros.estatus) count++;
    if (filtros.genero) count++;
    return count;
  };

  // Manejar cambio en filtros
  const handleFiltroChange = (e) => {
    const { name, value } = e.target;
    setFiltros(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Exportar a Excel
  const handleExportar = () => {
    try {
      exportarEgresadosAExcel(egresadosFiltrados, 'egresados_umb');
      toast.success(`${egresadosFiltrados.length} egresados exportados exitosamente`);
    } catch (error) {
      console.error('Error al exportar:', error);
      toast.error('Error al exportar los datos');
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2" style={{ borderColor: '#8BC53F' }}></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Egresados</h1>
          <p className="text-gray-600 mt-1">
              <span className="text-sm text-gray-900 font-medium">de {egresados.length} registros</span> de egresados de la universidad
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={handleExportar}
            disabled={egresadosFiltrados.length === 0}
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg transition-colors hover:bg-blue-700 shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download className="w-5 h-5 mr-2" />
            Exportar ({egresadosFiltrados.length})
          </button>
          {canCreate() && (
            <Link
              href="/dashboard/egresados/nuevo"
              className="inline-flex items-center px-6 py-3 text-white rounded-lg transition-colors hover:opacity-90 shadow-md"
              style={{ backgroundColor: '#8BC53F' }}
            >
              <UserPlus className="w-5 h-5 mr-2" />
              Registrar nuevo
            </Link>
          )}
        </div>
      </div>

      {/* Barra de búsqueda y filtros */}
      <div className="bg-white rounded-xl shadow-md p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Input de búsqueda */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar por matrícula, nombre o correo..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-opacity-50 transition-colors text-gray-900 placeholder-gray-400"
              style={{ outline: 'none' }}
              onFocus={(e) => {
                e.target.style.borderColor = '#8BC53F';
                e.target.style.boxShadow = '0 0 0 2px rgba(139, 197, 63, 0.2)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#d1d5db';
                e.target.style.boxShadow = 'none';
              }}
            />
          </div>

          {/* Botón de filtros */}
          <button
            onClick={() => setMostrarFiltros(!mostrarFiltros)}
            className={`relative flex items-center px-4 py-2 rounded-lg border transition-colors ${
              mostrarFiltros || hayFiltrosActivos()
                ? 'text-white border-transparent'
                : 'border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
            style={mostrarFiltros || hayFiltrosActivos() ? { backgroundColor: '#8BC53F' } : {}}
          >
            <Filter className="w-5 h-5 mr-2" />
            Filtros
            {contarFiltrosActivos() > 0 && (
              <span className="ml-2 px-2 py-0.5 bg-white text-xs font-bold rounded-full" style={{ color: '#8BC53F' }}>
                {contarFiltrosActivos()}
              </span>
            )}
          </button>

          {/* Botón limpiar */}
          {hayFiltrosActivos() && (
            <button
              onClick={limpiarFiltros}
              className="flex items-center px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <X className="w-5 h-5 mr-2" />
              Limpiar
            </button>
          )}
        </div>

        {/* Panel de filtros */}
        {mostrarFiltros && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Filtro Carrera */}
              <div>
                <label htmlFor="carrera" className="block text-sm font-medium text-gray-700 mb-1">
                  Carrera
                </label>
                <select
                  id="carrera"
                  name="carrera"
                  value={filtros.carrera}
                  onChange={handleFiltroChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-opacity-50 transition-colors text-gray-900"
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

              {/* Filtro Generación */}
              <div>
                <label htmlFor="generacion" className="block text-sm font-medium text-gray-700 mb-1">
                  Generación
                </label>
                <select
                  id="generacion"
                  name="generacion"
                  value={filtros.generacion}
                  onChange={handleFiltroChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-opacity-50 transition-colors text-gray-900"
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
                  {GENERACIONES.map(gen => (
                    <option key={gen} value={gen}>{gen}</option>
                  ))}
                </select>
              </div>

              {/* Filtro Estatus */}
              <div>
                <label htmlFor="estatus" className="block text-sm font-medium text-gray-700 mb-1">
                  Estatus
                </label>
                <select
                  id="estatus"
                  name="estatus"
                  value={filtros.estatus}
                  onChange={handleFiltroChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-opacity-50 transition-colors text-gray-900"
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
                  {ESTATUS.map(est => (
                    <option key={est} value={est}>{est}</option>
                  ))}
                </select>
              </div>

              {/* Filtro Género */}
              <div>
                <label htmlFor="genero" className="block text-sm font-medium text-gray-700 mb-1">
                  Género
                </label>
                <select
                  id="genero"
                  name="genero"
                  value={filtros.genero}
                  onChange={handleFiltroChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-opacity-50 transition-colors text-gray-900"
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
                  {GENEROS.map(gen => (
                    <option key={gen} value={gen}>{gen}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Contador de resultados */}
      <div className="text-sm text-gray-600">
        Mostrando <span className="font-semibold">{egresadosFiltrados.length}</span> de{' '}
        <span className="font-semibold">{egresados.length}</span> egresados
      </div>

      {/* Tabla de egresados */}
      <TablaEgresados egresados={egresadosFiltrados} onDelete={cargarEgresados} />
    </div>
  );
}
