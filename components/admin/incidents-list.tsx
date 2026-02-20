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
import { AlertTriangle, MapPin, User, CheckCircle, Clock } from 'lucide-react'
import { IncidentWithDetails, IncidentSeverity, IncidentStatus } from '@/lib/types'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'

interface IncidentsListProps {
    incidents: IncidentWithDetails[]
    onResolve: (id: string) => void
}

export function IncidentsList({ incidents, onResolve }: IncidentsListProps) {
    const getSeverityBadge = (severity: IncidentSeverity) => {
        switch (severity) {
            case 'low': return <Badge variant="secondary" className="bg-blue-100 text-blue-700">Baja</Badge>
            case 'medium': return <Badge variant="secondary" className="bg-amber-100 text-amber-700">Media</Badge>
            case 'high': return <Badge variant="secondary" className="bg-orange-100 text-orange-700">Alta</Badge>
            case 'critical': return <Badge variant="destructive" className="animate-pulse">Crítica</Badge>
            default: return <Badge variant="outline">{severity}</Badge>
        }
    }

    const getStatusBadge = (status: IncidentStatus) => {
        switch (status) {
            case 'open': return <Badge className="bg-red-500">Abierto</Badge>
            case 'in_review': return <Badge className="bg-blue-500">En Revisión</Badge>
            case 'resolved': return <Badge className="bg-green-500">Resuelto</Badge>
            case 'closed': return <Badge variant="outline">Cerrado</Badge>
            default: return <Badge variant="outline">{status}</Badge>
        }
    }

    const getTypeLabel = (type: string) => {
        const labels: Record<string, string> = {
            'traffic_accident': 'Accidente de Tránsito',
            'agent_misconduct': 'Conducta Agente',
            'equipment_failure': 'Falla de Equipo',
            'public_complaint': 'Queja Ciudadana',
            'security_threat': 'Amenaza de Seguridad',
            'other': 'Otro'
        }
        return labels[type] || type
    }

    return (
        <div className="rounded-md border bg-white dark:bg-slate-950">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Fecha</TableHead>
                        <TableHead>Tipo / Gravedad</TableHead>
                        <TableHead>Agente / Ubicación</TableHead>
                        <TableHead>Descripción</TableHead>
                        <TableHead>Estado</TableHead>
                        <TableHead className="text-right">Acción</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {incidents.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={6} className="h-24 text-center">
                                No se encontraron incidentes.
                            </TableCell>
                        </TableRow>
                    ) : (
                        incidents.map((incident) => (
                            <TableRow key={incident.id}>
                                <TableCell>
                                    <div className="flex flex-col text-xs">
                                        <span className="font-medium">{format(new Date(incident.created_at), 'dd/MM/yyyy')}</span>
                                        <span className="text-slate-500">{format(new Date(incident.created_at), 'HH:mm')}</span>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <div className="flex flex-col gap-1">
                                        <span className="text-sm font-medium">{getTypeLabel(incident.type)}</span>
                                        <div>{getSeverityBadge(incident.severity)}</div>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <div className="flex flex-col gap-1 text-xs">
                                        <div className="flex items-center gap-1">
                                            <User className="w-3 h-3 text-slate-400" />
                                            {incident.agent.name}
                                        </div>
                                        {incident.location && (
                                            <div className="flex items-center gap-1">
                                                <MapPin className="w-3 h-3 text-slate-400" />
                                                {incident.location.name}
                                            </div>
                                        )}
                                    </div>
                                </TableCell>
                                <TableCell className="max-w-[250px]">
                                    <p className="text-sm line-clamp-2" title={incident.description}>
                                        {incident.description}
                                    </p>
                                </TableCell>
                                <TableCell>
                                    {getStatusBadge(incident.status)}
                                </TableCell>
                                <TableCell className="text-right">
                                    {incident.status !== 'resolved' && (
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => onResolve(incident.id)}
                                            className="border-green-200 text-green-700 hover:bg-green-50"
                                        >
                                            <CheckCircle className="w-4 h-4 mr-1" />
                                            Resolver
                                        </Button>
                                    )}
                                    {incident.status === 'resolved' && (
                                        <div className="flex items-center justify-end text-xs text-green-600 gap-1">
                                            <CheckCircle className="w-3 h-3" />
                                            Finalizado
                                        </div>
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
