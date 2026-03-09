// app/dashboard/egresados/nuevo/page.js
import FormularioEgresado from '@/components/FormularioEgresado';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function NuevoEgresadoPage() {
  return (
    <div className="space-y-6">
      {/* Link para volver */}
      <Link
        href="/dashboard/egresados"
        className="inline-flex items-center text-gray-600 hover:text-gray-900 transition-colors"
      >
        <ArrowLeft className="w-5 h-5 mr-2" />
        Volver a la lista
      </Link>

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Registrar nuevo egresado
        </h1>
        <p className="text-gray-600 mt-1">
          Complete el formulario con la información del egresado
        </p>
      </div>

      {/* Formulario */}
      <FormularioEgresado modo="crear" />
    </div>
  );
}
