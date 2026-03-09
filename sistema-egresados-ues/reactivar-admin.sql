-- Script de emergencia para reactivar admin
-- Ejecutar INMEDIATAMENTE en Supabase SQL Editor

-- Reactivar al admin principal
UPDATE usuarios 
SET activo = true 
WHERE email = 'admin@umb.edu.mx';

-- Verificar que se reactivó
SELECT id, email, nombre, rol, activo 
FROM usuarios 
WHERE email = 'admin@umb.edu.mx';
