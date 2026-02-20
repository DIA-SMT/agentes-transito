'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { MapPin, Calendar, Clock } from 'lucide-react'
import { AssignmentWithDetails } from '@/lib/types'
import { assignmentsService } from '@/lib/services/assignments.service'

const MOCK_AGENT_ID = '1'

const DAYS_OF_WEEK = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado']

export default function MisPuestosPage() {
  const [assignments, setAssignments] = useState<AssignmentWithDetails[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadAssignments = async () => {
      setLoading(true)
      try {
        const data = await assignmentsService.getAssignmentsByAgent(MOCK_AGENT_ID)
        // Ordenar por fecha
        data.sort((a, b) => 
          new Date(a.scheduled_start).getTime() - new Date(b.scheduled_start).getTime()
        )
        setAssignments(data)
      } catch (error) {
        console.error('Error loading assignments:', error)
      } finally {
        setLoading(false)
      }
    }
    loadAssignments()
  }, [])

  // Agrupar por semana
  const groupByWeek = (assignments: AssignmentWithDetails[]) => {
    const weeks: Record<string, AssignmentWithDetails[]> = {}
    
    assignments.forEach(assignment => {
      const date = new Date(assignment.scheduled_start)
      const weekStart = new Date(date)
      weekStart.setDate(date.getDate() - date.getDay())
      weekStart.setHours(0, 0, 0, 0)
      
      const weekKey = weekStart.toISOString().split('T')[0]
      if (!weeks[weekKey]) {
        weeks[weekKey] = []
      }
      weeks[weekKey].push(assignment)
    })
    
    return weeks
  }

  const weekGroups = groupByWeek(assignments)
  const today = new Date()

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-balance">Mis Puestos</h1>
          <p className="text-muted-foreground mt-1">
            Visualice sus asignaciones y horarios semanales
          </p>
        </div>

        {loading ? (
          <Card>
            <CardContent className="py-12">
              <div className="text-center text-muted-foreground">
                Cargando asignaciones...
              </div>
            </CardContent>
          </Card>
        ) : assignments.length === 0 ? (
          <Card>
            <CardContent className="py-12">
              <div className="text-center text-muted-foreground">
                No tiene asignaciones programadas
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-8">
            {Object.entries(weekGroups).map(([weekKey, weekAssignments]) => {
              const weekStart = new Date(weekKey)
              const weekEnd = new Date(weekStart)
              weekEnd.setDate(weekEnd.getDate() + 6)
              
              const isCurrentWeek = 
                today >= weekStart && today <= weekEnd

              return (
                <Card key={weekKey}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          <Calendar className="w-5 h-5" />
                          Semana del {weekStart.toLocaleDateString('es-AR')}
                        </CardTitle>
                        <CardDescription>
                          {weekStart.toLocaleDateString('es-AR')} - {weekEnd.toLocaleDateString('es-AR')}
                        </CardDescription>
                      </div>
                      {isCurrentWeek && (
                        <Badge variant="default">Semana Actual</Badge>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {weekAssignments.map((assignment) => {
                        const startDate = new Date(assignment.scheduled_start)
                        const endDate = new Date(assignment.scheduled_end)
                        const isToday = startDate.toDateString() === today.toDateString()

                        return (
                          <div
                            key={assignment.id}
                            className={`flex items-start gap-3 p-4 border rounded-lg ${
                              isToday ? 'border-green-500 bg-green-50 dark:bg-green-950/20' : ''
                            }`}
                          >
                            <MapPin className="w-5 h-5 text-muted-foreground mt-0.5" />
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="font-medium">
                                  {DAYS_OF_WEEK[startDate.getDay()]}
                                </span>
                                <span className="text-sm text-muted-foreground">
                                  {startDate.toLocaleDateString('es-AR')}
                                </span>
                                {isToday && (
                                  <Badge variant="secondary" className="text-xs">
                                    Hoy
                                  </Badge>
                                )}
                              </div>
                              
                              <div className="font-medium text-lg">
                                {assignment.location.name}
                              </div>
                              
                              <div className="text-sm text-muted-foreground">
                                {assignment.location.address}
                              </div>
                              
                              <div className="flex items-center gap-2 mt-2 text-sm">
                                <Clock className="w-4 h-4" />
                                <span>
                                  {startDate.toLocaleTimeString('es-AR', {
                                    hour: '2-digit',
                                    minute: '2-digit'
                                  })} - {endDate.toLocaleTimeString('es-AR', {
                                    hour: '2-digit',
                                    minute: '2-digit'
                                  })}
                                </span>
                              </div>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
