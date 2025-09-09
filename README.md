# ProMarc - Piloto Profesional

Una demo funcional completa de la plataforma ProMarc que demuestra el sistema de gestión profesional con herramientas de IA integradas.

## 🚀 Características Principales

### ✨ Dashboard Profesional
- Métricas en tiempo real con gráficos interactivos
- Estadísticas de pacientes y citas
- Actividad reciente y acciones rápidas
- Interfaz responsive y moderna

### 📅 Sistema de Citas
- Gestión completa de citas médicas
- Estados: Programada, Completada, Cancelada
- Filtros avanzados y búsqueda
- Formulario intuitivo para nuevas citas

### 👥 Gestión de Pacientes
- Lista completa con información detallada
- Búsqueda y filtrado inteligente
- Estadísticas y métricas de pacientes
- Perfiles individuales con historial

### 🤖 Herramientas de IA
- Generador de contenido médico
- Múltiples plantillas profesionales
- Folletos, artículos y guías
- Preview en tiempo real y descarga

### 🎨 UI/UX de Alta Calidad
- Diseño moderno con Tailwind CSS
- Componentes Shadcn/ui profesionales
- Dark mode funcional
- Animaciones y transiciones suaves
- Completamente responsive

## 🛠️ Stack Tecnológico

- **Framework**: Next.js 14 con App Router
- **Lenguaje**: TypeScript
- **Base de Datos**: SQLite con Prisma ORM
- **Autenticación**: NextAuth.js
- **Estilos**: Tailwind CSS + Shadcn/ui
- **Gráficos**: Recharts
- **Formularios**: React Hook Form + Zod
- **Estado**: Zustand
- **Notificaciones**: Sonner

## 📦 Instalación Rápida

### Prerrequisitos
- Node.js 18 o superior
- npm o yarn

### Configuración Automática
```bash
# Instalar dependencias y configurar la base de datos
npm run setup

# Iniciar el servidor de desarrollo
npm run dev
```

### Acceso a la Demo
1. Abrir http://localhost:3000
2. **Credenciales**: `demo@promarc.com` / `demo123`
3. Explorar todas las funcionalidades

## 📁 Estructura del Proyecto

```
promarc-pilot/
├── src/
│   ├── app/                    # App Router de Next.js
│   │   ├── (auth)/            # Rutas de autenticación
│   │   ├── (dashboard)/       # Panel principal
│   │   └── api/               # API Routes
│   ├── components/
│   │   ├── ui/                # Componentes Shadcn/ui
│   │   ├── dashboard/         # Componentes del dashboard
│   │   ├── appointments/      # Sistema de citas
│   │   └── patients/          # Gestión de pacientes
│   ├── lib/                   # Utilidades y configuración
│   └── types/                 # Tipos de TypeScript
├── prisma/                    # Schema y migraciones
└── public/                    # Archivos estáticos
```

## 🎯 Funcionalidades Implementadas

### Dashboard Principal
- [x] 4 tarjetas de estadísticas principales
- [x] Gráfico interactivo de citas (últimos 7 días)
- [x] Lista de actividad reciente
- [x] Próximas citas programadas
- [x] Acciones rápidas con navegación

### Sistema de Citas
- [x] Lista completa con filtros
- [x] Búsqueda por paciente y tipo
- [x] Cambio de estados en tiempo real
- [x] Formulario de nueva cita
- [x] Validaciones y notificaciones

### Gestión de Pacientes
- [x] Tabla responsiva con información completa
- [x] Búsqueda avanzada
- [x] Estadísticas agregadas
- [x] Acciones por paciente

### Generador de IA
- [x] 4 tipos de plantillas profesionales
- [x] Generación simulada con loading states
- [x] Preview y edición de contenido
- [x] Opciones de descarga y copia

### Configuración
- [x] Perfil de usuario editable
- [x] Preferencias de notificaciones
- [x] Personalización de apariencia
- [x] Configuración de seguridad

