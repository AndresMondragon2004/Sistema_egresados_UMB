# Guía de Pruebas - Sistema de Egresados UMB

Instrucciones paso a paso para probar todas las funcionalidades del sistema CRUD de egresados.

---

## 📋 Requisitos Previos

Antes de comenzar las pruebas, asegúrate de tener:

- ✅ Servidor Next.js corriendo en **http://localhost:3000**
- ✅ Base de datos Supabase configurada y conectada
- ✅ Sesión iniciada en el sistema (usuario admin)
- ✅ Tabla `egresados` creada en Supabase

---

## 🧪 Pruebas del CRUD

### 1. CREATE - Crear Egresado

**Objetivo:** Verificar que se puede crear un nuevo egresado correctamente.

**Pasos:**

1. Navegar a **http://localhost:3000/dashboard/egresados**
2. Click en el botón **"Registrar Nuevo"** (verde, esquina superior derecha)
3. Llenar el formulario con los siguientes datos de prueba:
   ```
   Matrícula: 12345678
   Nombre Completo: Juan Pérez García
   Carrera: Ingeniería en Sistemas Computacionales
   Generación: 2019-2024
   Estatus: Titulado
   Domicilio: Calle Principal #123, Col. Centro
   Género: Masculino
   Teléfono: 5512345678
   Email: juan.perez@umb.edu.mx
   ```
4. Click en **"Registrar Egresado"**

**Resultado Esperado:**

- ✅ Notificación toast verde: "Egresado registrado exitosamente"
- ✅ Redirección automática a la lista de egresados
- ✅ El nuevo egresado aparece en la tabla

---

### 2. READ - Ver Lista de Egresados

**Objetivo:** Verificar que la lista muestra todos los egresados correctamente.

**Pasos:**

1. Estar en **http://localhost:3000/dashboard/egresados**
2. Verificar que el egresado creado aparece en la tabla
3. Observar los datos mostrados: matrícula, nombre, carrera, generación, estatus

**Resultado Esperado:**

- ✅ Tabla muestra todos los campos correctamente
- ✅ Badge de estatus tiene color correcto (verde para "Titulado")
- ✅ Contador muestra "Mostrando 1 de 1 egresados"

---

### 3. READ - Búsqueda en Tiempo Real

**Objetivo:** Verificar que la búsqueda funciona correctamente.

**Pasos:**

1. En la barra de búsqueda, escribir **"Juan"**
2. Observar que los resultados se filtran automáticamente
3. Borrar la búsqueda y escribir **"12345678"** (matrícula)
4. Escribir **"juan.perez"** (parte del email)

**Resultado Esperado:**

- ✅ Búsqueda funciona en tiempo real (sin necesidad de presionar Enter)
- ✅ Filtra por nombre, matrícula y email
- ✅ Contador se actualiza: "Mostrando X de Y egresados"

---

### 4. READ - Filtros Avanzados

**Objetivo:** Verificar que los filtros funcionan correctamente.

**Pasos:**

1. Click en el botón **"Filtros"**
2. Seleccionar **Carrera:** "Ingeniería en Sistemas Computacionales"
3. Observar resultados filtrados
4. Seleccionar **Generación:** "2019-2024"
5. Seleccionar **Estatus:** "Titulado"
6. Click en **"Limpiar"**

**Resultado Esperado:**

- ✅ Panel de filtros se despliega/oculta
- ✅ Filtros se aplican automáticamente
- ✅ Badge muestra número de filtros activos
- ✅ Botón "Limpiar" resetea todos los filtros
- ✅ Búsqueda y filtros se pueden combinar

---

### 5. READ - Ver Detalle de Egresado

**Objetivo:** Verificar que la vista de detalle muestra toda la información.

**Pasos:**

1. En la lista, click en el ícono de **ojo (👁️)** del egresado
2. Verificar que se muestran todas las secciones:
   - Información Académica
   - Información Personal
   - Información de Contacto
   - Información del Registro
3. Verificar formato de fechas en español

**Resultado Esperado:**

- ✅ Redirección a `/dashboard/egresados/[id]`
- ✅ Todos los datos se muestran correctamente
- ✅ Fechas en formato: "20 de diciembre de 2024"
- ✅ Email y teléfono son links clickeables
- ✅ Badge de estatus con color correcto

---

### 6. UPDATE - Editar Egresado

**Objetivo:** Verificar que se puede editar un egresado existente.

**Pasos:**

1. Desde la vista de detalle, click en **"Editar"**
2. Cambiar los siguientes campos:
   ```
   Teléfono: 5599887766
   Domicilio: Av. Universidad #456, Col. Universitaria
   ```
3. Click en **"Guardar Cambios"**

**Resultado Esperado:**

