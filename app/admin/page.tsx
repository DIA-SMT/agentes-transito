'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { MapPin, Users, Clock, TrendingUp, AlertTriangle, LayoutGrid, Scale, ShieldCheck, ArrowRight } from 'lucide-react'
import { Location, AssignmentWithDetails, WorkSessionWithDetails, Incident, BreakSession, PendingApproval } from '@/lib/types'
import { locationsService } from '@/lib/services/locations.service'
import { assignmentsService } from '@/lib/services/assignments.service'
import { workSessionsService } from '@/lib/services/work-sessions.service'
import { incidentsService } from '@/lib/services/incidents.service'
import { breaksService } from '@/lib/services/breaks.service'
import { protocolService } from '@/lib/services/protocol.service'
import { ActiveSessionsCard } from '@/components/admin/active-sessions-card'
import { ExecutiveStatsPanel } from '@/components/admin/executive-stats-panel'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function AdminDashboardPage() {
  const [locations, setLocations] = useState<Location[]>([])
  const [assignments, setAssignments] = useState<AssignmentWithDetails[]>([])
  const [activeSessions, setActiveSessions] = useState<WorkSessionWithDetails[]>([])
  const [incidents, setIncidents] = useState<Incident[]>([])
  const [breaks, setBreaks] = useState<BreakSession[]>([])
  const [approvals, setApprovals] = useState<PendingApproval[]>([])
  const [loading, setLoading] = useState(true)

  const loadData = async () => {
    setLoading(true)
    try {
      const [
        locationsData,
        assignmentsData,
        sessionsData,
        incidentsData,
        breaksData,
        approvalsData
      ] = await Promise.all([
        locationsService.getAllLocations(),
        assignmentsService.getAllAssignments(),
        workSessionsService.getAllActiveSessions(),
        incidentsService.getAllIncidents(),
        breaksService.getAllBreaks(),
        protocolService.getPendingApprovals()
      ])
      setLocations(locationsData)
      setAssignments(assignmentsData)
      setActiveSessions(sessionsData)
      setIncidents(incidentsData)
      setBreaks(breaksData)
      setApprovals(approvalsData)
    } catch (error) {
      console.error('Error loading admin data:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
    const interval = setInterval(loadData, 30000)
    return () => clearInterval(interval)
  }, [])

  const upcomingAssignments = assignments.filter(
    a => new Date(a.scheduled_start) > new Date()
  ).length

  const todayAssignments = assignments.filter(a => {
    const start = new Date(a.scheduled_start)
    const today = new Date()
    return start.toDateString() === today.toDateString()
  }).length

  const execStats = {
    openIncidents: incidents.filter(i => i.status === 'open').length,
    activeBreaks: breaks.filter(b => b.status === 'active').length,
    pendingApprovals: approvals.filter(a => a.status === 'pending').length,
    pendingJustifications: 0, // Simplificado para este MVP
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 pb-12">
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-50">Panel Ejecutivo</h1>
            <p className="text-slate-500 mt-1">
              Monitoreo operativo y supervisión de agentes en tiempo real.
            </p>
          </div>
          <div className="flex gap-2">
            <Link href="/admin/asignacion-diaria">
              <Button className="bg-indigo-600 hover:bg-indigo-700">
                <LayoutGrid className="w-4 h-4 mr-2" />
                Asignación Diaria
              </Button>
            </Link>
            <Link href="/admin/incidentes">
              <Button variant="destructive">
                <AlertTriangle className="w-4 h-4 mr-2" />
                Incidentes
              </Button>
            </Link>
          </div>
        </div>

        {/* Executive Real-time Stats */}
        <ExecutiveStatsPanel stats={execStats} />

        <div className="grid gap-6 lg:grid-cols-3 mb-8">
          {/* Main Stats Column */}
          <div className="lg:col-span-2 space-y-6">
            <ActiveSessionsCard sessions={activeSessions} loading={loading} />

            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Capacidad de Faltas</CardTitle>
                  <Users className="w-4 h-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">94%</div>
                  <p className="text-xs text-muted-foreground mt-1 text-green-600">
                    Asistencia operativa óptima
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Cumplimiento Protocolo</CardTitle>
                  <Scale className="w-4 h-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">98.2%</div>
                  <p className="text-xs text-muted-foreground mt-1 text-blue-600">
                    Basado en últimos 30 días
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Quick Access Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Gestión del Sistema</CardTitle>
                <CardDescription>Accesos directos a módulos de control</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-3">
                <Link href="/admin/protocolo">
                  <Button variant="outline" className="w-full justify-between group">
                    <span className="flex items-center gap-2">
                      <Scale className="w-4 h-4 text-slate-500" />
                      Protocolo y Sanciones
                    </span>
                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Button>
                </Link>
                <Link href="/rrhh">
                  <Button variant="outline" className="w-full justify-between group">
                    <span className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-amber-500" />
                      Autorizaciones (RRHH)
                    </span>
                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="bg-indigo-600 text-white border-none shadow-lg shadow-indigo-100 dark:shadow-none">
              <CardHeader>
                <CardTitle className="text-white">Asignación Diaria</CardTitle>
                <CardDescription className="text-indigo-100">Planifica la cobertura de hoy</CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/admin/asignacion-diaria">
                  <Button className="w-full bg-white text-indigo-600 hover:bg-slate-50">
                    Abrir Tablero
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
