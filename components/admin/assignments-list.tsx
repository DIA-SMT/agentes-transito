import { AssignmentWithDetails } from '@/lib/types'
import { Skeleton } from '@/components/ui/skeleton'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'

interface AssignmentsListProps {
  assignments: AssignmentWithDetails[]
  loading?: boolean
}

export function AssignmentsList({ assignments, loading }: AssignmentsListProps) {
  if (loading) {
    return (
      <div className="space-y-3">
        {[...Array(4)].map((_, i) => (
          <Skeleton key={i} className="h-16 w-full" />
        ))}
      </div>
    )
  }

  if (assignments.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        No hay asignaciones creadas aún
      </div>
    )
  }

  const sortedAssignments = [...assignments].sort(
    (a, b) => new Date(b.scheduled_start).getTime() - new Date(a.scheduled_start).getTime()
  )

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Agente</TableHead>
          <TableHead>Ubicación</TableHead>
          <TableHead>Inicio</TableHead>
          <TableHead>Fin</TableHead>
          <TableHead>Estado</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {sortedAssignments.map((assignment) => {
          const isPast = new Date(assignment.scheduled_end) < new Date()
          const isCurrent =
            new Date(assignment.scheduled_start) <= new Date() &&
            new Date(assignment.scheduled_end) >= new Date()
          const isFuture = new Date(assignment.scheduled_start) > new Date()

          return (
            <TableRow key={assignment.id}>
              <TableCell className="font-medium">{assignment.agent.name}</TableCell>
              <TableCell>{assignment.location.name}</TableCell>
              <TableCell>
                {format(new Date(assignment.scheduled_start), "dd/MM/yyyy HH:mm", {
                  locale: es,
                })}
              </TableCell>
              <TableCell>
                {format(new Date(assignment.scheduled_end), "dd/MM/yyyy HH:mm", {
                  locale: es,
                })}
              </TableCell>
              <TableCell>
                {isFuture && <Badge variant="secondary">Programado</Badge>}
                {isCurrent && <Badge variant="default">En Curso</Badge>}
                {isPast && <Badge variant="outline">Completado</Badge>}
              </TableCell>
            </TableRow>
          )
        })}
      </TableBody>
    </Table>
  )
}
