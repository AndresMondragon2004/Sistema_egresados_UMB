// lib/session.js
import { cookies } from 'next/headers';

/**
 * Obtener la sesión actual del usuario
 */
export async function getSession() {
  try {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get('session');

    if (!sessionCookie) {
      return null;
    }

    const session = JSON.parse(sessionCookie.value);
    return session;
  } catch (error) {
    console.error('Error al obtener sesión:', error);
    return null;
  }
}

/**
 * Verificar si el usuario está autenticado
 */
export async function isAuthenticated() {
  const session = await getSession();
  return session !== null;
}

/**
 * Obtener el usuario actual de la sesión
 */
export async function getCurrentUser() {
  return await getSession();
}