// app/api/usuarios/route.js
import { NextResponse } from 'next/server';
import { getSession } from '@/lib/session';
import { supabase } from '@/lib/supabase';
import bcrypt from 'bcryptjs';

// GET - Listar usuarios (solo admin)
export async function GET() {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ success: false, message: 'No autenticado' }, { status: 401 });
    }

    // Verificar que el usuario actual es admin
    const { data: currentUser } = await supabase
      .from('usuarios')
      .select('rol')
      .eq('id', session.userId)
      .single();

    if (currentUser?.rol !== 'admin') {
      return NextResponse.json({ success: false, message: 'No autorizado' }, { status: 403 });
    }

    // Obtener todos los usuarios
    const { data: usuarios, error } = await supabase
      .from('usuarios')
      .select('id, email, nombre, rol, activo, created_at, ultimo_acceso')
      .order('created_at', { ascending: false });

    if (error) {
      return NextResponse.json({ success: false, message: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, usuarios });
  } catch (error) {
    console.error('Error en GET /api/usuarios:', error);
    return NextResponse.json({ success: false, message: 'Error del servidor' }, { status: 500 });
  }
}

// POST - Crear usuario (solo admin)
export async function POST(request) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ success: false, message: 'No autenticado' }, { status: 401 });
    }

    // Verificar que el usuario actual es admin
    const { data: currentUser } = await supabase
      .from('usuarios')
      .select('rol')
      .eq('id', session.userId)
      .single();

    if (currentUser?.rol !== 'admin') {
      return NextResponse.json({ success: false, message: 'No autorizado' }, { status: 403 });
    }

    const { email, password, nombre, rol } = await request.json();

    // Validar datos
    if (!email || !password || !nombre || !rol) {
      return NextResponse.json({ success: false, message: 'Todos los campos son requeridos' }, { status: 400 });
    }

    if (!['admin', 'coordinador'].includes(rol)) {
      return NextResponse.json({ success: false, message: 'Rol inválido' }, { status: 400 });
    }

    // Verificar si el email ya existe
    const { data: existing } = await supabase
      .from('usuarios')
      .select('id')
      .eq('email', email)
      .single();

    if (existing) {
      return NextResponse.json({ success: false, message: 'El email ya está registrado' }, { status: 400 });
    }

    // Hashear contraseña
    const hashedPassword = await bcrypt.hash(password, 10);

    // Crear usuario
    const { data: newUser, error } = await supabase
      .from('usuarios')
      .insert([{
        email,
        password_hash: hashedPassword,
        nombre,
        rol,
        activo: true
      }])
      .select()
      .single();

    if (error) {
      return NextResponse.json({ success: false, message: error.message }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      message: 'Usuario creado exitosamente',
      usuario: {
        id: newUser.id,
        email: newUser.email,
        nombre: newUser.nombre,
        rol: newUser.rol
      }
    });
  } catch (error) {
    console.error('Error en POST /api/usuarios:', error);
    return NextResponse.json({ success: false, message: 'Error del servidor' }, { status: 500 });
  }
}

// PUT - Actualizar usuario (solo admin)
export async function PUT(request) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ success: false, message: 'No autenticado' }, { status: 401 });
    }

    // Verificar que el usuario actual es admin
    const { data: currentUser } = await supabase
      .from('usuarios')
      .select('rol')
      .eq('id', session.userId)
      .single();

    if (currentUser?.rol !== 'admin') {
      return NextResponse.json({ success: false, message: 'No autorizado' }, { status: 403 });
    }

    const { id, nombre, rol, activo } = await request.json();

    if (!id) {
      return NextResponse.json({ success: false, message: 'ID de usuario requerido' }, { status: 400 });
    }

    const updateData = {};
    if (nombre !== undefined) updateData.nombre = nombre;
    if (rol !== undefined) {
      if (!['admin', 'coordinador'].includes(rol)) {
        return NextResponse.json({ success: false, message: 'Rol inválido' }, { status: 400 });
      }
      updateData.rol = rol;
    }
    if (activo !== undefined) updateData.activo = activo;

    const { error } = await supabase
      .from('usuarios')
      .update(updateData)
      .eq('id', id);

    if (error) {
      return NextResponse.json({ success: false, message: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, message: 'Usuario actualizado exitosamente' });
  } catch (error) {
    console.error('Error en PUT /api/usuarios:', error);
    return NextResponse.json({ success: false, message: 'Error del servidor' }, { status: 500 });
  }
}
