'use client'

import React from 'react'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Calendar, User, FileText, CheckCircle, XCircle } from 'lucide-react'
import { AbsenceJustificationWithDetails } from '@/lib/types'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'

interface JustificationsListProps {
    justifications: AbsenceJustificationWithDetails[]
    onApprove: (id: string) => void
    onReject: (id: string) => void
}

export function JustificationsList({ justifications, onApprove, onReject }: JustificationsListProps) {
    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'pending': return <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">Pendiente</Badge>
            case 'approved': return <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Aprobada</Badge>
            case 'rejected': return <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">Rechazada</Badge>
            default: return <Badge variant="outline">{status}</Badge>
        }
    }

    const getReasonLabel = (reason: string) => {
        const labels: Record<string, string> = {
            'illness': 'Enfermedad',
            'family_emergency': 'Emergencia Familiar',
            'medical_appointment': 'Turno Médico',
            'transport_issue': 'Problema de Transporte',
            'personal': 'Asuntos Personales',
            'other': 'Otro'
        }
        return labels[reason] || reason
    }

    return (
        <div className="rounded-md border bg-white dark:bg-slate-950">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Fecha Falta</TableHead>
                        <TableHead>Agente</TableHead>
                        <TableHead>Motivo</TableHead>
                        <TableHead>Descripción</TableHead>
                        <TableHead>Estado</TableHead>
                        <TableHead className="text-right">Acciones</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {justifications.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={6} className="h-24 text-center">
                                No hay justificaciones registradas.
                            </TableCell>
                        </TableRow>
                    ) : (
                        justifications.map((j) => (
                            <TableRow key={j.id}>
                                <TableCell className="font-medium">
                                    {format(new Date(j.absence_date), 'dd/MM/yyyy')}
                                </TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-2">
                                        <User className="w-4 h-4 text-slate-400" />
                                        {j.agent.name}
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <Badge variant="secondary">{getReasonLabel(j.reason)}</Badge>
                                </TableCell>
                                <TableCell className="max-w-[250px]">
                                    <p className="text-sm line-clamp-1 italic text-slate-600 dark:text-slate-400">
                                        "{j.description}"
                                    </p>
                                </TableCell>
                                <TableCell>
                                    {getStatusBadge(j.status)}
                                </TableCell>
                                <TableCell className="text-right">
                                    {j.status === 'pending' ? (
                                        <div className="flex justify-end gap-2">
                                            <Button
                                                size="sm"
                                                variant="ghost"
                                                className="text-red-600 hover:text-red-700 hover:bg-red-50"
                                                onClick={() => onReject(j.id)}
                                            >
                                                <XCircle className="w-4 h-4" />
                                            </Button>
                                            <Button
                                                size="sm"
                                                variant="ghost"
                                                className="text-green-600 hover:text-green-700 hover:bg-green-50"
                                                onClick={() => onApprove(j.id)}
                                            >
                                                <CheckCircle className="w-4 h-4" />
                                            </Button>
                                        </div>
                                    ) : (
                                        <span className="text-xs text-slate-400">Procesada</span>
                                    )}
                                </TableCell>
                            </TableRow>
                        ))
                    )}
                </TableBody>
            </Table>
        </div>
    )
}
