# 🚀 Configuración ProMarc Pilot

## Inicio Rápido (2 minutos)

```bash
cd promarc-pilot
npm run setup
npm run dev
```

Abrir: http://localhost:3000  
Login: `demo@promarc.com` / `demo123`

## Verificación del Setup

### 1. Dependencias Instaladas ✅
```bash
npm list --depth=0
```

### 2. Base de Datos Configurada ✅
```bash
npm run db:studio
# Abre Prisma Studio en http://localhost:5555
```

### 3. Datos de Prueba Cargados ✅
- 1 Usuario: Dr. Roberto Méndez
- 10 Pacientes de ejemplo
- 75 Citas (pasadas y futuras)
- 3 Generaciones IA de ejemplo

## Funcionalidades a Demostrar

### 🏠 Dashboard
- Métricas en tiempo real
- Gráfico interactivo de citas
- Actividad reciente
- Acciones rápidas

### 📅 Sistema de Citas
- Lista con filtros avanzados
- Crear nueva cita
- Cambiar estados
- Notificaciones

### 👥 Gestión de Pacientes
- Tabla responsiva
- Búsqueda inteligente
- Registrar nuevo paciente
- Estadísticas

### 🤖 Herramientas IA
- 4 tipos de plantillas
- Generación simulada
- Preview en tiempo real
- Descarga de contenido

### ⚙️ Configuración
- Perfil de usuario
- Preferencias
- Dark mode
- Seguridad

## Flujo de Demostración Sugerido

### 1. Login (30 seg)
- Mostrar página de login profesional
- Usar credenciales demo
- Transición suave al dashboard

### 2. Dashboard Overview (1 min)
- Explicar métricas principales
- Mostrar gráfico interactivo
- Destacar actividad reciente
- Usar acciones rápidas

### 3. Gestión de Citas (2 min)
- Filtrar y buscar citas
- Crear nueva cita
- Cambiar estado de cita existente
- Mostrar notificaciones

### 4. Administración de Pacientes (1 min)
- Navegar tabla de pacientes
- Usar búsqueda
- Mostrar estadísticas
- Crear nuevo paciente (opcional)

### 5. Generador IA (2 min)
- Seleccionar plantilla
- Generar contenido
- Mostrar loading state
- Preview del resultado

### 6. Personalización (30 seg)
- Cambiar a dark mode
- Mostrar configuración
- Sidebar colapsable

## Comandos Útiles

```bash
# Reiniciar base de datos
npm run db:push && npm run db:seed

# Ver base de datos
npm run db:studio

# Desarrollo
npm run dev

# Build para producción
npm run build && npm run start
```

## Características Destacadas

✨ **UI/UX Profesional**: Diseño moderno con Tailwind  
⚡ **Performance**: Loading states y optimizaciones  
📱 **Responsive**: Funciona en todos los dispositivos  
🌙 **Dark Mode**: Implementado completamente  
🔐 **Seguridad**: Autenticación y protección de rutas  
📊 **Visualización**: Gráficos interactivos con Recharts  
🎯 **UX**: Notificaciones y feedback inmediato  

## Datos Técnicos

- **Next.js 14**: App Router, SSR
- **TypeScript**: Type safety completo
- **Prisma**: ORM moderno con SQLite
- **NextAuth**: Autenticación robusta
- **Shadcn/ui**: Componentes profesionales
- **Tailwind**: Styling system consistente

## Solución de Problemas

### Error de dependencias
```bash
rm -rf node_modules package-lock.json
npm install
```

### Error de base de datos
```bash
rm prisma/dev.db*
npm run db:push
npm run db:seed
```

### Puerto ocupado
```bash
npx kill-port 3000
npm run dev
```

## Demo Ready! ✅

El piloto ProMarc está completamente configurado y listo para demostrar todas las funcionalidades principales de la plataforma profesional.