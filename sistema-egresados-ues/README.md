# Sistema de Seguimiento de Egresados UMB

Sistema web para la gestión y seguimiento de egresados de la Universidad Mexiquense del Bicentenario - Campus San José del Rincón.

![Next.js](https://img.shields.io/badge/Next.js-14+-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-18+-blue?style=flat-square&logo=react)
![Supabase](https://img.shields.io/badge/Supabase-Database-green?style=flat-square&logo=supabase)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3+-38B2AC?style=flat-square&logo=tailwind-css)

## 📋 Descripción

Sistema integral para el control y seguimiento de egresados universitarios que permite:

- 📊 Gestión completa de registros de egresados
- 📈 Estadísticas detalladas por carrera, generación y estatus
- 👥 Sistema multi-usuario con roles (Administrador y Coordinador)
- 📱 Diseño responsive para dispositivos móviles
- 📤 Exportación de datos a Excel
- 🔐 Autenticación segura con bcrypt

## 🚀 Características Principales

### Gestión de Egresados
- Registro completo de información personal y académica
- Búsqueda y filtrado avanzado
- Paginación de resultados
- Edición y eliminación de registros
- Validación de datos en tiempo real

### Estadísticas
- Gráficos interactivos con Chart.js
- Distribución por carrera (ISC, LC, IIAS)
- Análisis por generación
- Seguimiento de estatus de titulación
- Filtros dinámicos

### Sistema Multi-Usuario
- **Administrador**: Acceso completo + gestión de usuarios
- **Coordinador**: Crear, editar y eliminar egresados
- Protección del usuario admin principal
- Activación/desactivación de usuarios

## 🛠️ Tecnologías

- **Frontend**: Next.js 14 (App Router), React 18, TailwindCSS
- **Backend**: Next.js API Routes
- **Base de Datos**: Supabase (PostgreSQL)
- **Autenticación**: bcrypt, cookies HTTP-only
- **Gráficos**: Chart.js, react-chartjs-2
- **Exportación**: xlsx
- **Iconos**: Lucide React
- **Notificaciones**: react-hot-toast

## 📦 Instalación

### Prerrequisitos

- Node.js 18+ 
- npm o yarn
- Cuenta de Supabase

### Pasos

1. **Clonar el repositorio**
```bash
git clone https://github.com/tu-usuario/sistema-egresados-umb.git
cd sistema-egresados-umb
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno**

Crear archivo `.env.local` en la raíz del proyecto:

```env
NEXT_PUBLIC_SUPABASE_URL=tu_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_supabase_anon_key
```

4. **Configurar base de datos**

Ejecutar los siguientes scripts SQL en Supabase (en orden):

```sql
-- 1. Crear tabla de usuarios
CREATE TABLE usuarios (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  nombre VARCHAR(255) NOT NULL,
  rol VARCHAR(20) DEFAULT 'coordinador',
  activo BOOLEAN DEFAULT true,
  ultimo_acceso TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW()
);

-- 2. Crear tabla de egresados
CREATE TABLE egresados (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  matricula VARCHAR(8) UNIQUE NOT NULL,
  nombre_completo VARCHAR(255) NOT NULL,
  carrera VARCHAR(100) NOT NULL,
  generacion VARCHAR(20) NOT NULL,
  estatus VARCHAR(50) NOT NULL,
  domicilio TEXT,
  genero VARCHAR(20),
  telefono VARCHAR(20),
  correo_electronico VARCHAR(255),
  created_at TIMESTAMP DEFAULT NOW(),
  CONSTRAINT matricula_check CHECK (matricula ~ '^[0-9]{8}$')
);

-- 3. Crear usuario administrador (cambiar contraseña)
INSERT INTO usuarios (email, password_hash, nombre, rol, activo)
VALUES (
  'admin@ues.edu.mx',
  '$2a$10$rK8mXJYZ5kKxZ3hN5vXxYuO8qL7kQGVr5sE2xYvXqL7kQGVr5sE2x',
  'Administrador UES',
  'admin',
  true
);
```

5. **Ejecutar en desarrollo**
```bash
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000)

## 🔑 Credenciales por Defecto

**Administrador:**
- Email: `admin@ues.edu.mx`
- Contraseña: (definida en el hash del SQL)

> ⚠️ **Importante**: Cambiar la contraseña del administrador después de la primera instalación.

## 📁 Estructura del Proyecto

```
sistema-egresados-umb/
├── app/
│   ├── api/              # API Routes
│   │   ├── auth/         # Autenticación
│   │   ├── egresados/    # CRUD egresados
│   │   └── usuarios/     # Gestión usuarios
│   ├── dashboard/        # Páginas del dashboard
│   │   ├── egresados/
│   │   ├── estadisticas/
│   │   └── usuarios/
│   ├── login/            # Página de login
│   └── page.tsx          # Landing page
├── components/           # Componentes React
│   ├── FormularioEgresado.js
│   ├── TablaEgresados.js
│   ├── Navbar.js
│   └── ...
├── contexts/             # React Context
│   └── UserContext.js    # Context de usuario
├── lib/                  # Utilidades
│   ├── auth.js           # Funciones de autenticación
│   ├── session.js        # Manejo de sesiones
│   └── supabase.js       # Cliente Supabase
├── utils/                # Constantes y helpers
│   ├── constants.js
│   └── exportToExcel.js
└── public/               # Archivos estáticos
```

## 🎨 Características de Diseño

- **Paleta de colores**: Verde UMB (#8BC53F) como color principal
- **Tipografía**: Sistema de fuentes nativas optimizado
- **Responsive**: Diseño adaptable a móviles, tablets y desktop
- **Accesibilidad**: Contraste adecuado y navegación por teclado
- **UX**: Feedback visual con toasts y estados de carga

## 📊 Carreras Soportadas

- **ISC**: Ingeniería en Sistemas Computacionales
- **LC**: Licenciatura en Contaduría
- **IIAS**: Ingeniería en Innovación Agrícola Sustentable

## 🔒 Seguridad

- Contraseñas hasheadas con bcrypt (10 rounds)
- Cookies HTTP-only para sesiones
- Validación de datos en frontend y backend
- Protección contra desactivación del admin principal
- Verificación de roles en todas las operaciones

## 🚀 Despliegue

### Vercel (Recomendado)

1. Conectar repositorio en Vercel
2. Configurar variables de entorno
3. Deploy automático

### Otras plataformas

Compatible con cualquier plataforma que soporte Next.js:
- Netlify
- Railway
- AWS Amplify
- Digital Ocean

## 📝 Scripts Disponibles

```bash
npm run dev      # Desarrollo
npm run build    # Build de producción
npm run start    # Servidor de producción
npm run lint     # Linter
```

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama (`git checkout -b feature/nueva-caracteristica`)
3. Commit cambios (`git commit -m 'Agregar nueva característica'`)
4. Push a la rama (`git push origin feature/nueva-caracteristica`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 👨‍💻 Autor

**Universidad Mexiquense del Bicentenario**
- Campus: San José del Rincón
- Año: 2026

## 🐛 Reportar Problemas

Si encuentras algún bug o tienes sugerencias, por favor abre un [issue](https://github.com/tu-usuario/sistema-egresados-umb/issues).

## 📞 Soporte

Para soporte técnico o consultas:
- Email: soporte@umb.edu.mx
- Campus: UMB San José del Rincón

---

⭐ Si este proyecto te fue útil, considera darle una estrella en GitHub
