'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { 
  LayoutDashboard, 
  MapPin, 
  ClipboardList, 
  Users, 
  UserPlus, 
  Clock, 
  Map,
  Home,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'

type NavItem = {
  title: string
  href: string
  icon: any
}

type SidebarProps = {
  role: 'admin' | 'rrhh' | 'agent'
}

const navItems: Record<string, NavItem[]> = {
  admin: [
    { title: 'Dashboard', href: '/admin', icon: LayoutDashboard },
    { title: 'Puestos de Control', href: '/admin/puestos', icon: MapPin },
    { title: 'Asignaciones', href: '/admin/asignaciones', icon: ClipboardList },
  ],
  rrhh: [
    { title: 'Agentes', href: '/rrhh', icon: Users },
    { title: 'Nuevo Agente', href: '/rrhh/nuevo', icon: UserPlus },
  ],
  agent: [
    { title: 'Mis Turnos', href: '/agente', icon: Clock },
    { title: 'Mis Puestos', href: '/agente/puestos', icon: Map },
  ],
}

const roleLabels = {
  admin: 'Administrador',
  rrhh: 'Recursos Humanos',
  agent: 'Agente',
}

export function Sidebar({ role }: SidebarProps) {
  const pathname = usePathname()
  const items = navItems[role]
  const [isCollapsed, setIsCollapsed] = useState(false)

  return (
    <div 
      className={cn(
        "flex flex-col h-full border-r bg-card transition-all duration-300",
        isCollapsed ? "w-16" : "w-64"
      )}
    >
      {/* Logo / Header */}
      <div className="p-6 border-b">
        <div className="flex items-center justify-between gap-2 mb-4">
          <Link href="/" className="flex items-center gap-2 group flex-1 min-w-0">
            <Home className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors flex-shrink-0" />
            {!isCollapsed && (
              <div className="overflow-hidden">
                <h2 className="font-semibold text-sm whitespace-nowrap">Gestión de Tránsito</h2>
                <p className="text-xs text-muted-foreground whitespace-nowrap">{roleLabels[role]}</p>
              </div>
            )}
          </Link>
          
          {/* Toggle Button */}
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 flex-shrink-0"
            onClick={() => setIsCollapsed(!isCollapsed)}
          >
            {isCollapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {items.map((item) => {
            const isActive = pathname === item.href
            return (
              <li key={item.href}>
                <Link href={item.href}>
                  <Button
                    variant={isActive ? 'secondary' : 'ghost'}
                    className={cn(
                      'w-full gap-3',
                      isActive && 'bg-secondary font-medium',
                      isCollapsed ? 'justify-center px-2' : 'justify-start'
                    )}
                    title={isCollapsed ? item.title : undefined}
                  >
                    <item.icon className="w-4 h-4 flex-shrink-0" />
                    {!isCollapsed && <span>{item.title}</span>}
                  </Button>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t">
        <Link href="/">
          <Button 
            variant="outline" 
            className={cn(
              "w-full",
              isCollapsed && "px-2"
            )}
            title={isCollapsed ? "Cambiar Rol" : undefined}
          >
            {isCollapsed ? (
              <Home className="w-4 h-4" />
            ) : (
              "Cambiar Rol"
            )}
          </Button>
        </Link>
      </div>
    </div>
  )
}
