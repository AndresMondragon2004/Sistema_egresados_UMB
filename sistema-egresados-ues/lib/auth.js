// lib/auth.js
import { supabase } from './supabase';
import bcrypt from 'bcryptjs';

/**
 * Verificar credenciales de usuario
 */
export async function verificarCredenciales(email, password) {
  try {
    // Buscar usuario por email
    const { data: usuario, error } = await supabase
      .from('usuarios')
      .select('*')
      .eq('email', email)
      .single();

    if (error || !usuario) {
      return { success: false, message: 'Usuario no encontrado' };
    }

    // Verificar contraseña
    const passwordValida = await bcrypt.compare(password, usuario.password_hash);

    if (!passwordValida) {
      return { success: false, message: 'Contraseña incorrecta' };
    }

    // Verificar que el usuario esté activo
    if (usuario.activo === false) {
      return { success: false, message: 'Usuario desactivado. Contacte al administrador.' };
    }

    // Retornar datos del usuario (sin la contraseña)
    const { password_hash, ...usuarioSinPassword } = usuario;
    
    return { 
      success: true, 
      usuario: usuarioSinPassword,
      message: 'Inicio de sesión exitoso'
    };
  } catch (error) {
    console.error('Error en verificación de credenciales:', error);
    return { success: false, message: 'Error al verificar credenciales' };
  }
}

/**
 * Crear hash de contraseña (útil para crear nuevos usuarios)
 */
export async function hashPassword(password) {
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(password, salt);
}

/**
 * Crear nuevo usuario administrador
 */
export async function crearUsuario(email, password, nombre, rol = 'admin') {
  try {
    // Verificar si el email ya existe
    const { data: existente } = await supabase
      .from('usuarios')
      .select('id')
      .eq('email', email)
      .single();

    if (existente) {
      return { success: false, message: 'El email ya está registrado' };
    }

    // Crear hash de contraseña
    const passwordHash = await hashPassword(password);

    // Insertar nuevo usuario
    const { data, error } = await supabase
      .from('usuarios')
      .insert([{
        email,
        password_hash: passwordHash,
        nombre,
        rol
      }])
      .select()
      .single();

    if (error) {
      console.error('Error al crear usuario:', error);
      return { success: false, message: 'Error al crear usuario' };
    }

    const { password_hash, ...usuarioSinPassword } = data;
    return { success: true, usuario: usuarioSinPassword };
  } catch (error) {
    console.error('Error en creación de usuario:', error);
    return { success: false, message: 'Error al crear usuario' };
  }
}

/**
 * Obtener usuario por ID
 */
export async function obtenerUsuario(id) {
  try {
    const { data, error } = await supabase
      .from('usuarios')
      .select('id, email, nombre, rol, created_at')
      .eq('id', id)
      .single();

    if (error) {
      return null;
    }

    return data;
  } catch (error) {
    console.error('Error al obtener usuario:', error);
    return null;
  }
}