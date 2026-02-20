import { Agent, InactiveReason } from '@/lib/types'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table'
import { UserMinus, UserCheck } from 'lucide-react'

interface AgentsListProps {
  agents: Agent[]
  loading?: boolean
  onDeactivate?: (agent: Agent) => void
  onActivate?: (agent: Agent) => void
}

const reasonLabels: Record<InactiveReason, string> = {
  vacation: 'Vacaciones',
  medical_leave: 'Licencia Médica',
  suspension: 'Suspensión',
  personal_leave: 'Licencia Personal',
  other: 'Otro',
}

export function AgentsList({ agents, loading, onDeactivate, onActivate }: AgentsListProps) {
  if (loading) {
    return (
      <div className="space-y-3">
        {[...Array(5)].map((_, i) => (
          <Skeleton key={i} className="h-16 w-full" />
        ))}
      </div>
    )
  }

  if (agents.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        No hay agentes para mostrar
      </div>
    )
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Nombre</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Teléfono</TableHead>
          <TableHead>Estado</TableHead>
          <TableHead>Motivo</TableHead>
          <TableHead className="text-right">Acciones</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {agents.map((agent) => (
          <TableRow key={agent.id}>
            <TableCell className="font-medium">{agent.name}</TableCell>
            <TableCell>{agent.email}</TableCell>
            <TableCell>{agent.phone}</TableCell>
            <TableCell>
              <Badge variant={agent.status === 'active' ? 'default' : 'secondary'}>
                {agent.status === 'active' ? 'Activo' : 'Inactivo'}
              </Badge>
            </TableCell>
            <TableCell>
              {agent.inactive_reason ? (
                <div>
                  <div className="font-medium text-sm">
                    {reasonLabels[agent.inactive_reason]}
                  </div>
                  {agent.inactive_reason_notes && (
                    <div className="text-xs text-muted-foreground">
                      {agent.inactive_reason_notes}
                    </div>
                  )}
                </div>
              ) : (
                <span className="text-muted-foreground">—</span>
              )}
            </TableCell>
            <TableCell className="text-right">
              {agent.status === 'active' ? (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onDeactivate?.(agent)}
                >
                  <UserMinus className="w-4 h-4 mr-2" />
                  Dar de Baja
                </Button>
              ) : (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onActivate?.(agent)}
                >
                  <UserCheck className="w-4 h-4 mr-2" />
                  Reactivar
                </Button>
              )}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