- ✅ Formulario pre-llenado con datos actuales
- ✅ Link "Volver al detalle" funciona
- ✅ Notificación toast: "Egresado actualizado exitosamente"
- ✅ Redirección a lista de egresados
- ✅ Cambios reflejados en la vista de detalle

---

### 7. DELETE - Eliminar Egresado

**Objetivo:** Verificar que se puede eliminar un egresado con confirmación.

**Pasos:**

1. Desde la lista, click en el ícono de **basura (🗑️)** del egresado
2. Verificar que aparece el modal de confirmación
3. Leer la información mostrada en el modal
4. Click en **"Eliminar"**

**Resultado Esperado:**

- ✅ Modal muestra datos del egresado a eliminar
- ✅ Advertencia: "⚠️ Esta acción no se puede deshacer"
- ✅ Notificación toast: "Egresado eliminado exitosamente"
- ✅ El egresado desaparece de la lista
- ✅ Lista se actualiza automáticamente

**Alternativa:** También se puede eliminar desde la vista de detalle.

---

### 8. Validaciones del Formulario

**Objetivo:** Verificar que las validaciones funcionan correctamente.

#### 8.1 Matrícula Inválida

**Pasos:**

1. Intentar crear egresado con matrícula: **1234567** (7 dígitos)
2. Click en "Registrar Egresado"

**Resultado Esperado:**

- ❌ Error: "La matrícula debe tener exactamente 8 dígitos numéricos"
- ❌ Borde rojo en campo de matrícula
- ❌ No se envía el formulario

#### 8.2 Email Inválido

**Pasos:**

1. Intentar crear egresado con email: **juan.perez@** (incompleto)
2. Click en "Registrar Egresado"

**Resultado Esperado:**

- ❌ Error: "Ingrese un correo electrónico válido"
- ❌ Borde rojo en campo de email

#### 8.3 Teléfono Inválido

**Pasos:**

1. Intentar crear egresado con teléfono: **551234567** (9 dígitos)

**Resultado Esperado:**

- ❌ Error: "El teléfono debe tener 10 dígitos"

#### 8.4 Campos Vacíos

**Pasos:**

1. Dejar campos vacíos y hacer click en "Registrar Egresado"

**Resultado Esperado:**

- ❌ Errores en todos los campos vacíos
- ❌ Toast: "Por favor corrija los errores en el formulario"

#### 8.5 Matrícula Duplicada

**Pasos:**

1. Crear un egresado con matrícula **11111111**
2. Intentar crear otro con la misma matrícula

**Resultado Esperado:**

- ❌ Error: "Ya existe un egresado con esta matrícula"
- ❌ Campo matrícula marcado con error

#### 8.6 Email Duplicado

**Pasos:**

1. Intentar crear egresado con email ya existente

**Resultado Esperado:**

- ❌ Error: "Ya existe un egresado con este correo electrónico"

---

### 9. Paginación

**Objetivo:** Verificar que la paginación funciona correctamente.

**Pasos:**

1. Crear **15 egresados** (usar datos de prueba SQL más abajo)
2. Verificar que aparece la paginación automáticamente
3. Cambiar selector a **"25 registros por página"**
4. Navegar a página 2
5. Usar botones anterior/siguiente

**Resultado Esperado:**

- ✅ Paginación aparece cuando hay más de 10 registros
- ✅ Selector funciona: 10, 25, 50
- ✅ Números de página con elipsis (...)
- ✅ Botones anterior/siguiente se deshabilitan en límites
- ✅ Scroll automático al cambiar de página

---

### 10. Responsividad (Mobile)

**Objetivo:** Verificar que el diseño es responsivo.

**Pasos:**

1. Abrir DevTools (F12)
2. Cambiar a vista móvil (iPhone 12 Pro)
3. Navegar por la lista de egresados
4. Abrir filtros
5. Ver detalle de un egresado

**Resultado Esperado:**

- ✅ Tabla se convierte en cards en móvil
- ✅ Filtros se apilan verticalmente
- ✅ Botones son accesibles
- ✅ Vista de detalle en 1 columna
- ✅ Menú hamburguesa en navbar

---

### 11. Performance

**Objetivo:** Verificar que el sistema es rápido.

**Pasos:**

1. Crear **50+ egresados** (usar script SQL)
2. Probar búsqueda escribiendo rápidamente
3. Cambiar filtros múltiples veces
4. Navegar entre páginas

**Resultado Esperado:**

- ✅ Búsqueda responde instantáneamente
- ✅ Filtros se aplican sin delay
- ✅ Paginación es fluida
- ✅ No hay lag en la interfaz

---

## 📊 Datos de Prueba SQL

Ejecuta este script en Supabase SQL Editor para insertar datos de prueba:

