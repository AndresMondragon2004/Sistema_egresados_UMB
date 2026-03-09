// contexts/UserContext.js
'use client';

import { createContext, useContext, useState, useEffect } from 'react';

const UserContext = createContext();

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      const res = await fetch('/api/auth/me');
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Funciones de permisos
  const canDelete = () => {
    if (!user || !user.rol) return false;
    return ['admin', 'coordinador'].includes(user.rol);
  };
  
  const canManageUsers = () => {
    if (!user || !user.rol) return false;
    return user.rol === 'admin';
  };
  
  const canEdit = () => {
    if (!user || !user.rol) return false;
    return ['admin', 'coordinador'].includes(user.rol);
  };
  
  const canCreate = () => {
    if (!user || !user.rol) return false;
    return ['admin', 'coordinador'].includes(user.rol);
  };
  
  const isAdmin = () => {
    if (!user || !user.rol) return false;
    return user.rol === 'admin';
  };
  
  const isCoordinator = () => {
    if (!user || !user.rol) return false;
    return user.rol === 'coordinador';
  };

  return (
    <UserContext.Provider
      value={{
        user,
        loading,
        canDelete,
        canManageUsers,
        canEdit,
        canCreate,
        isAdmin,
        isCoordinator,
        refreshUser: fetchUserData
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within UserProvider');
  }
  return context;
};
