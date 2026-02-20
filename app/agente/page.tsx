'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Play, Square, Clock, MapPin } from 'lucide-react'
import { AssignmentWithDetails, WorkSession } from '@/lib/types'
import { assignmentsService } from '@/lib/services/assignments.service'
import { workSessionsService } from '@/lib/services/work-sessions.service'
import { WorkTimer } from '@/components/agent/work-timer'
import { AssignedLocationsList } from '@/components/agent/assigned-locations-list'

const MOCK_AGENT_ID = '1'

export default function MisTurnosPage() {
  const [todayAssignments, setTodayAssignments] = useState<AssignmentWithDetails[]>([])
  const [activeSession, setActiveSession] = useState<WorkSession | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedLocation, setSelectedLocation] = useState<string>('')

  const loadData = async () => {
    setLoading(true)
    try {
      const [allAssignments, sessionData] = await Promise.all([
        assignmentsService.getAssignmentsByAgent(MOCK_AGENT_ID),
        workSessionsService.getActiveSession(MOCK_AGENT_ID),
      ])
      
      // Filtrar solo asignaciones de hoy
      const today = new Date()
      const todayFiltered = allAssignments.filter(a => {
        const start = new Date(a.scheduled_start)
        return start.toDateString() === today.toDateString()
      })
      
      setTodayAssignments(todayFiltered)
      setActiveSession(sessionData)
      if (sessionData) {
        setSelectedLocation(sessionData.location_id)
      } else if (todayFiltered.length > 0) {
        setSelectedLocation(todayFiltered[0].location_id)
      }
    } catch (error) {
      console.error('Error loading agent data:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  const handleStartSession = async () => {
    if (!selectedLocation) return
    try {
      const session = await workSessionsService.startSession(
        MOCK_AGENT_ID,
        selectedLocation
      )
      setActiveSession(session)
    } catch (error: any) {
      alert(error.message)
    }
  }

  const handleEndSession = async () => {
    if (!activeSession) return
    try {
      await workSessionsService.endSession(activeSession.id)
      setActiveSession(null)
      await loadData()
    } catch (error) {
      console.error('Error ending session:', error)
    }
  }

  const activeLocation = activeSession
    ? todayAssignments.find((a) => a.location_id === activeSession.location_id)?.location
    : null

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-6 py-8 max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-balance">Mis Turnos</h1>
          <p className="text-muted-foreground mt-1">
            Gestione su jornada laboral del día
          </p>
        </div>

        {/* Active Session Card */}
        {activeSession ? (
          <Card className="mb-8 border-2 border-green-500">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Jornada en Curso</CardTitle>
                  <CardDescription>
                    Está trabajando actualmente
                  </CardDescription>
                </div>
                <Badge variant="default" className="animate-pulse">
                  Activo
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {activeLocation && (
                <div className="flex items-start gap-3 p-4 bg-muted rounded-lg">
                  <MapPin className="w-5 h-5 text-muted-foreground mt-0.5" />
                  <div>
                    <div className="font-medium">{activeLocation.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {activeLocation.address}
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span>Tiempo trabajado</span>
                </div>
                <WorkTimer startTime={activeSession.start_time} />
              </div>

              <Button
                onClick={handleEndSession}
                variant="destructive"
                className="w-full"
                size="lg"
              >
                <Square className="w-4 h-4 mr-2" />
                Finalizar Jornada
              </Button>
            </CardContent>
          </Card>
        ) : (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Iniciar Jornada</CardTitle>
              <CardDescription>
                Seleccione su puesto e inicie su jornada laboral
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {todayAssignments.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  No tiene turnos asignados para hoy
                </div>
              ) : (
                <>
                  <AssignedLocationsList
                    assignments={todayAssignments}
                    selectedLocation={selectedLocation}
                    onSelectLocation={setSelectedLocation}
                    loading={loading}
                  />

                  <Button
                    onClick={handleStartSession}
                    disabled={!selectedLocation}
                    className="w-full"
                    size="lg"
                  >
                    <Play className="w-4 h-4 mr-2" />
                    Iniciar Jornada
                  </Button>
                </>
              )}
            </CardContent>
          </Card>
        )}

        {/* Today's Assignments */}
        {todayAssignments.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Turnos de Hoy</CardTitle>
              <CardDescription>
                Sus asignaciones programadas para hoy
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {todayAssignments.map((assignment) => (
                  <div
                    key={assignment.id}
                    className="flex items-start gap-3 p-4 border rounded-lg"
                  >
                    <MapPin className="w-5 h-5 text-muted-foreground mt-0.5" />
                    <div className="flex-1">
                      <div className="font-medium">{assignment.location.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {assignment.location.address}
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        {new Date(assignment.scheduled_start).toLocaleTimeString('es-AR', {
                          hour: '2-digit',
                          minute: '2-digit'
                        })} - {new Date(assignment.scheduled_end).toLocaleTimeString('es-AR', {
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