```sql
-- Insertar 5 egresados de prueba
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
  (
    '20180001',
    'María González López',
    'Licenciatura en Contaduría',
    '2018-2023',
    'Titulado',
    'Av. Juárez #123, Col. Centro',
    'Femenino',
    '5512345678',
    'maria.gonzalez@umb.edu.mx'
  ),
  (
    '20190002',
    'Carlos Ramírez Sánchez',
    'Ingeniería en Sistemas Computacionales',
    '2019-2024',
    'Egresado',
    'Calle Hidalgo #456, Col. Reforma',
    'Masculino',
    '5523456789',
    'carlos.ramirez@umb.edu.mx'
  ),
  (
    '20170003',
    'Ana Martínez Flores',
    'Ingeniería en Innovación Agrícola Sustentable',
    '2017-2022',
    'Titulado',
    'Av. Independencia #789, Col. Libertad',
    'Femenino',
    '5534567890',
    'ana.martinez@umb.edu.mx'
  ),
  (
    '20200004',
    'Luis Hernández García',
    'Ingeniería en Sistemas Computacionales',
    '2020-2025',
    'En seguimiento',
    'Calle Morelos #321, Col. Progreso',
    'Masculino',
    '5545678901',
    'luis.hernandez@umb.edu.mx'
  ),
  (
    '20180005',
    'Laura Pérez Rodríguez',
    'Licenciatura en Contaduría',
    '2018-2023',
    'Egresado',
    'Av. Revolución #654, Col. Moderna',
    'Femenino',
    '5556789012',
    'laura.perez@umb.edu.mx'
  );
```

---

## 🔧 Problemas Comunes y Soluciones

### Problema: No carga la lista de egresados

**Solución:**

1. Verificar que el servidor está corriendo: `npm run dev`
2. Verificar conexión a Supabase en `lib/supabase.js`
3. Revisar consola del navegador (F12) para errores
4. Verificar que la tabla `egresados` existe en Supabase

### Problema: No se puede guardar un egresado

**Solución:**

1. Revisar errores de validación en el formulario
2. Verificar en consola del navegador
3. Verificar permisos RLS en Supabase
4. Comprobar que todos los campos están llenos

### Problema: No se puede eliminar

**Solución:**

1. Verificar permisos DELETE en Supabase
2. Revisar políticas RLS (Row Level Security)
3. Verificar que el ID del egresado es correcto

### Problema: Búsqueda no funciona

**Solución:**

1. Verificar que hay egresados en la base de datos
2. Limpiar caché del navegador (Ctrl + Shift + R)
3. Revisar consola para errores de JavaScript

### Problema: Filtros no se aplican

**Solución:**

1. Verificar que los valores en `constants.js` coinciden con la BD
2. Limpiar filtros y volver a aplicar
3. Recargar la página

---

## ✅ Checklist de Pruebas Completas

Marca cada item cuando lo hayas probado exitosamente:

- [ ] Crear egresado con datos válidos
- [ ] Ver lista de egresados
- [ ] Buscar por nombre
- [ ] Buscar por matrícula
- [ ] Buscar por email
- [ ] Filtrar por carrera
- [ ] Filtrar por generación
- [ ] Filtrar por estatus
- [ ] Filtrar por género
- [ ] Combinar búsqueda + filtros
- [ ] Limpiar filtros
- [ ] Ver detalle de egresado
- [ ] Editar egresado
- [ ] Eliminar egresado desde lista
- [ ] Eliminar egresado desde detalle
- [ ] Validación: matrícula 8 dígitos
- [ ] Validación: email formato válido
- [ ] Validación: teléfono 10 dígitos
- [ ] Validación: campos requeridos
- [ ] Validación: matrícula duplicada
- [ ] Validación: email duplicado
- [ ] Paginación: cambiar registros por página
- [ ] Paginación: navegar entre páginas
- [ ] Responsividad: vista móvil
- [ ] Responsividad: tabla → cards
- [ ] Performance: búsqueda rápida con 50+ registros

---

## 📝 Notas Adicionales

- **Tiempo estimado de pruebas:** 30-45 minutos
- **Navegadores recomendados:** Chrome, Firefox, Edge
- **Resoluciones a probar:** Desktop (1920x1080), Tablet (768px), Mobile (375px)
- **Datos de prueba:** Usar nombres y emails ficticios
- **Limpieza:** Eliminar datos de prueba después de las pruebas

---

## 🎯 Criterios de Éxito

El sistema pasa las pruebas si:

✅ Todas las operaciones CRUD funcionan correctamente
✅ Todas las validaciones previenen datos incorrectos
✅ Búsqueda y filtros responden en tiempo real
✅ Paginación funciona con cualquier cantidad de registros
✅ Diseño es responsivo en todos los dispositivos
✅ No hay errores en consola del navegador
✅ Performance es aceptable (< 1 segundo para búsquedas)
