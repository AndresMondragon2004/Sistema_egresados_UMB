// app/api/auth/login/route.js
import { NextResponse } from 'next/server';
import { verificarCredenciales } from '@/lib/auth';
import { cookies } from 'next/headers';

export async function POST(request) {
  try {
    const { email, password } = await request.json();

    // Validar que vengan los datos
    if (!email || !password) {
      return NextResponse.json(
        { success: false, message: 'Email y contraseña son requeridos' },
        { status: 400 }
      );
    }

    // Verificar credenciales
    const resultado = await verificarCredenciales(email, password);

    if (!resultado.success) {
      return NextResponse.json(
        { success: false, message: resultado.message },
        { status: 401 }
      );
    }

    // Crear sesión (guardamos el ID del usuario en una cookie)
    const cookieStore = await cookies();
    cookieStore.set('session', JSON.stringify({
      userId: resultado.usuario.id,
      email: resultado.usuario.email,
      nombre: resultado.usuario.nombre,
      rol: resultado.usuario.rol
    }), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7 // 7 días
    });

    return NextResponse.json({
      success: true,
      message: 'Inicio de sesión exitoso',
      usuario: resultado.usuario
    });

  } catch (error) {
    console.error('Error en login:', error);
    return NextResponse.json(
      { success: false, message: 'Error en el servidor' },
      { status: 500 }
    );
  }
}