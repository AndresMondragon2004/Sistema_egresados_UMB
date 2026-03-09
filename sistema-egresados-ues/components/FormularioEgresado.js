// components/FormularioEgresado.js
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Save, X, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { CARRERAS, GENERACIONES, ESTATUS, GENEROS } from '@/utils/constants';

export default function FormularioEgresado({ egresado = null, modo = 'crear' }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    matricula: '',
    nombre_completo: '',
    carrera: '',
    generacion: '',
    estatus: '',
    domicilio: '',
    genero: '',
    telefono: '',
    correo_electronico: ''
  });
  const [errores, setErrores] = useState({});

  // Pre-llenar formulario si es modo editar
  useEffect(() => {
    if (egresado && modo === 'editar') {
      setFormData({
        matricula: egresado.matricula || '',
        nombre_completo: egresado.nombre_completo || '',
        carrera: egresado.carrera || '',
        generacion: egresado.generacion || '',
        estatus: egresado.estatus || '',
        domicilio: egresado.domicilio || '',
        genero: egresado.genero || '',
        telefono: egresado.telefono || '',
        correo_electronico: egresado.correo_electronico || ''
      });
    }
  }, [egresado, modo]);

  // Validar un campo específico
  const validarCampo = (nombre, valor) => {
    switch (nombre) {
      case 'matricula':
        if (!/^[0-9]{8}$/.test(valor)) {
          return 'La matrícula debe tener exactamente 8 dígitos numéricos';
        }
        break;
      case 'nombre_completo':
        if (valor.length < 3) {
          return 'El nombre debe tener al menos 3 caracteres';
        }
        break;
      case 'telefono':
        if (!/^[0-9]{10}$/.test(valor)) {
          return 'El teléfono debe tener 10 dígitos';
        }
        break;
      case 'correo_electronico':
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor)) {
          return 'Ingrese un correo electrónico válido';
        }
        break;
      case 'carrera':
      case 'generacion':
      case 'estatus':
      case 'genero':
      case 'domicilio':
        if (!valor || valor.trim() === '') {
          return 'Este campo es requerido';
        }
        break;
    }
    return null;
  };

  // Manejar cambios en los campos
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Limpiar error del campo al escribir
    if (errores[name]) {
      setErrores(prev => {
        const nuevosErrores = { ...prev };
        delete nuevosErrores[name];
        return nuevosErrores;
      });
    }
  };

  // Validar todos los campos
  const validarFormulario = () => {
    const nuevosErrores = {};
    
    Object.keys(formData).forEach(campo => {
      const error = validarCampo(campo, formData[campo]);
      if (error) {
        nuevosErrores[campo] = error;
      }
    });

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  // Manejar envío del formulario
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validar formulario
    if (!validarFormulario()) {
      toast.error('Por favor corrija los errores en el formulario');
      return;
    }

    setLoading(true);

    try {
      const url = modo === 'crear' 
        ? '/api/egresados'
        : `/api/egresados/${egresado.id}`;
      
      const method = modo === 'crear' ? 'POST' : 'PUT';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (data.success) {
        toast.success(data.message);
        router.push('/dashboard/egresados');
        router.refresh();
      } else {
        toast.error(data.message);
        
        // Marcar errores en campos duplicados
        if (data.message.includes('matrícula')) {
          setErrores(prev => ({
            ...prev,
            matricula: data.message
          }));
        }
        if (data.message.includes('correo')) {
          setErrores(prev => ({
            ...prev,
            correo_electronico: data.message
          }));
        }
      }
    } catch (error) {
      console.error('Error al enviar formulario:', error);
      toast.error('Error al procesar la solicitud');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-md p-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Matrícula */}
        <div>
          <label htmlFor="matricula" className="block text-sm font-medium text-gray-700 mb-2">
            Matrícula <span className="text-red-600">*</span>
          </label>
          <input
            type="text"
            id="matricula"
            name="matricula"
            value={formData.matricula}
            onChange={handleChange}
            maxLength={8}
            placeholder="12345678"
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-opacity-50 transition-colors text-gray-900 placeholder-gray-400 ${
              errores.matricula 
                ? 'border-red-500 focus:ring-red-500' 
                : 'border-gray-300 focus:ring-green-500'
            }`}
            style={!errores.matricula ? { borderColor: '#d1d5db' } : {}}
            onFocus={(e) => {
              if (!errores.matricula) {
                e.target.style.borderColor = '#8BC53F';
                e.target.style.boxShadow = '0 0 0 2px rgba(139, 197, 63, 0.2)';
              }
            }}
            onBlur={(e) => {
              if (!errores.matricula) {
                e.target.style.borderColor = '#d1d5db';
                e.target.style.boxShadow = 'none';
              }
            }}
          />
          {errores.matricula && (
            <div className="flex items-center mt-1 text-red-600 text-sm">
              <AlertCircle className="w-4 h-4 mr-1" />
              <span>{errores.matricula}</span>
            </div>
          )}
        </div>

        {/* Nombre Completo */}
        <div>
          <label htmlFor="nombre_completo" className="block text-sm font-medium text-gray-700 mb-2">
            Nombre completo <span className="text-red-600">*</span>
          </label>
          <input
            type="text"
            id="nombre_completo"
            name="nombre_completo"
            value={formData.nombre_completo}
            onChange={handleChange}
            placeholder="Juan Pérez García"
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-opacity-50 transition-colors text-gray-900 placeholder-gray-400 ${
              errores.nombre_completo 
                ? 'border-red-500 focus:ring-red-500' 
                : 'border-gray-300 focus:ring-green-500'
            }`}
            style={!errores.nombre_completo ? { borderColor: '#d1d5db' } : {}}
            onFocus={(e) => {
              if (!errores.nombre_completo) {
                e.target.style.borderColor = '#8BC53F';
                e.target.style.boxShadow = '0 0 0 2px rgba(139, 197, 63, 0.2)';
              }
            }}
            onBlur={(e) => {
              if (!errores.nombre_completo) {
                e.target.style.borderColor = '#d1d5db';
                e.target.style.boxShadow = 'none';
              }
            }}
          />
          {errores.nombre_completo && (
            <div className="flex items-center mt-1 text-red-600 text-sm">
              <AlertCircle className="w-4 h-4 mr-1" />
              <span>{errores.nombre_completo}</span>
            </div>
          )}
        </div>

        {/* Carrera */}
        <div>
          <label htmlFor="carrera" className="block text-sm font-medium text-gray-700 mb-2">
            Carrera <span className="text-red-600">*</span>
          </label>
          <select
            id="carrera"
            name="carrera"
            value={formData.carrera}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-opacity-50 transition-colors text-gray-900 ${
              errores.carrera 
                ? 'border-red-500 focus:ring-red-500' 
                : 'border-gray-300 focus:ring-green-500'
            }`}
            style={!errores.carrera ? { borderColor: '#d1d5db' } : {}}
            onFocus={(e) => {
              if (!errores.carrera) {
                e.target.style.borderColor = '#8BC53F';
                e.target.style.boxShadow = '0 0 0 2px rgba(139, 197, 63, 0.2)';
              }
            }}
            onBlur={(e) => {
              if (!errores.carrera) {
                e.target.style.borderColor = '#d1d5db';
                e.target.style.boxShadow = 'none';
              }
            }}
          >
            <option value="">Seleccione una carrera</option>
            {CARRERAS.map(carrera => (
              <option key={carrera} value={carrera}>{carrera}</option>
            ))}
          </select>
          {errores.carrera && (
            <div className="flex items-center mt-1 text-red-600 text-sm">
              <AlertCircle className="w-4 h-4 mr-1" />
              <span>{errores.carrera}</span>
            </div>
          )}
        </div>

        {/* Generación */}
        <div>
          <label htmlFor="generacion" className="block text-sm font-medium text-gray-700 mb-2">
            Generación <span className="text-red-600">*</span>
          </label>
          <select
            id="generacion"
            name="generacion"
            value={formData.generacion}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-opacity-50 transition-colors text-gray-900 ${
              errores.generacion 
                ? 'border-red-500 focus:ring-red-500' 
                : 'border-gray-300 focus:ring-green-500'
            }`}
            style={!errores.generacion ? { borderColor: '#d1d5db' } : {}}
            onFocus={(e) => {
              if (!errores.generacion) {
                e.target.style.borderColor = '#8BC53F';
                e.target.style.boxShadow = '0 0 0 2px rgba(139, 197, 63, 0.2)';
              }
            }}
            onBlur={(e) => {
              if (!errores.generacion) {
                e.target.style.borderColor = '#d1d5db';
                e.target.style.boxShadow = 'none';
              }
            }}
          >
            <option value="">Seleccione una generación</option>
            {GENERACIONES.map(gen => (
              <option key={gen} value={gen}>{gen}</option>
            ))}
          </select>
          {errores.generacion && (
            <div className="flex items-center mt-1 text-red-600 text-sm">
              <AlertCircle className="w-4 h-4 mr-1" />
              <span>{errores.generacion}</span>
            </div>
          )}
        </div>

        {/* Estatus */}
        <div>
          <label htmlFor="estatus" className="block text-sm font-medium text-gray-700 mb-2">
            Estatus <span className="text-red-600">*</span>
          </label>
          <select
            id="estatus"
            name="estatus"
            value={formData.estatus}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-opacity-50 transition-colors text-gray-900 ${
              errores.estatus 
                ? 'border-red-500 focus:ring-red-500' 
                : 'border-gray-300 focus:ring-green-500'
            }`}
            style={!errores.estatus ? { borderColor: '#d1d5db' } : {}}
            onFocus={(e) => {
              if (!errores.estatus) {
                e.target.style.borderColor = '#8BC53F';
                e.target.style.boxShadow = '0 0 0 2px rgba(139, 197, 63, 0.2)';
              }
            }}
            onBlur={(e) => {
              if (!errores.estatus) {
                e.target.style.borderColor = '#d1d5db';
                e.target.style.boxShadow = 'none';
              }
            }}
          >
            <option value="">Seleccione un estatus</option>
            {ESTATUS.map(est => (
              <option key={est} value={est}>{est}</option>
            ))}
          </select>
          {errores.estatus && (
            <div className="flex items-center mt-1 text-red-600 text-sm">
              <AlertCircle className="w-4 h-4 mr-1" />
              <span>{errores.estatus}</span>
            </div>
          )}
        </div>

        {/* Género */}
        <div>
          <label htmlFor="genero" className="block text-sm font-medium text-gray-700 mb-2">
            Género <span className="text-red-600">*</span>
          </label>
          <select
            id="genero"
            name="genero"
            value={formData.genero}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-opacity-50 transition-colors text-gray-900 ${
              errores.genero 
                ? 'border-red-500 focus:ring-red-500' 
                : 'border-gray-300 focus:ring-green-500'
            }`}
            style={!errores.genero ? { borderColor: '#d1d5db' } : {}}
            onFocus={(e) => {
              if (!errores.genero) {
                e.target.style.borderColor = '#8BC53F';
                e.target.style.boxShadow = '0 0 0 2px rgba(139, 197, 63, 0.2)';
              }
            }}
            onBlur={(e) => {
              if (!errores.genero) {
                e.target.style.borderColor = '#d1d5db';
                e.target.style.boxShadow = 'none';
              }
            }}
          >
            <option value="">Seleccione un género</option>
            {GENEROS.map(gen => (
              <option key={gen} value={gen}>{gen}</option>
            ))}
          </select>
          {errores.genero && (
            <div className="flex items-center mt-1 text-red-600 text-sm">
              <AlertCircle className="w-4 h-4 mr-1" />
              <span>{errores.genero}</span>
            </div>
          )}
        </div>

        {/* Teléfono */}
        <div>
          <label htmlFor="telefono" className="block text-sm font-medium text-gray-700 mb-2">
            Teléfono <span className="text-red-600">*</span>
          </label>
          <input
            type="tel"
            id="telefono"
            name="telefono"
            value={formData.telefono}
            onChange={handleChange}
            maxLength={10}
            placeholder="5512345678"
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-opacity-50 transition-colors text-gray-900 placeholder-gray-400 ${
              errores.telefono 
                ? 'border-red-500 focus:ring-red-500' 
                : 'border-gray-300 focus:ring-green-500'
            }`}
            style={!errores.telefono ? { borderColor: '#d1d5db' } : {}}
            onFocus={(e) => {
              if (!errores.telefono) {
                e.target.style.borderColor = '#8BC53F';
                e.target.style.boxShadow = '0 0 0 2px rgba(139, 197, 63, 0.2)';
              }
            }}
            onBlur={(e) => {
              if (!errores.telefono) {
                e.target.style.borderColor = '#d1d5db';
                e.target.style.boxShadow = 'none';
              }
            }}
          />
          {errores.telefono && (
            <div className="flex items-center mt-1 text-red-600 text-sm">
              <AlertCircle className="w-4 h-4 mr-1" />
              <span>{errores.telefono}</span>
            </div>
          )}
        </div>

        {/* Correo Electrónico */}
        <div>
          <label htmlFor="correo_electronico" className="block text-sm font-medium text-gray-700 mb-2">
            Correo electrónico <span className="text-red-600">*</span>
          </label>
          <input
            type="email"
            id="correo_electronico"
            name="correo_electronico"
            value={formData.correo_electronico}
            onChange={handleChange}
            placeholder="ejemplo@correo.com"
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-opacity-50 transition-colors text-gray-900 placeholder-gray-400 ${
              errores.correo_electronico 
                ? 'border-red-500 focus:ring-red-500' 
                : 'border-gray-300 focus:ring-green-500'
            }`}
            style={!errores.correo_electronico ? { borderColor: '#d1d5db' } : {}}
            onFocus={(e) => {
              if (!errores.correo_electronico) {
                e.target.style.borderColor = '#8BC53F';
                e.target.style.boxShadow = '0 0 0 2px rgba(139, 197, 63, 0.2)';
              }
            }}
            onBlur={(e) => {
              if (!errores.correo_electronico) {
                e.target.style.borderColor = '#d1d5db';
                e.target.style.boxShadow = 'none';
              }
            }}
          />
          {errores.correo_electronico && (
            <div className="flex items-center mt-1 text-red-600 text-sm">
              <AlertCircle className="w-4 h-4 mr-1" />
              <span>{errores.correo_electronico}</span>
            </div>
          )}
        </div>

        {/* Domicilio - Ocupa 2 columnas */}
        <div className="md:col-span-2">
          <label htmlFor="domicilio" className="block text-sm font-medium text-gray-700 mb-2">
            Domicilio <span className="text-red-600">*</span>
          </label>
          <textarea
            id="domicilio"
            name="domicilio"
            value={formData.domicilio}
            onChange={handleChange}
            rows={3}
            placeholder="Calle, número, colonia, ciudad, estado"
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-opacity-50 transition-colors resize-none text-gray-900 placeholder-gray-400 ${
              errores.domicilio 
                ? 'border-red-500 focus:ring-red-500' 
                : 'border-gray-300 focus:ring-green-500'
            }`}
            style={!errores.domicilio ? { borderColor: '#d1d5db' } : {}}
            onFocus={(e) => {
              if (!errores.domicilio) {
                e.target.style.borderColor = '#8BC53F';
                e.target.style.boxShadow = '0 0 0 2px rgba(139, 197, 63, 0.2)';
              }
            }}
            onBlur={(e) => {
              if (!errores.domicilio) {
                e.target.style.borderColor = '#d1d5db';
                e.target.style.boxShadow = 'none';
              }
            }}
          />
          {errores.domicilio && (
            <div className="flex items-center mt-1 text-red-600 text-sm">
              <AlertCircle className="w-4 h-4 mr-1" />
              <span>{errores.domicilio}</span>
            </div>
          )}
        </div>
      </div>

      {/* Botones */}
      <div className="flex justify-end space-x-4 mt-8">
        <button
          type="button"
          onClick={() => router.back()}
          className="flex items-center px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
        >
          <X className="w-5 h-5 mr-2" />
          Cancelar
        </button>
        <button
          type="submit"
          disabled={loading}
          className="flex items-center px-6 py-2 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90"
          style={{ backgroundColor: '#8BC53F' }}
        >
          <Save className="w-5 h-5 mr-2" />
          {loading 
            ? 'Guardando...' 
            : modo === 'crear' 
              ? 'Registrar Egresado' 
              : 'Guardar Cambios'
          }
        </button>
      </div>
    </form>
    </div>
  );
}
