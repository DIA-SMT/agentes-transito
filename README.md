# Sistema de Gestión de Agentes de Tránsito

MVP de sistema de control y gestión para agentes de tránsito a pie, con arquitectura escalable preparada para integración con Supabase.

## 🏗️ Estructura del Proyecto

```
├── app/
│   ├── page.tsx                 # Página de inicio (selector de roles)
│   ├── rrhh/page.tsx           # Vista de Recursos Humanos
│   ├── admin/page.tsx          # Vista de Administrador
│   └── agente/page.tsx         # Vista de Agente de Tránsito
├── components/
│   ├── agents/                 # Componentes específicos de agentes
│   │   ├── agents-list.tsx
│   │   ├── create-agent-dialog.tsx
│   │   └── deactivate-agent-dialog.tsx
│   ├── admin/                  # Componentes de administración
│   │   ├── locations-list.tsx
│   │   ├── assignments-list.tsx
│   │   ├── create-location-dialog.tsx
│   │   ├── create-assignment-dialog.tsx
│   │   └── active-sessions-card.tsx
│   └── agent/                  # Componentes del portal del agente
│       ├── work-timer.tsx
│       └── assigned-locations-list.tsx
├── lib/
│   ├── types.ts               # Tipos TypeScript (preparados para Supabase)
│   ├── mock-data.ts           # Datos mockeados para desarrollo
│   └── services/              # Capa de servicios (abstracción para Supabase)
│       ├── agents.service.ts
│       ├── locations.service.ts
│       ├── assignments.service.ts
│       └── work-sessions.service.ts
```

## 👥 Roles y Funcionalidades

### Usuario RRHH (`/rrhh`)
- ✅ Alta de agentes de tránsito
- ✅ Baja de agentes con motivo (vacaciones, licencia médica, suspensión, etc.)
- ✅ Visualización de agentes activos e inactivos
- ✅ Gestión de estado y motivos de inactividad

### Usuario Admin (`/admin`)
- ✅ Creación y administración de ubicaciones/puestos de control
- ✅ Asignación de puestos a agentes
- ✅ Vista en tiempo real de agentes trabajando (simulada)
- ✅ Visualización de próximos turnos programados
- ✅ Dashboard con métricas clave

### Usuario Agente (`/agente`)
- ✅ Visualización de puestos asignados
- ✅ Inicio de jornada laboral con botón
- ✅ Temporizador activo durante la jornada
- ✅ Finalización de jornada laboral

## 🔧 Decisiones Técnicas

### Arquitectura de Servicios
- **Patrón de Capa de Servicios**: Toda la lógica de negocio está encapsulada en servicios (`lib/services/`)
- **Abstracción**: Los servicios simulan llamadas asíncronas y delays para replicar comportamiento real
- **Singleton Pattern**: Los servicios se exportan como instancias únicas para mantener estado entre renders
- **Preparado para Supabase**: La estructura de servicios permitirá reemplazar fácilmente los mocks por:
  ```typescript
  // Futuro con Supabase
  const { data } = await supabase.from('agents').select('*')
  ```

### Tipos y Esquema de Datos
- **TypeScript Estricto**: Todos los tipos están definidos en `lib/types.ts`
- **Coincidencia con Base de Datos**: Los tipos reflejan exactamente la estructura de tablas que se usarán en Supabase
- **Tipos Extendidos**: Se incluyen tipos con relaciones (joins) para las vistas complejas

### Estructura Preparada para Supabase

#### 1. **Authentication** (no implementado, estructura lista)
```typescript
// Futuro: lib/supabase/client.ts
import { createClient } from '@supabase/supabase-js'

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

// Futuro: middleware para proteger rutas por rol
```

#### 2. **Database Schema** (listo para migración)
```sql
-- Tablas preparadas basadas en types.ts
CREATE TABLE agents (...)
CREATE TABLE locations (...)
CREATE TABLE assignments (...)
CREATE TABLE work_sessions (...)

-- RLS Policies por rol
CREATE POLICY "RRHH can manage agents" ON agents...
CREATE POLICY "Agents can view own data" ON agents...
```

