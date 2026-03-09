// components/TablaEgresados.js
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Eye, Pencil, Trash2, ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import ModalEliminar from './ModalEliminar';
import toast from 'react-hot-toast';
import { useUser } from '@/contexts/UserContext';

export default function TablaEgresados({ egresados, onDelete }) {
  const router = useRouter();
  const [paginaActual, setPaginaActual] = useState(1);
  const [registrosPorPagina, setRegistrosPorPagina] = useState(10);
  const [modalEliminar, setModalEliminar] = useState({
    isOpen: false,
    egresado: null
  });
  const [loading, setLoading] = useState(false);
  const { canDelete, canEdit } = useUser();

  // Calcular paginación
  const indexUltimo = paginaActual * registrosPorPagina;
  const indexPrimero = indexUltimo - registrosPorPagina;
  const egresadosActuales = egresados.slice(indexPrimero, indexUltimo);
  const totalPaginas = Math.ceil(egresados.length / registrosPorPagina);

  // Cambiar página
  const cambiarPagina = (numeroPagina) => {
    setPaginaActual(numeroPagina);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Cambiar registros por página
  const handleCambiarRegistrosPorPagina = (e) => {
    setRegistrosPorPagina(Number(e.target.value));
    setPaginaActual(1); // Resetear a primera página
  };

  // Obtener color del badge según estatus
  const getBadgeColor = (estatus) => {
    switch (estatus) {
      case 'Titulado':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Egresado':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'En seguimiento':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  // Abrir modal de eliminación
  const abrirModalEliminar = (egresado) => {
    setModalEliminar({
      isOpen: true,
      egresado
    });
  };

  // Cerrar modal
  const cerrarModal = () => {
    setModalEliminar({
      isOpen: false,
      egresado: null
    });
  };

  // Eliminar egresado
  const handleEliminar = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/egresados/${modalEliminar.egresado.id}`, {
        method: 'DELETE'
      });

      const data = await response.json();

      if (data.success) {
        toast.success(data.message);
        cerrarModal();
        // Llamar al callback para recargar la lista
        if (onDelete) {
          onDelete();
        }
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error('Error al eliminar egresado:', error);
      toast.error('Error al eliminar el egresado');
    } finally {
      setLoading(false);
    }
  };

  // Generar números de página
  const generarNumerosPagina = () => {
    const paginas = [];
    const maxPaginasVisibles = 5;

    if (totalPaginas <= maxPaginasVisibles) {
      // Mostrar todas las páginas
      for (let i = 1; i <= totalPaginas; i++) {
        paginas.push(i);
      }
    } else {
      // Mostrar páginas con elipsis
      if (paginaActual <= 3) {
        // Inicio
        for (let i = 1; i <= 4; i++) {
          paginas.push(i);
        }
        paginas.push('...');
        paginas.push(totalPaginas);
      } else if (paginaActual >= totalPaginas - 2) {
        // Final
        paginas.push(1);
        paginas.push('...');
        for (let i = totalPaginas - 3; i <= totalPaginas; i++) {
          paginas.push(i);
        }
      } else {
        // Medio
        paginas.push(1);
        paginas.push('...');
        for (let i = paginaActual - 1; i <= paginaActual + 1; i++) {
          paginas.push(i);
        }
        paginas.push('...');
        paginas.push(totalPaginas);
      }
    }

    return paginas;
  };

  // Si no hay egresados
  if (egresados.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-md p-12 text-center">
        <p className="text-gray-600 text-lg mb-4">
          No hay egresados registrados
        </p>
        <Link
          href="/dashboard/egresados/nuevo"
          className="inline-flex items-center px-6 py-3 text-white rounded-lg transition-colors hover:opacity-90"
          style={{ backgroundColor: '#8BC53F' }}
        >
          Registrar nuevo egresado
        </Link>
      </div>
    );
  }

  return (
    <>
      {/* Tabla Desktop */}
      <div className="hidden md:block bg-white rounded-xl shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 tracking-wider">
                  Matrícula
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 tracking-wider">
                  Nombre completo
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 tracking-wider">
                  Carrera
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 tracking-wider">
                  Generación
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 tracking-wider">
                  Estatus
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 tracking-wider">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {egresadosActuales.map((egresado) => (
                <tr key={egresado.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {egresado.matricula}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {egresado.nombre_completo}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {egresado.carrera.length > 30 
                      ? `${egresado.carrera.substring(0, 30)}...` 
                      : egresado.carrera
                    }
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {egresado.generacion}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full border ${getBadgeColor(egresado.estatus)}`}>
                      {egresado.estatus}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <Link
                        href={`/dashboard/egresados/${egresado.id}`}
                        className="text-blue-600 hover:text-blue-800 transition-colors"
                        title="Ver detalles"
                      >
                        <Eye className="w-5 h-5" />
                      </Link>
                      <Link
                        href={`/dashboard/egresados/editar/${egresado.id}`}
                        className="hover:opacity-80 transition-opacity"
                        style={{ color: '#8BC53F' }}
                        title="Editar"
                      >
                        <Pencil className="w-5 h-5" />
                      </Link>
                      <button
                        onClick={() => abrirModalEliminar(egresado)}
                        className="text-red-600 hover:text-red-800 transition-colors"
                        title="Eliminar"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Cards Mobile */}
      <div className="md:hidden space-y-4">
        {egresadosActuales.map((egresado) => (
          <div key={egresado.id} className="bg-white rounded-xl shadow-md p-4">
            <div className="space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm text-gray-600">Matrícula</p>
                  <p className="font-semibold text-gray-900">{egresado.matricula}</p>
                </div>
                <span className={`px-3 py-1 text-xs font-semibold rounded-full border ${getBadgeColor(egresado.estatus)}`}>
                  {egresado.estatus}
                </span>
              </div>
              
              <div>
                <p className="text-sm text-gray-600">Nombre</p>
                <p className="font-medium text-gray-900">{egresado.nombre_completo}</p>
              </div>
              
              <div>
                <p className="text-sm text-gray-600">Carrera</p>
                <p className="text-sm text-gray-900">{egresado.carrera}</p>
              </div>
              
              <div>
                <p className="text-sm text-gray-600">Generación</p>
                <p className="text-sm text-gray-900">{egresado.generacion}</p>
              </div>

              <div className="flex justify-end space-x-2 pt-2 border-t border-gray-200">
                <Link
                  href={`/dashboard/egresados/${egresado.id}`}
                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  title="Ver detalles"
                >
                  <Eye className="w-5 h-5" />
                </Link>
                {canEdit() && (
                  <Link
                    href={`/dashboard/egresados/editar/${egresado.id}`}
                    className="p-2 hover:bg-green-50 rounded-lg transition-colors"
                    style={{ color: '#8BC53F' }}
                    title="Editar"
                  >
                    <Pencil className="w-5 h-5" />
                  </Link>
                )}
                {canDelete() && (
                  <button
                    onClick={() => abrirModalEliminar(egresado)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Eliminar"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Paginación */}
      <div className="bg-white rounded-xl shadow-md p-4 mt-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Selector de registros por página */}
          <div className="flex items-center space-x-2">
            <label htmlFor="registrosPorPagina" className="text-sm text-gray-700">
              Mostrar:
            </label>
            <select
              id="registrosPorPagina"
              value={registrosPorPagina}
              onChange={handleCambiarRegistrosPorPagina}
              className="px-3 py-1 border border-gray-300 rounded-lg text-sm text-gray-900 bg-white focus:ring-2 focus:ring-opacity-50 font-semibold"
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
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
            </select>
            <span className="text-sm text-gray-900 font-medium">
              de {egresados.length} registros
            </span>
          </div>

          {/* Botones de paginación */}
          <div className="flex items-center space-x-1">
            {/* Botón Anterior */}
            <button
              onClick={() => cambiarPagina(paginaActual - 1)}
              disabled={paginaActual === 1}
              className="p-2 rounded-lg border transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-gray-700 hover:text-white"
              style={{ borderColor: '#8BC53F', color: paginaActual === 1 ? '#9CA3AF' : '#8BC53F' }}
              onMouseEnter={(e) => !e.currentTarget.disabled && (e.currentTarget.style.backgroundColor = '#8BC53F', e.currentTarget.style.color = 'white')}
              onMouseLeave={(e) => !e.currentTarget.disabled && (e.currentTarget.style.backgroundColor = 'transparent', e.currentTarget.style.color = '#8BC53F')}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Números de página */}
            {generarNumerosPagina().map((numero, index) => (
              numero === '...' ? (
                <span key={`ellipsis-${index}`} className="px-3 py-2 text-gray-500">
                  ...
                </span>
              ) : (
                <button
                  key={numero}
                  onClick={() => cambiarPagina(numero)}
                  className={`px-4 py-2 rounded-lg border transition-colors font-semibold ${
                    paginaActual === numero
                      ? 'text-white border-transparent'
                      : 'border-gray-300 text-gray-900 hover:bg-gray-50'
                  }`}
                  style={paginaActual === numero ? { backgroundColor: '#8BC53F' } : {}}
                >
                  {numero}
                </button>
              )
            ))}

            {/* Botón Siguiente */}
            <button
              onClick={() => cambiarPagina(paginaActual + 1)}
              disabled={paginaActual === totalPaginas}
              className="p-2 rounded-lg border transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-gray-700 hover:text-white"
              style={{ borderColor: '#8BC53F', color: paginaActual === totalPaginas ? '#9CA3AF' : '#8BC53F' }}
              onMouseEnter={(e) => !e.currentTarget.disabled && (e.currentTarget.style.backgroundColor = '#8BC53F', e.currentTarget.style.color = 'white')}
              onMouseLeave={(e) => !e.currentTarget.disabled && (e.currentTarget.style.backgroundColor = 'transparent', e.currentTarget.style.color = '#8BC53F')}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Modal de Eliminación */}
      <ModalEliminar
        isOpen={modalEliminar.isOpen}
        onClose={cerrarModal}
        onConfirm={handleEliminar}
        egresado={modalEliminar.egresado}
        loading={loading}
      />
    </>
  );
}
