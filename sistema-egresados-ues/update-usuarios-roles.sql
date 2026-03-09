-- Script para actualizar tabla usuarios y agregar roles
-- Ejecutar en Supabase SQL Editor

-- 1. Agregar columnas necesarias si no existen
ALTER TABLE usuarios ADD COLUMN IF NOT EXISTS password_hash VARCHAR(255);
ALTER TABLE usuarios ADD COLUMN IF NOT EXISTS rol VARCHAR(20) DEFAULT 'coordinador';
ALTER TABLE usuarios ADD COLUMN IF NOT EXISTS activo BOOLEAN DEFAULT true;
ALTER TABLE usuarios ADD COLUMN IF NOT EXISTS ultimo_acceso TIMESTAMP;

-- 2. Actualizar usuario admin existente
UPDATE usuarios 
SET rol = 'admin', activo = true
WHERE email = 'admin@umb.edu.mx';

-- 3. Verificar usuarios
SELECT id, email, nombre, rol, activo, created_at 
FROM usuarios 
ORDER BY created_at;

-- NOTA: Para crear el usuario coordinador, hazlo desde la interfaz web
-- en Dashboard -> Usuarios -> Nuevo usuario
-- O espera a que el admin lo cree desde la aplicación