#### 3. **Realtime** (estructura preparada)
```typescript
// Futuro: para active sessions
supabase
  .channel('work_sessions')
  .on('postgres_changes', { 
    event: '*', 
    schema: 'public', 
    table: 'work_sessions' 
  }, handleChange)
  .subscribe()
```

### State Management
- **Client-Side State**: React useState para estado local de componentes
- **Server State Simulation**: Los servicios simulan server-state que luego será manejado por Supabase
- **Futuro**: SWR o React Query para cache y sincronización con Supabase

### Rutas por Rol
- `/` - Selector de roles (homepage)
- `/rrhh` - Panel de Recursos Humanos
- `/admin` - Panel de Administración
- `/agente` - Portal del Agente

**Nota**: En producción, estas rutas serán protegidas por middleware basado en el rol del usuario autenticado en Supabase.

## 🚀 Próximos Pasos para Integración con Supabase

### Fase 1: Setup Básico
1. Instalar dependencias: `@supabase/supabase-js` y `@supabase/ssr`
2. Configurar variables de entorno
3. Crear cliente de Supabase

### Fase 2: Database
1. Ejecutar migraciones SQL basadas en `types.ts`
2. Configurar Row Level Security (RLS)
3. Crear policies por rol

### Fase 3: Authentication
1. Implementar Supabase Auth
2. Agregar campos `role` a usuarios
3. Proteger rutas con middleware

### Fase 4: Reemplazar Services
```typescript
// Antes (mock)
export const agentsService = new AgentsService()

// Después (Supabase)
export const agentsService = new SupabaseAgentsService(supabase)
```

### Fase 5: Realtime
1. Suscribirse a cambios en `work_sessions` para vista en tiempo real
2. Actualizar UI automáticamente cuando agentes inician/finalizan jornadas

### Fase 6: Extensión Móvil
1. Agregar campos de geolocalización
2. Implementar tracking GPS
3. Crear vista de mapa en admin
4. Agregar tipos de agentes (pie, motorizado, etc.)

## 📦 Dependencias Principales

- **Next.js 16** - App Router, Server Components
- **React 19** - UI Library
- **TypeScript** - Type Safety
- **Tailwind CSS** - Styling
- **shadcn/ui** - Componentes UI
- **date-fns** - Manejo de fechas
- **lucide-react** - Iconos

## 🎯 Características Clave

- ✨ **Arquitectura Limpia**: Separación clara de responsabilidades
- 🔒 **Type-Safe**: TypeScript estricto en toda la aplicación
- 🎨 **UI Moderna**: Componentes shadcn/ui responsive
- ⚡ **Performance**: Client components solo donde es necesario
- 🔄 **Escalable**: Preparado para crecer sin refactorizar
- 📱 **Responsive**: Funciona en mobile, tablet y desktop

## 🧪 Estado Actual

**MVP Funcional** con datos mockeados:
- ✅ Todas las vistas por rol funcionando
- ✅ CRUD completo de agentes, ubicaciones y asignaciones
- ✅ Sistema de turnos y jornadas laborales
- ✅ Timer en tiempo real para agentes trabajando
- ✅ Dashboard con métricas
- ⏳ Sin autenticación (próxima fase)
- ⏳ Sin base de datos real (próxima fase)

## 💻 Desarrollo

```bash
# Instalar dependencias
pnpm install

# Iniciar servidor de desarrollo
pnpm dev

# Abrir en el navegador
# http://localhost:3000
```

## 📝 Notas de Implementación

1. **No hay sobre-arquitectura**: Solo lo necesario para el MVP
2. **Datos Mockeados**: Suficientes para demostrar funcionalidad
3. **Servicios Singleton**: Mantienen estado en memoria durante desarrollo
4. **Delays Simulados**: Los servicios tienen delay de 300ms para simular red
5. **ID Mock**: El agente usa ID '1' hardcodeado (será del usuario autenticado)

## 🔐 Consideraciones de Seguridad (Futuras)

- Implementar Supabase Auth con roles
- Row Level Security (RLS) en todas las tablas
- Validación de permisos en el servidor
- Sanitización de inputs
- Rate limiting en operaciones sensibles
