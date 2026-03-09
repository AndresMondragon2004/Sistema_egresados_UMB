// components/Navbar.js
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { 
  GraduationCap, 
  LayoutDashboard, 
  Users, 
  BarChart3, 
  LogOut,
  Menu,
  X
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useUser } from '@/contexts/UserContext';

export default function Navbar({ usuario }) {
  const router = useRouter();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { canManageUsers } = useUser();

  const handleLogout = async () => {
    try {
      const response = await fetch('/api/auth/logout', {
        method: 'POST'
      });

      if (response.ok) {
        toast.success('Sesión cerrada exitosamente');
        router.push('/login');
      }
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
      toast.error('Error al cerrar sesión');
    }
  };

  const menuItems = [
    {
      href: '/dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard
    },
    {
      href: '/dashboard/egresados',
      label: 'Egresados',
      icon: Users
    },
    {
      href: '/dashboard/estadisticas',
      label: 'Estadísticas',
      icon: BarChart3
    },
    ...(canManageUsers() ? [{
      href: '/dashboard/usuarios',
      label: 'Usuarios',
      icon: Users
    }] : [])
  ];

  const isActive = (href) => {
    if (href === '/dashboard') {
      return pathname === '/dashboard';
    }
    return pathname.startsWith(href);
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          {/* Logo */}
          <Link href="/dashboard" className="flex items-center space-x-2">
            <img src="/logo-colibri.png" alt="Logo" className="w-20 h-20 object-contain" />
            <div>
              <h1 className="text-xl font-bold" style={{color: '#1F1F1F'}}>
                Seguimiento de egresados UMB
              </h1>
              <p className="text-xs text-gray-600">UMB San José</p>
            </div>
          </Link>

          {/* Menu Desktop */}
          <div className="hidden md:flex items-center space-x-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                    isActive(item.href)
                      ? 'font-medium'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                  style={isActive(item.href) ? {
                    backgroundColor: '#E8F5E9',
                    color: '#8BC53F'
                  } : {}}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Usuario y Logout */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="text-right">
              <p className="text-sm font-medium text-gray-900">
                {usuario?.nombre || 'Usuario'}
              </p>
              <p className="text-xs text-gray-600">{usuario?.rol || 'Admin'}</p>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <span>Salir</span>
            </button>
          </div>

          {/* Botón menú móvil */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-700 hover:bg-gray-100 rounded-lg"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Menú móvil */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <div className="px-4 py-3 space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive(item.href)
                      ? 'font-medium'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                  style={isActive(item.href) ? {
                    backgroundColor: '#E8F5E9',
                    color: '#8BC53F'
                  } : {}}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleLogout();
              }}
              className="w-full flex items-center space-x-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <span>Cerrar Sesión</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}