// app/dashboard/page.js
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import TarjetaEstadistica from '@/components/TarjetaEstadistica';
import GraficaPastel from '@/components/GraficaPastel';
import GraficaColumnas from '@/components/GraficaColumnas';
import GraficaLinea from '@/components/GraficaLinea';
import VerTodosButton from '@/components/VerTodosButton';
import ResumenRapido from '@/components/ResumenRapido';
import { GraduationCap, Award, Users, Clock, UserPlus } from 'lucide-react';
import {
  calcularEstadisticasGenerales,
  obtenerDatosParaPastel,
  obtenerDatosParaBarrasCarrera,
  obtenerDatosParaLineaGeneracion,
  obtenerDatosParaBarrasGenero,
  obtenerUltimosRegistros,
  obtenerCarreraMasPopular,
  obtenerGeneracionMasPopular,
  calcularPorcentajes
} from '@/utils/estadisticas';

export default function DashboardPage() {
  const [egresados, setEgresados] = useState([]);
  const [loading, setLoading] = useState(true);

  // Cargar egresados
  useEffect(() => {
    const fetchEgresados = async () => {
      try {
        const response = await fetch('/api/egresados');
        const data = await response.json();
        if (data.success) {
          setEgresados(data.data);
        }
      } catch (error) {
        console.error('Error al cargar egresados:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchEgresados();
  }, []);

  // Mostrar loading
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


  // Si no hay egresados, mostrar mensaje
  if (!egresados || egresados.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="text-center space-y-4">
          <GraduationCap className="w-16 h-16 mx-auto text-gray-400" />
          <h2 className="text-2xl font-bold text-gray-900">
            No hay egresados registrados
          </h2>
          <p className="text-gray-600 max-w-md">
            Comienza registrando el primer egresado para ver las estadísticas del sistema.
          </p>
          <Link
            href="/dashboard/egresados/nuevo"
            className="inline-flex items-center px-6 py-3 text-white rounded-lg transition-colors hover:opacity-90 shadow-md mt-4"
            style={{ backgroundColor: '#8BC53F' }}
          >
            <UserPlus className="w-5 h-5 mr-2" />
            Registrar primer egresado
          </Link>
        </div>
      </div>
    );
  }

  // Calcular todas las estadísticas
  const stats = calcularEstadisticasGenerales(egresados);
  const datosPastel = obtenerDatosParaPastel(egresados);
  const datosBarras = obtenerDatosParaBarrasCarrera(egresados);
  const datosLinea = obtenerDatosParaLineaGeneracion(egresados);
  const datosGenero = obtenerDatosParaBarrasGenero(egresados);
  const ultimosRegistros = obtenerUltimosRegistros(egresados, 5);
  const carreraMasPopular = obtenerCarreraMasPopular(egresados);
  const generacionMasPopular = obtenerGeneracionMasPopular(egresados);
  const porcentajes = calcularPorcentajes(egresados);
  
  // Calcular egresados de este año
  const añoActual = new Date().getFullYear();
  const egresadosEsteAnio = egresados.filter(e => 
    new Date(e.created_at).getFullYear() === añoActual
  ).length;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Panel de control</h1>
        <p className="text-gray-600 mt-1">
          Estadísticas generales del sistema de egresados
        </p>
      </div>

      {/* Tarjetas de Métricas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <TarjetaEstadistica
          titulo="Total egresados"
          valor={stats.total}
          icono={GraduationCap}
          color="blue"
          porcentaje={100}
          descripcion="Registros totales"
        />
        <TarjetaEstadistica
          titulo="Titulados"
          valor={stats.porEstatus.Titulado || 0}
          icono={Award}
          color="green"
          porcentaje={porcentajes.porcentajeTitulados}
        />
        <TarjetaEstadistica
          titulo="Egresados"
          valor={stats.porEstatus.Egresado || 0}
          icono={Users}
          color="blue"
          porcentaje={porcentajes.porcentajeEgresados}
        />
        <TarjetaEstadistica
          titulo="En seguimiento"
          valor={stats.porEstatus['En seguimiento'] || 0}
          icono={Clock}
          color="yellow"
          porcentaje={porcentajes.porcentajeEnSeguimiento}
        />
      </div>

      {/* Grid de Gráficas */}
      <div className="grid lg:grid-cols-2 gap-6">
        <GraficaPastel
          datos={datosPastel}
          titulo="Distribución por estatus"
          altura={300}
        />
        <GraficaLinea
          datos={datosLinea}
          titulo="Egresados por generación"
          color="#8b5cf6"
          altura={300}
        />
        <GraficaColumnas
          datos={datosBarras}
          titulo="Egresados por carrera"
          colores={['#3b82f6', '#10b981', '#f59e0b']}
          altura={300}
        />
        <GraficaColumnas
          datos={datosGenero}
          titulo="Distribución por género"
          colores={['#3b82f6', '#ec4899', '#8b5cf6']}
          horizontal={true}
          altura={300}
        />
      </div>

      {/* Resumen Rápido */}
      <ResumenRapido
        carreraMasPopular={carreraMasPopular}
        generacionMasPopular={generacionMasPopular}
        tasaTitulacion={stats.tasaTitulacion}
        totalEsteAnio={egresadosEsteAnio}
      />

      {/* Tabla Últimos Registros */}
      <VerTodosButton egresados={ultimosRegistros} />
    </div>
  );
}