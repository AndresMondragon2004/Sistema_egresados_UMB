// app/page.js
'use client';

import Link from 'next/link';
import { GraduationCap, Users, TrendingUp, Award } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen" style={{background: 'linear-gradient(to bottom right, #f0fdf4, #dcfce7)'}}>
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <img src="/logo-colibri.png" alt="Logo" className="w-20 h-20 object-contain" />
              <div>
                <h1 className="text-2xl font-bold" style={{color: '#1F1F1F'}}>
                  Seguimiento de egresados UMB
                </h1>
                <p className="text-sm text-gray-600">
                  UMB San José del Rincón
                </p>
              </div>
            </div>
            <Link
              href="/login"
              className="px-6 py-2 text-white rounded-lg transition-colors font-medium hover:opacity-90"
              style={{backgroundColor: '#8BC53F'}}
            >
              Iniciar sesión
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4" style={{color: '#1F1F1F'}}>
            Control y seguimiento de egresados
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Plataforma integral para el registro, seguimiento y análisis
            de los egresados de la Universidad Mexiquense del Bicentenario
          </p>
        </div>

        {/* Características */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{backgroundColor: '#E8F5E9'}}>
              <Users className="w-8 h-8" style={{color: '#8BC53F'}} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Gestión completa
            </h3>
            <p className="text-gray-600">
              Registra y administra toda la información de los egresados
              de manera organizada y eficiente.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
              <TrendingUp className="w-8 h-8 text-green-700" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Estadísticas en tiempo real
            </h3>
            <p className="text-gray-600">
              Visualiza datos y tendencias sobre el desempeño y situación
              laboral de los egresados.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{backgroundColor: '#FFF8E1'}}>
              <Award className="w-8 h-8" style={{color: '#FDB913'}} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Seguimiento académico
            </h3>
            <p className="text-gray-600">
              Monitorea el estatus de cada egresado desde que termina
              hasta su titulación.
            </p>
          </div>
        </div>

        {/* Carreras */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Programas educativos
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="border-l-4 pl-4" style={{borderColor: '#8BC53F'}}>
              <h4 className="font-bold text-gray-900 mb-1">
                Ingeniería en Innovación Agrícola Sustentable
              </h4>
              <p className="text-sm text-gray-600">
                Desarrollo de tecnologías para la agricultura sustentable
              </p>
            </div>
            <div className="border-l-4 pl-4" style={{borderColor: '#8BC53F'}}>
              <h4 className="font-bold text-gray-900 mb-1">
                Ingeniería en Sistemas Computacionales
              </h4>
              <p className="text-sm text-gray-600">
                Formación en desarrollo de software y tecnologías de información
              </p>
            </div>
            <div className="border-l-4 pl-4" style={{borderColor: '#8BC53F'}}>
              <h4 className="font-bold text-gray-900 mb-1">
                Licenciatura en Contaduría
              </h4>
              <p className="text-sm text-gray-600">
                Profesionales en contabilidad, finanzas y auditoría
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-white rounded-2xl shadow-xl p-12 text-center mt-16">
          <h3 className="text-3xl font-bold mb-4" style={{color: '#1F1F1F'}}>
            ¿Listo para comenzar?
          </h3>
          <p className="text-gray-700 mb-8 max-w-2xl mx-auto">
            Accede al sistema para gestionar la información de los egresados
            y generar reportes estadísticos detallados.
          </p>
          <Link
            href="/login"
            className="inline-block px-8 py-4 text-white rounded-lg text-lg font-medium transition-colors hover:opacity-90 shadow-lg"
            style={{backgroundColor: '#8BC53F'}}
          >
            Acceder al sistema
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600">
            <p className="mb-2">
              Universidad Mexiquense del Bicentenario
            </p>
            <p className="text-sm">
              San José del Rincón, Estado de México
            </p>
            <p className="text-sm mt-4">
              © 2026 UMB. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}