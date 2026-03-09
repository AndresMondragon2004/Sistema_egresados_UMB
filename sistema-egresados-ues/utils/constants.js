// utils/constants.js

/**
 * Constantes del sistema UMB San José del Rincón
 */

// Carreras disponibles
export const CARRERAS = [
  'Ingeniería en Innovación Agrícola Sustentable',
  'Ingeniería en Sistemas Computacionales',
  'Licenciatura en Contaduría'
];

// Generaciones disponibles
export const GENERACIONES = [
  '2007-2012',
  '2008-2013',
  '2009-2014',
  '2010-2015',
  '2011-2016',
  '2012-2017',
  '2013-2018',
  '2014-2019',
  '2015-2020',
  '2016-2021',
  '2017-2022',
  '2018-2023',
  '2019-2024',
  '2020-2025',
  '2025-2026'
];

// Estatus de egresado
export const ESTATUS = [
  'Egresado',
  'En seguimiento',
  'Titulado'
];

// Opciones de género
export const GENEROS = [
  'Masculino',
  'Femenino',
  'Otro'
];

// Colores institucionales UMB
export const COLORES = {
  primario: '#8BC53F', // Verde lima institucional
  secundario: '#FDB913', // Amarillo/dorado
  acento1: '#E94E1B', // Naranja/rojo
  acento2: '#00A859', // Verde oscuro
  exito: '#10b981', // Verde
  peligro: '#ef4444', // Rojo
  advertencia: '#f59e0b', // Naranja
  info: '#8BC53F' // Verde institucional
};

// Información institucional
export const INFO_INSTITUCIONAL = {
  nombre: 'UMB San José del Rincón',
  nombreCompleto: 'Universidad Mexiquense del Bicentenario',
  direccion: 'San José del Rincón, México',
  telefono: '(xxx) xxx-xxxx',
  email: 'contacto@umb.edu.mx',
  sitioWeb: 'https://www.umb.mx'
};

// Configuración de validación
export const VALIDACIONES = {
  matricula: {
    longitud: 8,
    patron: /^[0-9]{8}$/,
    mensaje: 'La matrícula debe tener exactamente 8 dígitos numéricos'
  },
  telefono: {
    patron: /^[0-9]{10}$/,
    mensaje: 'El teléfono debe tener 10 dígitos'
  },
  email: {
    patron: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    mensaje: 'Ingrese un correo electrónico válido'
  },
  nombreCompleto: {
    minLength: 3,
    mensaje: 'El nombre debe tener al menos 3 caracteres'
  }
};

// Mensajes del sistema
export const MENSAJES = {
  exito: {
    crear: 'Egresado registrado exitosamente',
    actualizar: 'Egresado actualizado exitosamente',
    eliminar: 'Egresado eliminado exitosamente'
  },
  error: {
    crear: 'Error al registrar el egresado',
    actualizar: 'Error al actualizar el egresado',
    eliminar: 'Error al eliminar el egresado',
    cargar: 'Error al cargar los datos',
    matriculaDuplicada: 'Ya existe un egresado con esta matrícula',
    emailDuplicado: 'Ya existe un egresado con este correo electrónico',
    camposRequeridos: 'Por favor complete todos los campos requeridos'
  },
  confirmacion: {
    eliminar: '¿Está seguro de eliminar este registro? Esta acción no se puede deshacer.'
  }
};