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
import { SanctionRecordWithDetails } from '@/lib/types'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { FileWarning, User, Gavel } from 'lucide-react'

interface SanctionsLogProps {
    sanctions: SanctionRecordWithDetails[]
}

export function SanctionsLog({ sanctions }: SanctionsLogProps) {
    const getSanctionLevel = (type: string) => {
        switch (type) {
            case 'warning': return 'Leve'
            case 'written_warning': return 'Moderada'
            case 'suspension': return 'Grave'
            case 'dismissal': return 'Muy Grave'
            default: return 'Normal'
        }
    }

    return (
        <div className="rounded-md border">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Fecha Aplicación</TableHead>
                        <TableHead>Agente</TableHead>
                        <TableHead>Sanción / Nivel</TableHead>
                        <TableHead>Descripción / Causa</TableHead>
                        <TableHead>Apelación</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {sanctions.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={5} className="h-24 text-center">
                                No hay registros de sanciones aplicadas.
                            </TableCell>
                        </TableRow>
                    ) : (
                        sanctions.map((s) => (
                            <TableRow key={s.id}>
                                <TableCell className="text-xs">
                                    {format(new Date(s.created_at), 'dd MMM yyyy, HH:mm', { locale: es })}
                                </TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-2">
                                        <User className="w-3 h-3 text-slate-400" />
                                        <span className="font-medium">{s.agent.name}</span>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <div className="flex flex-col gap-1">
                                        <span className="text-sm font-semibold capitalize">{s.sanction_type.replace('_', ' ')}</span>
                                        <span className="text-[10px] uppercase font-bold text-slate-400">{getSanctionLevel(s.sanction_type)}</span>
                                    </div>
                                </TableCell>
                                <TableCell className="max-w-[200px]">
                                    <p className="text-xs line-clamp-2">{s.description}</p>
                                </TableCell>
                                <TableCell>
                                    {s.appeal_status === 'pending' ? (
                                        <Badge variant="outline" className="bg-amber-100 text-amber-700 animate-pulse border-amber-200">En Proceso</Badge>
                                    ) : s.appeal_status === 'accepted' ? (
                                        <Badge variant="outline" className="bg-green-100 text-green-700 border-green-200">Revocada</Badge>
                                    ) : s.appeal_status === 'rejected' ? (
                                        <Badge variant="outline" className="bg-red-100 text-red-700 border-red-200">Confirmada</Badge>
                                    ) : (
                                        <span className="text-[10px] text-slate-400 uppercase font-medium">Sin apelación</span>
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
