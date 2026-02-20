'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Agent, Location } from '@/lib/types'
import { agentsService } from '@/lib/services/agents.service'
import { locationsService } from '@/lib/services/locations.service'

interface CreateAssignmentDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (data: {
    agent_id: string
    location_id: string
    scheduled_start: string
    scheduled_end: string
  }) => void
}

export function CreateAssignmentDialog({
  open,
  onOpenChange,
  onSubmit,
}: CreateAssignmentDialogProps) {
  const [agents, setAgents] = useState<Agent[]>([])
  const [locations, setLocations] = useState<Location[]>([])
  const [formData, setFormData] = useState({
    agent_id: '',
    location_id: '',
    scheduled_start: '',
    scheduled_end: '',
  })

  useEffect(() => {
    if (open) {
      agentsService.getActiveAgents().then(setAgents)
      locationsService.getAllLocations().then(setLocations)
    }
  }, [open])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit({
      ...formData,
      scheduled_start: new Date(formData.scheduled_start).toISOString(),
      scheduled_end: new Date(formData.scheduled_end).toISOString(),
    })
    setFormData({ agent_id: '', location_id: '', scheduled_start: '', scheduled_end: '' })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Crear Nueva Asignación</DialogTitle>
          <DialogDescription>
            Asigne un agente a una ubicación para un turno específico
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="agent">Agente</Label>
              <Select
                value={formData.agent_id}
                onValueChange={(value) => setFormData({ ...formData, agent_id: value })}
                required
              >
                <SelectTrigger id="agent">
                  <SelectValue placeholder="Seleccione un agente" />
                </SelectTrigger>
                <SelectContent>
                  {agents.map((agent) => (
                    <SelectItem key={agent.id} value={agent.id}>
                      {agent.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Ubicación</Label>
              <Select
                value={formData.location_id}
                onValueChange={(value) => setFormData({ ...formData, location_id: value })}
                required
              >
                <SelectTrigger id="location">
                  <SelectValue placeholder="Seleccione una ubicación" />
                </SelectTrigger>
                <SelectContent>
                  {locations.map((location) => (
                    <SelectItem key={location.id} value={location.id}>
                      {location.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="start">Inicio del Turno</Label>
              <Input
                id="start"
                type="datetime-local"
                value={formData.scheduled_start}
                onChange={(e) =>
                  setFormData({ ...formData, scheduled_start: e.target.value })
                }
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="end">Fin del Turno</Label>
              <Input
                id="end"
                type="datetime-local"
                value={formData.scheduled_end}
                onChange={(e) => setFormData({ ...formData, scheduled_end: e.target.value })}
                required
              />
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit">Crear Asignación</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
