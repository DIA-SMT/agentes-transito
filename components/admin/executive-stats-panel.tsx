'use client'

import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { AlertCircle, Coffee, ShieldCheck, FileWarning, Scale } from 'lucide-react'

interface ExecutiveStatsPanelProps {
    stats: {
        openIncidents: number
        activeBreaks: number
        pendingApprovals: number
        pendingJustifications: number
    }
}

export function ExecutiveStatsPanel({ stats }: ExecutiveStatsPanelProps) {
    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
            <Card className="bg-red-50 dark:bg-red-950/20 border-red-100 dark:border-red-900">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-red-600 dark:text-red-400">Incidentes Abiertos</CardTitle>
                    <AlertCircle className="w-4 h-4 text-red-600" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-red-700 dark:text-red-300">{stats.openIncidents}</div>
                    <p className="text-[10px] text-red-600/70 mt-1 uppercase font-bold tracking-tighter">Acción requerida inmediata</p>
                </CardContent>
            </Card>

            <Card className="bg-amber-50 dark:bg-amber-950/20 border-amber-100 dark:border-amber-900">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-amber-600 dark:text-amber-400">Agentes en Descanso</CardTitle>
                    <Coffee className="w-4 h-4 text-amber-600" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-amber-700 dark:text-amber-300">{stats.activeBreaks}</div>
                    <p className="text-[10px] text-amber-600/70 mt-1 uppercase font-bold tracking-tighter">Capacidad operativa reducida</p>
                </CardContent>
            </Card>

            <Card className="bg-indigo-50 dark:bg-indigo-950/20 border-indigo-100 dark:border-indigo-900">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-indigo-600 dark:text-indigo-400">Autorizaciones Pend.</CardTitle>
                    <ShieldCheck className="w-4 h-4 text-indigo-600" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-indigo-700 dark:text-indigo-300">{stats.pendingApprovals}</div>
                    <p className="text-[10px] text-indigo-600/70 mt-1 uppercase font-bold tracking-tighter">Eventos fuera de protocolo</p>
                </CardContent>
            </Card>

            <Card className="bg-slate-900 text-white">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-slate-400">Normativa Vigente</CardTitle>
                    <Scale className="w-4 h-4 text-slate-400" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">Activa</div>
                    <p className="text-[10px] text-slate-500 mt-1 uppercase font-bold tracking-tighter">Protocolo SMT v2.4</p>
                </CardContent>
            </Card>
        </div>
    )
}
