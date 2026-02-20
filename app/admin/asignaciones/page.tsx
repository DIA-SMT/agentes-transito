'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Plus } from 'lucide-react'
import { AssignmentWithDetails } from '@/lib/types'
import { assignmentsService } from '@/lib/services/assignments.service'
import { AssignmentsList } from '@/components/admin/assignments-list'
import { CreateAssignmentDialog } from '@/components/admin/create-assignment-dialog'

export default function AsignacionesPage() {
  const [assignments, setAssignments] = useState<AssignmentWithDetails[]>([])
  const [loading, setLoading] = useState(true)
  const [createDialogOpen, setCreateDialogOpen] = useState(false)

  const loadAssignments = async () => {
    setLoading(true)
    try {
      const data = await assignmentsService.getAllAssignments()
      setAssignments(data)
    } catch (error) {
      console.error('Error loading assignments:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadAssignments()
  }, [])

  const handleCreateAssignment = async (data: any) => {
    await assignmentsService.createAssignment(data)
    await loadAssignments()
    setCreateDialogOpen(false)
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-balance">Asignaciones</h1>
            <p className="text-muted-foreground mt-1">
              Gestione turnos y horarios de los agentes
            </p>
          </div>
          <Button onClick={() => setCreateDialogOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Nueva Asignación
          </Button>
        </div>

        {/* Content */}
        <Card>
          <CardHeader>
            <CardTitle>Listado de Asignaciones</CardTitle>
            <CardDescription>
              {assignments.length} {assignments.length === 1 ? 'asignación registrada' : 'asignaciones registradas'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <AssignmentsList assignments={assignments} loading={loading} />
          </CardContent>
        </Card>
      </div>

      <CreateAssignmentDialog
        open={createDialogOpen}
        onOpenChange={setCreateDialogOpen}
        onSubmit={handleCreateAssignment}
      />
    </div>
  )
}
