// app/api/egresados/route.js
import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

/**
 * GET /api/egresados
 * Obtener todos los egresados con filtros opcionales
 */
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const busqueda = searchParams.get('busqueda');
    const carrera = searchParams.get('carrera');
    const generacion = searchParams.get('generacion');
    const estatus = searchParams.get('estatus');
    const genero = searchParams.get('genero');

    // Iniciar query
    let query = supabase.from('egresados').select('*', { count: 'exact' });

    // Aplicar búsqueda por texto
    if (busqueda) {
      query = query.or(`matricula.ilike.%${busqueda}%,nombre_completo.ilike.%${busqueda}%,correo_electronico.ilike.%${busqueda}%`);
    }

    // Aplicar filtros específicos
    if (carrera) {
      query = query.eq('carrera', carrera);
    }
    if (generacion) {
      query = query.eq('generacion', generacion);
    }
    if (estatus) {
      query = query.eq('estatus', estatus);
    }
    if (genero) {
      query = query.eq('genero', genero);
    }

    // Ordenar por fecha de creación descendente
    query = query.order('created_at', { ascending: false });

    // Ejecutar query
    const { data, error, count } = await query;

    if (error) {
      console.error('Error al obtener egresados:', error);
      return NextResponse.json(
        { success: false, message: 'Error al obtener egresados' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      data: data || [],
      total: count || 0
    });

  } catch (error) {
    console.error('Error en GET /api/egresados:', error);
    return NextResponse.json(
      { success: false, message: 'Error en el servidor' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/egresados
 * Crear nuevo egresado
 */
export async function POST(request) {
  try {
    const body = await request.json();

    // Validar campos requeridos
    const camposRequeridos = [
      'matricula',
      'nombre_completo',
      'carrera',
      'generacion',
      'estatus',
      'domicilio',
      'genero',
      'telefono',
      'correo_electronico'
    ];

    const camposFaltantes = camposRequeridos.filter(campo => !body[campo]);

    if (camposFaltantes.length > 0) {
      return NextResponse.json(
        {
          success: false,
          message: `Campos requeridos faltantes: ${camposFaltantes.join(', ')}`
        },
        { status: 400 }
      );
    }

    // Validar formato de matrícula (8 dígitos numéricos)
    const matriculaRegex = /^[0-9]{8}$/;
    if (!matriculaRegex.test(body.matricula)) {
      return NextResponse.json(
        {
          success: false,
          message: 'La matrícula debe tener exactamente 8 dígitos numéricos'
        },
        { status: 400 }
      );
    }

    // Validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.correo_electronico)) {
      return NextResponse.json(
        {
          success: false,
          message: 'El correo electrónico no tiene un formato válido'
        },
        { status: 400 }
      );
    }

    // Verificar que la matrícula no exista
    const { data: matriculaExistente } = await supabase
      .from('egresados')
      .select('id')
      .eq('matricula', body.matricula)
      .single();

    if (matriculaExistente) {
      return NextResponse.json(
        {
          success: false,
          message: 'Ya existe un egresado con esta matrícula'
        },
        { status: 400 }
      );
    }

    // Verificar que el email no exista
    const { data: emailExistente } = await supabase
      .from('egresados')
      .select('id')
      .eq('correo_electronico', body.correo_electronico)
      .single();

    if (emailExistente) {
      return NextResponse.json(
        {
          success: false,
          message: 'Ya existe un egresado con este correo electrónico'
        },
        { status: 400 }
      );
    }

    // Insertar nuevo egresado
    const { data, error } = await supabase
      .from('egresados')
      .insert([body])
      .select()
      .single();

    if (error) {
      console.error('Error al crear egresado:', error);
      return NextResponse.json(
        { success: false, message: 'Error al crear el egresado' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Egresado registrado exitosamente',
        data
      },
      { status: 201 }
    );

  } catch (error) {
    console.error('Error en POST /api/egresados:', error);
    return NextResponse.json(
      { success: false, message: 'Error en el servidor' },
      { status: 500 }
    );
  }
}
