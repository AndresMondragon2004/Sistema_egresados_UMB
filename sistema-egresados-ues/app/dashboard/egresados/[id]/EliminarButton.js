// app/dashboard/egresados/[id]/EliminarButton.js
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Trash2 } from 'lucide-react';
import ModalEliminar from '@/components/ModalEliminar';
import toast from 'react-hot-toast';

export default function EliminarButton({ egresado }) {
  const router = useRouter();
  const [modalEliminar, setModalEliminar] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleEliminar = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/egresados/${egresado.id}`, {
        method: 'DELETE'
      });

      const data = await response.json();

      if (data.success) {
        toast.success(data.message);
        router.push('/dashboard/egresados');
        router.refresh();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error('Error al eliminar egresado:', error);
      toast.error('Error al eliminar el egresado');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setModalEliminar(true)}
        className="inline-flex items-center px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors shadow-md"
      >
        <Trash2 className="w-5 h-5 mr-2" />
        Eliminar
      </button>

      <ModalEliminar
        isOpen={modalEliminar}
        onClose={() => setModalEliminar(false)}
        onConfirm={handleEliminar}
        egresado={egresado}
        loading={loading}
      />
    </>
  );
}
