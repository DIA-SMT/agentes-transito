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
import { Calendar, User, Info, CheckCircle2, XCircle } from 'lucide-react'
import { PendingApprovalWithDetails } from '@/lib/types'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'

interface PendingApprovalsListProps {
    approvals: PendingApprovalWithDetails[]
    onApprove: (approval: PendingApprovalWithDetails) => void
    onReject: (approval: PendingApprovalWithDetails) => void
}

export function PendingApprovalsList({ approvals, onApprove, onReject }: PendingApprovalsListProps) {
    const getEventTypeLabel = (type: string) => {
        const labels: Record<string, string> = {
            'overtime': 'Horas Extra',
            'location_change': 'Cambio de Puesto',
            'early_leave': 'Salida Anticipada',
            'special_assignment': 'Asignación Especial',
            'emergency_protocol': 'Protocolo de Emergencia'
        }
        return labels[type] || type
    }

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'pending':
                return <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">Pendiente</Badge>
            case 'approved':
                return <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Aprobado</Badge>
            case 'rejected':
                return <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">Rechazado</Badge>
            default:
                return <Badge variant="outline">{status}</Badge>
        }
    }

    return (
        <div className="rounded-md border">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Fecha Solicitud</TableHead>
                        <TableHead>Agente</TableHead>
                        <TableHead>Tipo de Evento</TableHead>
                        <TableHead>Descripción</TableHead>
                        <TableHead>Estado</TableHead>
                        <TableHead className="text-right">Acciones</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {approvals.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={6} className="h-24 text-center">
                                No hay solicitudes pendientes de autorización.
                            </TableCell>
                        </TableRow>
                    ) : (
                        approvals.map((approval) => (
                            <TableRow key={approval.id}>
                                <TableCell className="font-medium">
                                    <div className="flex items-center gap-2">
                                        <Calendar className="w-4 h-4 text-slate-400" />
                                        {format(new Date(approval.created_at), "d 'de' MMM, HH:mm", { locale: es })}
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-2">
                                        <User className="w-4 h-4 text-slate-400" />
                                        {approval.agent.name}
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <Badge variant="secondary">
                                        {getEventTypeLabel(approval.event_type)}
                                    </Badge>
                                </TableCell>
                                <TableCell className="max-w-[300px]">
                                    <div className="flex items-start gap-2">
                                        <Info className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" />
                                        <span className="text-sm line-clamp-2">{approval.description}</span>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    {getStatusBadge(approval.status)}
                                </TableCell>
                                <TableCell className="text-right">
                                    {approval.status === 'pending' && (
                                        <div className="flex justify-end gap-2">
                                            <Button
                                                size="sm"
                                                variant="ghost"
                                                className="text-red-600 hover:text-red-700 hover:bg-red-50"
                                                onClick={() => onReject(approval)}
                                            >
                                                <XCircle className="w-4 h-4 mr-1" />
                                                Rechazar
                                            </Button>
                                            <Button
                                                size="sm"
                                                variant="ghost"
                                                className="text-green-600 hover:text-green-700 hover:bg-green-50"
                                                onClick={() => onApprove(approval)}
                                            >
                                                <CheckCircle2 className="w-4 h-4 mr-1" />
                                                Aprobar
                                            </Button>
                                        </div>
                                    )}
                                    {approval.status !== 'pending' && (
                                        <span className="text-xs text-slate-500 italic">
                                            Procesado por {approval.authorized_by}
                                        </span>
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
