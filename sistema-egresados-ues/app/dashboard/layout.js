// app/dashboard/layout.js
import { Toaster } from 'react-hot-toast';
import Navbar from '@/components/Navbar';
import { getCurrentUser } from '@/lib/session';
import { redirect } from 'next/navigation';
import { UserProvider } from '@/contexts/UserContext';

export default async function DashboardLayout({ children }) {
  // Verificar si hay sesión
  const usuario = await getCurrentUser();

  if (!usuario) {
    redirect('/login');
  }

  return (
    <UserProvider>
      <div className="min-h-screen bg-gray-50">
        <Toaster position="top-right" />
        <Navbar usuario={usuario} />
        
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-200 mt-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <p className="text-center text-sm text-gray-600">
              © 2026 Universidad Mexiquense del Bicentenario - UMB San José del Rincón
            </p>
          </div>
        </footer>
      </div>
    </UserProvider>
  );
}