## 📊 Datos de Demostración

El seed incluye:
- 1 usuario profesional (Dr. Roberto Méndez)
- 10 pacientes con información completa
- 75 citas (50 pasadas, 25 futuras)
- 3 generaciones de IA de ejemplo
- Métricas realistas para el dashboard

## 🎨 Diseño y UX

### Colores Principales
- **Primario**: #1d58fc (Azul profesional)
- **Secundario**: #566bf5 (Azul secundario)
- **Éxito**: #10b981 (Verde)
- **Peligro**: #ef4444 (Rojo)

### Tipografía
- **Fuente**: Inter (Google Fonts)
- **Tamaños**: Sistema coherente con Tailwind

### Componentes Clave
- Sidebar colapsable con navegación
- Header con búsqueda y usuario
- Cards con hover effects
- Tablas responsivas
- Modales y dropdowns
- Toast notifications
- Loading skeletons

## 🚀 Scripts Disponibles

```bash
# Desarrollo
npm run dev              # Servidor de desarrollo

# Base de datos
npm run db:push          # Aplicar schema a la BD
npm run db:seed          # Poblar con datos demo
npm run db:studio        # Prisma Studio GUI

# Construcción
npm run build            # Build para producción
npm run start            # Servidor de producción

# Utilidades
npm run lint             # Linter de código
npm run setup            # Configuración completa
```

## 🔧 Comandos de Base de Datos

```bash
# Setup inicial completo
npm run setup

# Solo migrar el schema
npm run db:push

# Solo poblar datos
npm run db:seed

# Abrir interfaz visual
npm run db:studio
```

## 📱 Responsive Design

- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px+

Todos los componentes están optimizados para funcionar perfectamente en cualquier dispositivo.

## 🌙 Dark Mode

El modo oscuro está completamente implementado con:
- Toggle funcional en el header
- Persistencia en localStorage
- Transiciones suaves
- Colores adaptados para accesibilidad

## ⚡ Rendimiento

- **Carga inicial**: Optimizada con lazy loading
- **Imágenes**: Optimización automática de Next.js
- **Bundle**: Code splitting automático
- **SEO**: Meta tags y estructura semántica

## 🔐 Seguridad

- Autenticación con NextAuth.js
- Contraseñas hasheadas con bcrypt
- Protección de rutas automática
- Validaciones de formularios con Zod

## 📈 Métricas Simuladas

El dashboard muestra métricas realistas:
- **248 pacientes** totales registrados
- **42 citas** programadas este mes
- **92% tasa** de asistencia
- **$3,842 ingresos** mensuales estimados

## 🎯 Casos de Uso Demostrados

1. **Flujo de Login**: Autenticación segura
2. **Dashboard Overview**: Métricas y resumen
3. **Gestión de Citas**: CRUD completo
4. **Administración de Pacientes**: Lista y búsqueda
5. **Generación de Contenido**: IA simulada
6. **Configuración Personal**: Personalización

## 🔄 Estados de Loading

Todos los componentes incluyen:
- Skeleton loaders realistas
- Estados de carga específicos
- Feedback visual inmediato
- Manejo de errores

## 📞 Soporte

Esta es una demo funcional para demostración. Para implementación en producción, contactar al equipo de desarrollo.

## 🏆 Logros del Piloto

✅ **Interface profesional** de alta calidad  
✅ **Funcionalidad completa** sin integraciones complejas  
✅ **Experiencia fluida** en todos los dispositivos  
✅ **Datos realistas** para demostración efectiva  
✅ **Fácil configuración** y deployment  
✅ **Código limpio** y bien documentado  

---

## 🚀 ¡Listo para Demostrar!

El piloto ProMarc está completamente funcional y listo para mostrar el potencial completo de la plataforma profesional con herramientas de IA integradas.

**Demo en vivo**: http://localhost:3000  
**Credenciales**: demo@promarc.com / demo123