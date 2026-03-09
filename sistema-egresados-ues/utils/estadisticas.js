// utils/estadisticas.js
// Utilidades para calcular estadísticas de egresados

/**
 * Calcula estadísticas generales de los egresados
 * @param {Array} egresados - Array de objetos egresado
 * @returns {Object} Objeto con estadísticas generales
 */
export function calcularEstadisticasGenerales(egresados) {
  if (!egresados || egresados.length === 0) {
    return {
      total: 0,
      porEstatus: { Titulado: 0, Egresado: 0, 'En seguimiento': 0 },
      porCarrera: {},
      porGeneracion: {},
      porGenero: { Masculino: 0, Femenino: 0, Otro: 0 },
      tasaTitulacion: 0
    };
  }

  const total = egresados.length;
  
  // Contar por estatus
  const porEstatus = egresados.reduce((acc, egresado) => {
    acc[egresado.estatus] = (acc[egresado.estatus] || 0) + 1;
    return acc;
  }, { Titulado: 0, Egresado: 0, 'En seguimiento': 0 });

  // Contar por carrera
  const porCarrera = egresados.reduce((acc, egresado) => {
    acc[egresado.carrera] = (acc[egresado.carrera] || 0) + 1;
    return acc;
  }, {});

  // Contar por generación
  const porGeneracion = egresados.reduce((acc, egresado) => {
    acc[egresado.generacion] = (acc[egresado.generacion] || 0) + 1;
    return acc;
  }, {});

  // Contar por género
  const porGenero = egresados.reduce((acc, egresado) => {
    acc[egresado.genero] = (acc[egresado.genero] || 0) + 1;
    return acc;
  }, { Masculino: 0, Femenino: 0, Otro: 0 });

  // Calcular tasa de titulación
  const tasaTitulacion = total > 0 
    ? Number(((porEstatus.Titulado / total) * 100).toFixed(1))
    : 0;

  return {
    total,
    porEstatus,
    porCarrera,
    porGeneracion,
    porGenero,
    tasaTitulacion
  };
}

/**
 * Obtiene datos formateados para gráfica de pastel
 * @param {Array} egresados - Array de objetos egresado
 * @returns {Array} Array con datos para gráfica de pastel
 */
export function obtenerDatosParaPastel(egresados) {
  if (!egresados || egresados.length === 0) {
    return [
      { nombre: 'Titulado', valor: 0, color: '#10b981' },
      { nombre: 'Egresado', valor: 0, color: '#3b82f6' },
      { nombre: 'En seguimiento', valor: 0, color: '#f59e0b' }
    ];
  }

  const porEstatus = egresados.reduce((acc, egresado) => {
    acc[egresado.estatus] = (acc[egresado.estatus] || 0) + 1;
    return acc;
  }, {});

  return [
    { nombre: 'Titulado', valor: porEstatus.Titulado || 0, color: '#10b981' },
    { nombre: 'Egresado', valor: porEstatus.Egresado || 0, color: '#3b82f6' },
    { nombre: 'En seguimiento', valor: porEstatus['En seguimiento'] || 0, color: '#f59e0b' }
  ];
}

/**
 * Obtiene datos formateados para gráfica de barras por carrera
 * @param {Array} egresados - Array de objetos egresado
 * @returns {Array} Array con datos para gráfica de barras
 */
export function obtenerDatosParaBarrasCarrera(egresados) {
  if (!egresados || egresados.length === 0) {
    return [];
  }

  // Mapeo de nombres largos a cortos
  const nombresCortos = {
    'Ingeniería en Sistemas Computacionales': 'ISC',
    'Licenciatura en Contaduría': 'Contaduría',
    'Ingeniería en Innovación Agrícola Sustentable': 'Agrícola'
  };

  const porCarrera = egresados.reduce((acc, egresado) => {
    const nombreCorto = nombresCortos[egresado.carrera] || egresado.carrera;
    acc[nombreCorto] = (acc[nombreCorto] || 0) + 1;
    return acc;
  }, {});

  return Object.entries(porCarrera)
    .map(([nombre, valor]) => ({ nombre, valor }))
    .sort((a, b) => b.valor - a.valor); // Ordenar de mayor a menor
}

/**
 * Obtiene datos formateados para gráfica de línea por generación
 * @param {Array} egresados - Array de objetos egresado
 * @returns {Array} Array con datos para gráfica de línea ordenados cronológicamente
 */
