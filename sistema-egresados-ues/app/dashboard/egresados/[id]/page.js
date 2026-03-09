// app/dashboard/egresados/[id]/page.js
import Link from "next/link";
import {
  ArrowLeft,
  Pencil,
  User,
  GraduationCap,
  MapPin,
  Phone,
  Mail,
  Calendar,
} from "lucide-react";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import EliminarButton from "./EliminarButton";
import { supabase } from "@/lib/supabase";

async function getEgresado(id) {
  try {
    const { data, error } = await supabase
      .from("egresados")
      .select("*")
      .eq("id", id)
      .single();

    if (error || !data) {
      console.error("Error al obtener egresado:", error);
      return null;
    }

    return data;
  } catch (error) {
    console.error("Error al obtener egresado:", error);
    return null;
  }
}

function getBadgeColor(estatus) {
  switch (estatus) {
    case "Titulado":
      return "bg-green-100 text-green-800 border-green-200";
    case "Egresado":
      return "bg-blue-100 text-blue-800 border-blue-200";
    case "En seguimiento":
      return "bg-yellow-100 text-yellow-800 border-yellow-200";
    default:
      return "bg-gray-100 text-gray-800 border-gray-200";
  }
}

export default async function DetalleEgresadoPage({ params }) {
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
            style={{ backgroundColor: "#8BC53F" }}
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
      {/* Link para volver */}
      <Link
        href="/dashboard/egresados"
        className="inline-flex items-center text-gray-600 hover:text-gray-900 transition-colors"
      >
        <ArrowLeft className="w-5 h-5 mr-2" />
        Volver a la lista
      </Link>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            {egresado.nombre_completo}
          </h1>
          <p className="text-gray-600 mt-1">
            Matrícula:{" "}
            <span className="font-semibold">{egresado.matricula}</span>
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href={`/dashboard/egresados/editar/${egresado.id}`}
            className="inline-flex items-center px-6 py-3 text-white rounded-lg transition-colors hover:opacity-90 shadow-md"
            style={{ backgroundColor: "#8BC53F" }}
          >
            <Pencil className="w-5 h-5 mr-2" />
            Editar
          </Link>
          <EliminarButton egresado={egresado} />
        </div>
      </div>

      {/* Layout de 3 columnas */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Columna principal */}
        <div className="lg:col-span-2 space-y-6">
          {/* Card Información Académica */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 flex items-center mb-4">
              <GraduationCap
                className="w-6 h-6 mr-2"
                style={{ color: "#8BC53F" }}
              />
              Información académica
            </h2>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-600">
                  Carrera
                </label>
                <p className="text-gray-900 mt-1">{egresado.carrera}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">
                  Generación
                </label>
                <p className="text-gray-900 mt-1">{egresado.generacion}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">
                  Estatus
                </label>
                <div className="mt-1">
                  <span
                    className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full border ${getBadgeColor(
                      egresado.estatus
                    )}`}
                  >
                    {egresado.estatus}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Card Información Personal */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 flex items-center mb-4">
              <User className="w-6 h-6 mr-2" style={{ color: "#8BC53F" }} />
              Información personal
            </h2>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-600">
                  Género
                </label>
                <p className="text-gray-900 mt-1">{egresado.genero}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600 flex items-center">
                  <MapPin className="w-4 h-4 mr-1" />
                  Domicilio
                </label>
                <p className="text-gray-900 mt-1 bg-gray-50 p-3 rounded-lg">
                  {egresado.domicilio}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Columna lateral */}
        <div className="space-y-6">
          {/* Card Información de Contacto */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">
              Información de contacto
            </h2>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-600 flex items-center mb-1">
                  <Phone className="w-4 h-4 mr-1" />
                  Teléfono
                </label>
                <a
                  href={`tel:${egresado.telefono}`}
                  className="text-gray-900 hover:underline"
                  style={{ color: "#8BC53F" }}
                >
                  {egresado.telefono}
                </a>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600 flex items-center mb-1">
                  <Mail className="w-4 h-4 mr-1" />
                  Correo electrónico
                </label>
                <a
                  href={`mailto:${egresado.correo_electronico}`}
                  className="text-gray-900 hover:underline break-all"
                  style={{ color: "#8BC53F" }}
                >
                  {egresado.correo_electronico}
                </a>
              </div>
            </div>
          </div>

          {/* Card Información del Registro */}
          <div className="bg-gray-50 rounded-xl shadow-md p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">
              Información del registro
            </h2>
            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium text-gray-600 flex items-center mb-1">
                  <Calendar className="w-4 h-4 mr-1" />
                  Registrado
                </label>
                <p className="text-gray-900 text-sm">
                  {format(
                    new Date(egresado.created_at),
                    "d 'de' MMMM 'de' yyyy",
                    { locale: es }
                  )}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600 flex items-center mb-1">
                  <Calendar className="w-4 h-4 mr-1" />
                  Última actualización
                </label>
                <p className="text-gray-900 text-sm">
                  {format(
                    new Date(egresado.updated_at),
                    "d 'de' MMMM 'de' yyyy",
                    { locale: es }
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
