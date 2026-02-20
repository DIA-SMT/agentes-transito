'use client'

import React, { useState } from 'react'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { PendingApprovalWithDetails } from '@/lib/types'
import { AlertCircle, CheckCircle2 } from 'lucide-react'

interface ApproveEventDialogProps {
    approval: PendingApprovalWithDetails | null
    isOpen: boolean
    onClose: () => void
    onConfirm: (notes: string) => void
    mode: 'approve' | 'reject'
}

export function ApproveEventDialog({ approval, isOpen, onClose, onConfirm, mode }: ApproveEventDialogProps) {
    const [notes, setNotes] = useState('')
    const [loading, setLoading] = useState(false)

    const handleConfirm = async () => {
        if (!approval) return
        setLoading(true)
        try {
            await onConfirm(notes)
            setNotes('')
            onClose()
        } finally {
            setLoading(false)
        }
    }

    if (!approval) return null

    const isApprove = mode === 'approve'

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        {isApprove ? (
                            <CheckCircle2 className="w-5 h-5 text-green-600" />
                        ) : (
                            <AlertCircle className="w-5 h-5 text-red-600" />
                        )}
                        {isApprove ? 'Confirmar Aprobación' : 'Confirmar Rechazo'}
                    </DialogTitle>
                    <DialogDescription>
                        {isApprove
                            ? '¿Está seguro de que desea autorizar este evento excepcional?'
                            : 'Por favor, indique los motivos del rechazo de esta solicitud.'}
                    </DialogDescription>
                </DialogHeader>

                <div className="grid gap-4 py-4">
                    <div className="space-y-2 rounded-md bg-slate-50 dark:bg-slate-900 p-3 text-sm">
                        <div className="flex justify-between">
                            <span className="text-slate-500">Solicitante:</span>
                            <span className="font-medium text-slate-900 dark:text-slate-100">{approval.agent.name}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                            <span className="text-slate-500">Evento:</span>
                            <span className="font-medium uppercase">{approval.event_type}</span>
                        </div>
                        <p className="mt-2 text-slate-600 dark:text-slate-400 italic">"{approval.description}"</p>
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="notes">
                            {isApprove ? 'Notas de autorización (opcional)' : 'Motivo del rechazo (obligatorio)'}
                        </Label>
                        <Textarea
                            id="notes"
                            placeholder={isApprove ? 'Agregar observaciones adicionales...' : 'Explicar por qué se rechaza la solicitud...'}
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            className="resize-none"
                            rows={3}
                        />
                    </div>
                </div>

                <DialogFooter>
                    <Button variant="ghost" onClick={onClose} disabled={loading}>
                        Cancelar
                    </Button>
                    <Button
                        variant={isApprove ? 'default' : 'destructive'}
                        onClick={handleConfirm}
                        disabled={loading || (!isApprove && !notes.trim())}
                        className={isApprove ? 'bg-green-600 hover:bg-green-700 text-white' : ''}
                    >
                        {loading ? 'Procesando...' : isApprove ? 'Aprobar Solicitud' : 'Rechazar Solicitud'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
