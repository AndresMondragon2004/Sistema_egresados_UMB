// utils/exportToExcel.js
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';

/**
 * Exporta un array de egresados a un archivo Excel
 * @param {Array} egresados - Array de objetos egresado
 * @param {string} nombreArchivo - Nombre del archivo (sin extensión)
 */
export function exportarEgresadosAExcel(egresados, nombreArchivo = 'egresados') {
  if (!egresados || egresados.length === 0) {
    throw new Error('No hay datos para exportar');
  }

  // Formatear los datos para Excel
  const datosFormateados = egresados.map(egresado => ({
    'Matrícula': egresado.matricula || '',
    'Nombre Completo': egresado.nombre_completo || '',
    'Carrera': egresado.carrera || '',
    'Generación': egresado.generacion || '',
    'Estatus': egresado.estatus || '',
    'Género': egresado.genero || '',
    'Correo Electrónico': egresado.correo_electronico || '',
    'Teléfono': egresado.telefono || '',
    'Fecha de Registro': egresado.created_at 
      ? new Date(egresado.created_at).toLocaleDateString('es-MX')
      : ''
  }));

  // Crear el libro de trabajo
  const worksheet = XLSX.utils.json_to_sheet(datosFormateados);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Egresados');

  // Ajustar ancho de columnas
  const columnWidths = [
    { wch: 12 }, // Matrícula
    { wch: 30 }, // Nombre Completo
    { wch: 40 }, // Carrera
    { wch: 15 }, // Generación
    { wch: 15 }, // Estatus
    { wch: 10 }, // Género
    { wch: 30 }, // Correo
    { wch: 15 }, // Teléfono
    { wch: 18 }  // Fecha
  ];
  worksheet['!cols'] = columnWidths;

  // Generar el archivo Excel
  const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
  const blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  
  // Descargar el archivo
  const fecha = new Date().toISOString().split('T')[0];
  saveAs(blob, `${nombreArchivo}_${fecha}.xlsx`);
}

/**
 * Exporta estadísticas a Excel
 * @param {Object} stats - Objeto con estadísticas
 * @param {string} nombreArchivo - Nombre del archivo
 */
export function exportarEstadisticasAExcel(stats, nombreArchivo = 'estadisticas') {
  const datosFormateados = [
    { 'Métrica': 'Total Egresados', 'Valor': stats.total || 0 },
    { 'Métrica': 'Titulados', 'Valor': stats.porEstatus?.Titulado || 0 },
    { 'Métrica': 'Egresados', 'Valor': stats.porEstatus?.Egresado || 0 },
    { 'Métrica': 'En Seguimiento', 'Valor': stats.porEstatus?.['En seguimiento'] || 0 },
    { 'Métrica': 'Tasa de Titulación', 'Valor': `${stats.tasaTitulacion || 0}%` }
  ];

  const worksheet = XLSX.utils.json_to_sheet(datosFormateados);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Estadísticas');

  worksheet['!cols'] = [{ wch: 25 }, { wch: 15 }];

  const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
  const blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  
  const fecha = new Date().toISOString().split('T')[0];
  saveAs(blob, `${nombreArchivo}_${fecha}.xlsx`);
}
