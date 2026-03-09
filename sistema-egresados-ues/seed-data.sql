-- seed-data.sql
-- Script para insertar datos de prueba en la tabla egresados
-- Universidad Mexiquense del Bicentenario - San José del Rincón

-- Insertar 10 egresados de prueba con datos variados
INSERT INTO egresados (
  matricula, 
  nombre_completo, 
  carrera, 
  generacion, 
  estatus, 
  domicilio, 
  genero, 
  telefono, 
  correo_electronico
) VALUES
  -- ISC - Titulados (2)
  (
    '20180001',
    'María Guadalupe Hernández López',
    'Ingeniería en Sistemas Computacionales',
    '2018-2023',
    'Titulado',
    'Calle Hidalgo #45, Col. Centro, San José del Rincón',
    'Femenino',
    '5571234567',
    'maria.hernandez@umb.edu.mx'
  ),
  (
    '20170002',
    'José Luis Ramírez García',
    'Ingeniería en Sistemas Computacionales',
    '2017-2022',
    'Titulado',
    'Av. Juárez #123, Col. La Esperanza, San José del Rincón',
    'Masculino',
    '5582345678',
    'jose.ramirez@umb.edu.mx'
  ),
  
  -- ISC - Egresado (1)
  (
    '20190003',
    'Ana Patricia Sánchez Flores',
    'Ingeniería en Sistemas Computacionales',
    '2019-2024',
    'Egresado',
    'Calle Morelos #67, Col. Lomas del Rincón, San José del Rincón',
    'Femenino',
    '5593456789',
    'ana.sanchez@umb.edu.mx'
  ),
  
  -- ISC - En seguimiento (1)
  (
    '20200004',
    'Carlos Alberto Martínez Pérez',
    'Ingeniería en Sistemas Computacionales',
    '2020-2025',
    'En seguimiento',
    'Calle Independencia #89, Col. San Antonio, San José del Rincón',
    'Masculino',
    '5504567890',
    'carlos.martinez@umb.edu.mx'
  ),
  
  -- Contaduría - Titulado (1)
  (
    '20180005',
    'Laura Elena González Rodríguez',
    'Licenciatura en Contaduría',
    '2018-2023',
    'Titulado',
    'Av. Revolución #234, Col. El Progreso, San José del Rincón',
    'Femenino',
    '5515678901',
    'laura.gonzalez@umb.edu.mx'
  ),
  
  -- Contaduría - Egresados (2)
  (
    '20190006',
    'Miguel Ángel Torres Jiménez',
    'Licenciatura en Contaduría',
    '2019-2024',
    'Egresado',
    'Calle Allende #56, Col. Vista Hermosa, San José del Rincón',
    'Masculino',
    '5526789012',
    'miguel.torres@umb.edu.mx'
  ),
  (
    '20180007',
    'Rosa María Díaz Mendoza',
    'Licenciatura en Contaduría',
    '2018-2023',
    'Egresado',
    'Calle 5 de Mayo #78, Col. Benito Juárez, San José del Rincón',
    'Femenino',
    '5537890123',
    'rosa.diaz@umb.edu.mx'
  ),
  
  -- Agrícola - Titulados (2)
  (
    '20170008',
    'Francisco Javier López Morales',
    'Ingeniería en Innovación Agrícola Sustentable',
    '2017-2022',
    'Titulado',
    'Camino Real #12, Col. El Llano, San José del Rincón',
    'Masculino',
    '5548901234',
    'francisco.lopez@umb.edu.mx'
  ),
  (
    '20180009',
    'Gabriela Alejandra Cruz Vargas',
    'Ingeniería en Innovación Agrícola Sustentable',
    '2018-2023',
    'Titulado',
    'Calle del Campo #34, Col. La Ladera, San José del Rincón',
    'Femenino',
    '5559012345',
    'gabriela.cruz@umb.edu.mx'
  ),
  
  -- Agrícola - En seguimiento (1)
  (
    '20200010',
    'Roberto Carlos Reyes Ortiz',
    'Ingeniería en Innovación Agrícola Sustentable',
    '2020-2025',
    'En seguimiento',
    'Av. del Bosque #90, Col. Los Pinos, San José del Rincón',
    'Masculino',
    '5560123456',
    'roberto.reyes@umb.edu.mx'
  );

-- Verificar los registros insertados
SELECT COUNT(*) as total_egresados FROM egresados;

-- Ver distribución por carrera
SELECT carrera, COUNT(*) as cantidad 
FROM egresados 
GROUP BY carrera 
ORDER BY cantidad DESC;

-- Ver distribución por estatus
SELECT estatus, COUNT(*) as cantidad 
FROM egresados 
GROUP BY estatus 
ORDER BY cantidad DESC;