export function obtenerDatosParaLineaGeneracion(egresados) {
  if (!egresados || egresados.length === 0) {
    return [];
  }

  const porGeneracion = egresados.reduce((acc, egresado) => {
    acc[egresado.generacion] = (acc[egresado.generacion] || 0) + 1;
    return acc;
  }, {});

  return Object.entries(porGeneracion)
    .map(([nombre, valor]) => ({ nombre, valor }))
    .sort((a, b) => {
      // Ordenar por el año inicial de la generación (ej: "2019-2024" → 2019)
      const yearA = parseInt(a.nombre.split('-')[0]);
      const yearB = parseInt(b.nombre.split('-')[0]);
      return yearA - yearB;
    });
}

/**
 * Obtiene datos formateados para gráfica de barras por género
 * @param {Array} egresados - Array de objetos egresado
 * @returns {Array} Array con datos para gráfica de barras
 */
export function obtenerDatosParaBarrasGenero(egresados) {
  if (!egresados || egresados.length === 0) {
    return [
      { nombre: 'Masculino', valor: 0 },
      { nombre: 'Femenino', valor: 0 },
      { nombre: 'Otro', valor: 0 }
    ];
  }

  const porGenero = egresados.reduce((acc, egresado) => {
    acc[egresado.genero] = (acc[egresado.genero] || 0) + 1;
    return acc;
  }, {});

  return [
    { nombre: 'Masculino', valor: porGenero.Masculino || 0 },
    { nombre: 'Femenino', valor: porGenero.Femenino || 0 },
    { nombre: 'Otro', valor: porGenero.Otro || 0 }
  ];
}

/**
 * Obtiene los últimos N egresados registrados
 * @param {Array} egresados - Array de objetos egresado
 * @param {Number} cantidad - Cantidad de registros a retornar (default: 5)
 * @returns {Array} Array con los últimos egresados
 */
export function obtenerUltimosRegistros(egresados, cantidad = 5) {
  if (!egresados || egresados.length === 0) {
    return [];
  }

  return egresados
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    .slice(0, cantidad)
    .map(({ id, matricula, nombre_completo, carrera, created_at }) => ({
      id,
      matricula,
      nombre_completo,
      carrera,
      created_at
    }));
}

/**
 * Obtiene la carrera más popular
 * @param {Array} egresados - Array de objetos egresado
 * @returns {Object} Objeto con nombre y cantidad de la carrera más popular
 */
export function obtenerCarreraMasPopular(egresados) {
  if (!egresados || egresados.length === 0) {
    return { nombre: 'N/A', cantidad: 0 };
  }

  const porCarrera = egresados.reduce((acc, egresado) => {
    acc[egresado.carrera] = (acc[egresado.carrera] || 0) + 1;
    return acc;
  }, {});

  const [nombre, cantidad] = Object.entries(porCarrera)
    .sort((a, b) => b[1] - a[1])[0];

  return { nombre, cantidad };
}

/**
 * Obtiene la generación más popular
 * @param {Array} egresados - Array de objetos egresado
 * @returns {Object} Objeto con nombre y cantidad de la generación más popular
 */
export function obtenerGeneracionMasPopular(egresados) {
  if (!egresados || egresados.length === 0) {
    return { nombre: 'N/A', cantidad: 0 };
  }

  const porGeneracion = egresados.reduce((acc, egresado) => {
    acc[egresado.generacion] = (acc[egresado.generacion] || 0) + 1;
    return acc;
  }, {});

  const [nombre, cantidad] = Object.entries(porGeneracion)
    .sort((a, b) => b[1] - a[1])[0];

  return { nombre, cantidad };
}

/**
 * Calcula porcentajes de cada estatus
 * @param {Array} egresados - Array de objetos egresado
 * @returns {Object} Objeto con porcentajes de cada estatus
 */
export function calcularPorcentajes(egresados) {
  if (!egresados || egresados.length === 0) {
    return {
      porcentajeTitulados: 0,
      porcentajeEgresados: 0,
      porcentajeEnSeguimiento: 0
    };
  }

  const total = egresados.length;
  const porEstatus = egresados.reduce((acc, egresado) => {
    acc[egresado.estatus] = (acc[egresado.estatus] || 0) + 1;
    return acc;
  }, {});

  return {
    porcentajeTitulados: total > 0 
      ? Number(((porEstatus.Titulado || 0) / total * 100).toFixed(1))
      : 0,
    porcentajeEgresados: total > 0 
      ? Number(((porEstatus.Egresado || 0) / total * 100).toFixed(1))
      : 0,
    porcentajeEnSeguimiento: total > 0 
      ? Number(((porEstatus['En seguimiento'] || 0) / total * 100).toFixed(1))
      : 0
  };
}
