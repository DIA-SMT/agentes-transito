'use client'

import { useState } from 'react'
import { Agent, InactiveReason } from '@/lib/types'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface DeactivateAgentDialogProps {
  agent: Agent | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (reason: InactiveReason, notes?: string) => void
}

const reasons: { value: InactiveReason; label: string }[] = [
  { value: 'vacation', label: 'Vacaciones' },
  { value: 'medical_leave', label: 'Licencia Médica' },
  { value: 'suspension', label: 'Suspensión' },
  { value: 'personal_leave', label: 'Licencia Personal' },
  { value: 'other', label: 'Otro' },
]

export function DeactivateAgentDialog({
  agent,
  open,
  onOpenChange,
  onSubmit,
}: DeactivateAgentDialogProps) {
  const [reason, setReason] = useState<InactiveReason>('vacation')
  const [notes, setNotes] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(reason, notes)
    setReason('vacation')
    setNotes('')
  }

  if (!agent) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Dar de Baja a Agente</DialogTitle>
          <DialogDescription>
            Está por dar de baja a <strong>{agent.name}</strong>. Indique el motivo.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="reason">Motivo</Label>
              <Select
                value={reason}
                onValueChange={(value) => setReason(value as InactiveReason)}
              >
                <SelectTrigger id="reason">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {reasons.map((r) => (
                    <SelectItem key={r.value} value={r.value}>
                      {r.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Notas (opcional)</Label>
              <Textarea
                id="notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Información adicional sobre la baja..."
                rows={3}
              />
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit" variant="destructive">
              Dar de Baja
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
