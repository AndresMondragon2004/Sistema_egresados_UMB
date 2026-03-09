// app/api/egresados/[id]/route.js
import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

/**
 * GET /api/egresados/[id]
 * Obtener un egresado por ID
 */
export async function GET(request, { params }) {
  try {
    const { id } = await params;


    const { data, error } = await supabase
      .from('egresados')
      .select('*')
      .eq('id', id)
      .single();

    if (error || !data) {
      return NextResponse.json(
        { success: false, message: 'Egresado no encontrado' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data
    });

  } catch (error) {
    console.error('Error en GET /api/egresados/[id]:', error);
    return NextResponse.json(
      { success: false, message: 'Error en el servidor' },
      { status: 500 }
    );
  }
}

/**
 * PUT /api/egresados/[id]
 * Actualizar un egresado
 */
export async function PUT(request, { params }) {
  try {
    const { id } = await params;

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

    // Verificar que la matrícula no exista en otro registro
    const { data: matriculaExistente } = await supabase
      .from('egresados')
      .select('id')
      .eq('matricula', body.matricula)
      .neq('id', id)
      .single();

    if (matriculaExistente) {
      return NextResponse.json(
        {
          success: false,
          message: 'Ya existe otro egresado con esta matrícula'
        },
        { status: 400 }
      );
    }

    // Verificar que el email no exista en otro registro
    const { data: emailExistente } = await supabase
      .from('egresados')
      .select('id')
      .eq('correo_electronico', body.correo_electronico)
      .neq('id', id)
      .single();

    if (emailExistente) {
      return NextResponse.json(
        {
          success: false,
          message: 'Ya existe otro egresado con este correo electrónico'
        },
        { status: 400 }
      );
    }

    // Actualizar egresado
    const { data, error } = await supabase
      .from('egresados')
      .update(body)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Error al actualizar egresado:', error);
      return NextResponse.json(
        { success: false, message: 'Error al actualizar el egresado' },
        { status: 500 }
      );
    }

    if (!data) {
      return NextResponse.json(
        { success: false, message: 'Egresado no encontrado' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Egresado actualizado exitosamente',
      data
    });

  } catch (error) {
    console.error('Error en PUT /api/egresados/[id]:', error);
    return NextResponse.json(
      { success: false, message: 'Error en el servidor' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/egresados/[id]
 * Eliminar un egresado
 */
export async function DELETE(request, { params }) {
  try {
    const { id } = await params;


    // Verificar que el egresado existe
    const { data: egresadoExistente } = await supabase
      .from('egresados')
      .select('id')
      .eq('id', id)
      .single();

    if (!egresadoExistente) {
      return NextResponse.json(
        { success: false, message: 'Egresado no encontrado' },
        { status: 404 }
      );
    }

    // Eliminar egresado
    const { error } = await supabase
      .from('egresados')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error al eliminar egresado:', error);
      return NextResponse.json(
        { success: false, message: 'Error al eliminar el egresado' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Egresado eliminado exitosamente'
    });

  } catch (error) {
    console.error('Error en DELETE /api/egresados/[id]:', error);
    return NextResponse.json(
      { success: false, message: 'Error en el servidor' },
      { status: 500 }
    );
  }
}
