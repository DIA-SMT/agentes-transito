'use client'

import React, { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft, History, Clock, CheckCircle2, RefreshCw } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { breaksService } from '@/lib/services/breaks.service'
import { BreakSession, BreakSessionWithDetails, BreakType } from '@/lib/types'
import { BreakControlPanel } from '@/components/agent/break-control-panel'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { toast } from 'sonner'

export default function DescansosPage() {
    // Simulamos el ID del agente logueado (Juan Pérez ID: 1)
    const AGENT_ID = '1'

    const [activeBreak, setActiveBreak] = useState<BreakSession | null>(null)
    const [history, setHistory] = useState<BreakSessionWithDetails[]>([])
    const [loading, setLoading] = useState(true)

    const fetchData = async () => {
        setLoading(true)
        try {
            const [active, historyData] = await Promise.all([
                breaksService.getActiveBreak(AGENT_ID),
                breaksService.getBreakHistory(AGENT_ID)
            ])
            setActiveBreak(active)
            setHistory(historyData)
        } catch (error) {
            console.error('Error fetching breaks data:', error)
            toast.error('Error al cargar datos')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchData()
    }, [])

    const handleStartBreak = async (type: BreakType) => {
        try {
            await breaksService.startBreak(AGENT_ID, type)
            toast.success('Descanso iniciado')
            fetchData()
        } catch (error) {
            toast.error('No se pudo iniciar el descanso')
        }
    }

    const handleEndBreak = async (id: string) => {
        try {
            await breaksService.endBreak(id)
            toast.success('Descanso finalizado')
            fetchData()
        } catch (error) {
            toast.error('No se pudo finalizar el descanso')
        }
    }

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 pb-12">
            {/* Header */}
            <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/agente">
                            <Button variant="ghost" size="icon">
                                <ArrowLeft className="w-5 h-5" />
                            </Button>
                        </Link>
                        <h1 className="text-xl font-bold text-slate-900 dark:text-slate-50">Control de Descansos</h1>
                    </div>
                    <Button variant="outline" size="sm" onClick={fetchData} disabled={loading}>
                        <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                        Actualizar
                    </Button>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8 max-w-4xl">
                <div className="grid gap-8">
                    {/* Main Control */}
                    <section>
                        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                            <Clock className="w-5 h-5 text-blue-500" />
                            Gestión de Tiempo
                        </h2>
                        {loading ? (
                            <Card>
                                <CardContent className="h-48 flex items-center justify-center">
                                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                                </CardContent>
                            </Card>
                        ) : (
                            <BreakControlPanel
                                activeBreak={activeBreak}
                                onStart={handleStartBreak}
                                onEnd={handleEndBreak}
                            />
                        )}
                    </section>

                    {/* History */}
                    <section>
                        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                            <History className="w-5 h-5 text-slate-500" />
                            Historial de Hoy
                        </h3>
                        <Card>
                            <CardContent className="p-0">
                                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                                    {history.length === 0 ? (
                                        <div className="p-8 text-center text-slate-500">
                                            No hay registros de descansos para el día de hoy.
                                        </div>
                                    ) : (
                                        history.map((record) => (
                                            <div key={record.id} className="p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors">
                                                <div className="flex items-center gap-4">
                                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${record.type === 'lunch' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'}`}>
                                                        {record.type === 'lunch' ? <CheckCircle2 className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
                                                    </div>
                                                    <div>
                                                        <p className="font-medium text-slate-900 dark:text-slate-100 capitalize">
                                                            {record.type === 'lunch' ? 'Almuerzo' : 'Pausa Corta'}
                                                        </p>
                                                        <p className="text-xs text-slate-500">
                                                            {format(new Date(record.created_at), 'dd/MM/yyyy')} • {format(new Date(record.start_time), 'HH:mm')}
                                                            {record.end_time && ` - ${format(new Date(record.end_time), 'HH:mm')}`}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${record.status === 'completed' ? 'bg-slate-100 text-slate-600' : 'bg-amber-100 text-amber-700 animate-pulse'}`}>
                                                        {record.status === 'completed' ? 'Completado' : 'Activo'}
                                                    </span>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    </section>
                </div>
            </div>
        </div>
    )
}
