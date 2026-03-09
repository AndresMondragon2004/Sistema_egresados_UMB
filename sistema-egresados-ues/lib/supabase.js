// lib/supabase.js
import { createClient } from '@supabase/supabase-js';

// Obtener las variables de entorno
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Validar que las variables existan
if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Faltan las variables de entorno de Supabase. Verifica tu archivo .env.local');
}

// Crear y exportar el cliente de Supabase
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Funciones auxiliares para la base de datos

/**
 * Obtener todas las carreras
 */
export async function getCarreras() {
  const { data, error } = await supabase
    .from('carreras')
    .select('*')
    .order('nombre');
  
  if (error) {
    console.error('Error al obtener carreras:', error);
    return [];
  }
  
  return data;
}

/**
 * Obtener todos los egresados
 */
export async function getEgresados() {
  const { data, error } = await supabase
    .from('egresados')
    .select('*')
    .order('created_at', { ascending: false });
  
  if (error) {
    console.error('Error al obtener egresados:', error);
    return [];
  }
  
  return data;
}

/**
 * Obtener un egresado por ID
 */
export async function getEgresadoById(id) {
  const { data, error } = await supabase
    .from('egresados')
    .select('*')
    .eq('id', id)
    .single();
  
  if (error) {
    console.error('Error al obtener egresado:', error);
    return null;
  }
  
  return data;
}

/**
 * Crear un nuevo egresado
 */
export async function createEgresado(egresadoData) {
  const { data, error } = await supabase
    .from('egresados')
    .insert([egresadoData])
    .select()
    .single();
  
  if (error) {
    console.error('Error al crear egresado:', error);
    throw error;
  }
  
  return data;
}

/**
 * Actualizar un egresado
 */
export async function updateEgresado(id, egresadoData) {
  const { data, error } = await supabase
    .from('egresados')
    .update(egresadoData)
    .eq('id', id)
    .select()
    .single();
  
  if (error) {
    console.error('Error al actualizar egresado:', error);
    throw error;
  }
  
  return data;
}

/**
 * Eliminar un egresado
 */
export async function deleteEgresado(id) {
  const { error } = await supabase
    .from('egresados')
    .delete()
    .eq('id', id);
  
  if (error) {
    console.error('Error al eliminar egresado:', error);
    throw error;
  }
  
  return true;
}

/**
 * Buscar egresados
 */
export async function searchEgresados(searchTerm) {
  const { data, error } = await supabase
    .from('egresados')
    .select('*')
    .or(`matricula.ilike.%${searchTerm}%,nombre_completo.ilike.%${searchTerm}%,correo_electronico.ilike.%${searchTerm}%`)
    .order('created_at', { ascending: false });
  
  if (error) {
    console.error('Error al buscar egresados:', error);
    return [];
  }
  
  return data;
}

/**
 * Filtrar egresados por múltiples criterios
 */
export async function filterEgresados(filters) {
  let query = supabase.from('egresados').select('*');
  
  if (filters.carrera) {
    query = query.eq('carrera', filters.carrera);
  }
  
  if (filters.generacion) {
    query = query.eq('generacion', filters.generacion);
  }
  
  if (filters.estatus) {
    query = query.eq('estatus', filters.estatus);
  }
  
  if (filters.genero) {
    query = query.eq('genero', filters.genero);
  }
  
  query = query.order('created_at', { ascending: false });
  
  const { data, error } = await query;
  
  if (error) {
    console.error('Error al filtrar egresados:', error);
    return [];
  }
  
  return data;
}

/**
 * Obtener estadísticas del dashboard
 */
export async function getEstadisticas() {
  const { data: egresados, error } = await supabase
    .from('egresados')
    .select('*');
  
  if (error) {
    console.error('Error al obtener estadísticas:', error);
    return null;
  }
  
  // Calcular estadísticas
  const total = egresados.length;
  
  const porCarrera = egresados.reduce((acc, e) => {
    acc[e.carrera] = (acc[e.carrera] || 0) + 1;
    return acc;
  }, {});
  
  const porEstatus = egresados.reduce((acc, e) => {
    acc[e.estatus] = (acc[e.estatus] || 0) + 1;
    return acc;
  }, {});
  
  const porGeneracion = egresados.reduce((acc, e) => {
    acc[e.generacion] = (acc[e.generacion] || 0) + 1;
    return acc;
  }, {});
  
  const porGenero = egresados.reduce((acc, e) => {
    acc[e.genero] = (acc[e.genero] || 0) + 1;
    return acc;
  }, {});
  
  return {
    total,
    porCarrera,
    porEstatus,
    porGeneracion,
    porGenero,
    ultimosRegistros: egresados.slice(0, 5)
  };
}