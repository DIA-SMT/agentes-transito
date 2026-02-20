'use client'

import React, { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft, History, FileWarning, RefreshCw, CheckCircle2, Clock, XCircle } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { absencesService } from '@/lib/services/absences.service'
import { AbsenceJustification } from '@/lib/types'
import { AbsenceJustificationForm } from '@/components/agent/absence-justification-form'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { toast } from 'sonner'

export default function AgenteAusenciasPage() {
    const AGENT_ID = '1' // Juan Pérez

    const [history, setHistory] = useState<AbsenceJustification[]>([])
    const [loading, setLoading] = useState(true)

    const fetchData = async () => {
        setLoading(true)
        try {
            const data = await absencesService.getJustificationsByAgent(AGENT_ID)
            setHistory(data)
        } catch (error) {
            toast.error('Error al cargar historial')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchData()
    }, [])

    const handleSubmitAction = async (data: any) => {
        try {
            await absencesService.createJustification({
                ...data,
                agent_id: AGENT_ID
            })
            toast.success('Justificación enviada correctamente')
            fetchData()
        } catch (error) {
            toast.error('Error al enviar')
        }
    }

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'approved': return <CheckCircle2 className="w-4 h-4 text-green-500" />
            case 'rejected': return <XCircle className="w-4 h-4 text-red-500" />
            default: return <Clock className="w-4 h-4 text-amber-500" />
        }
    }

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 pb-12">
            <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/agente">
                            <Button variant="ghost" size="icon">
                                <ArrowLeft className="w-5 h-5" />
                            </Button>
                        </Link>
                        <h1 className="text-xl font-bold text-slate-900 dark:text-slate-50">Mis Inasistencias</h1>
                    </div>
                    <Button variant="outline" size="sm" onClick={fetchData} disabled={loading}>
                        <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                        Actualizar
                    </Button>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8 max-w-5xl">
                <div className="grid gap-8 md:grid-cols-5">
                    {/* Form */}
                    <div className="md:col-span-2">
                        <AbsenceJustificationForm onSubmit={handleSubmitAction} />
                    </div>

                    {/* History */}
                    <div className="md:col-span-3">
                        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                            <History className="w-5 h-5 text-slate-500" />
                            Historial de Solicitudes
                        </h3>
                        <Card>
                            <CardContent className="p-0">
                                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                                    {loading ? (
                                        <div className="p-12 text-center">
                                            <RefreshCw className="w-6 h-6 animate-spin mx-auto text-slate-300" />
                                        </div>
                                    ) : history.length === 0 ? (
                                        <div className="p-8 text-center text-slate-500 text-sm">
                                            No has enviado justificaciones anteriormente.
                                        </div>
                                    ) : (
                                        history.map((j) => (
                                            <div key={j.id} className="p-4 hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors">
                                                <div className="flex items-center justify-between mb-2">
                                                    <span className="text-sm font-semibold">
                                                        Falta del {format(new Date(j.absence_date), 'dd/MM/yyyy')}
                                                    </span>
                                                    <div className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider">
                                                        {getStatusIcon(j.status)}
                                                        <span className={
                                                            j.status === 'approved' ? 'text-green-600' :
                                                                j.status === 'rejected' ? 'text-red-600' : 'text-amber-600'
                                                        }>
                                                            {j.status === 'approved' ? 'Aprobada' :
                                                                j.status === 'rejected' ? 'Rechazada' : 'Pendiente'}
                                                        </span>
                                                    </div>
                                                </div>
                                                <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 italic mb-1">
                                                    "{j.description}"
                                                </p>
                                                {j.reviewer_notes && (
                                                    <div className="mt-2 text-xs bg-slate-100 dark:bg-slate-800 p-2 rounded border-l-2 border-slate-400">
                                                        <span className="font-semibold block mb-1">Nota de RRHH:</span>
                                                        {j.reviewer_notes}
                                                    </div>
                                                )}
                                            </div>
                                        ))
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    )
}
