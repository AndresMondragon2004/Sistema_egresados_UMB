// app/dashboard/egresados/editar/[id]/page.js
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import FormularioEgresado from '@/components/FormularioEgresado';
import { supabase } from '@/lib/supabase';

async function getEgresado(id) {
  try {
    const { data, error } = await supabase
      .from('egresados')
      .select('*')
      .eq('id', id)
      .single();

    if (error || !data) {
      console.error('Error al obtener egresado:', error);
      return null;
    }

    return data;
  } catch (error) {
    console.error('Error al obtener egresado:', error);
    return null;
  }
}

export default async function EditarEgresadoPage({ params }) {
  const { id } = await params;
  const egresado = await getEgresado(id);


  // Si no existe el egresado
  if (!egresado) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Egresado no encontrado
          </h2>
          <p className="text-gray-600 mb-6">
            El egresado que buscas no existe o ha sido eliminado
          </p>
          <Link
            href="/dashboard/egresados"
            className="inline-flex items-center px-6 py-3 text-white rounded-lg transition-colors hover:opacity-90 shadow-md"
            style={{ backgroundColor: '#8BC53F' }}
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Volver a la lista
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Link para volver al detalle */}
      <Link
        href={`/dashboard/egresados/${egresado.id}`}
        className="inline-flex items-center text-gray-600 hover:text-gray-900 transition-colors"
      >
        <ArrowLeft className="w-5 h-5 mr-2" />
        Volver al detalle
      </Link>

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Editar egresado
        </h1>
        <p className="text-gray-600 mt-1">
          Modifique la información del egresado <span className="font-semibold">{egresado.nombre_completo}</span>
        </p>
      </div>

      {/* Formulario */}
      <FormularioEgresado egresado={egresado} modo="editar" />
    </div>
  );
}
