'use client'

import React, { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft, FileCheck, RefreshCw, Filter, Search } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { absencesService } from '@/lib/services/absences.service'
import { AbsenceJustificationWithDetails } from '@/lib/types'
import { JustificationsList } from '@/components/rrhh/justifications-list'
import { toast } from 'sonner'

export default function JustificacionesRRHHPage() {
    const [justifications, setJustifications] = useState<AbsenceJustificationWithDetails[]>([])
    const [loading, setLoading] = useState(true)
    const [searchTerm, setSearchTerm] = useState('')

    const fetchData = async () => {
        setLoading(true)
        try {
            const data = await absencesService.getAllJustifications()
            setJustifications(data)
        } catch (error) {
            console.error('Error fetching justifications:', error)
            toast.error('Error al cargar justificaciones')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchData()
    }, [])

    const handleApprove = async (id: string) => {
        try {
            await absencesService.updateStatus(id, 'approved', 'Aprobado por el departamento de RRHH.')
            toast.success('Justificación aprobada')
            fetchData()
        } catch (error) {
            toast.error('Error al procesar')
        }
    }

    const handleReject = async (id: string) => {
        try {
            await absencesService.updateStatus(id, 'rejected', 'Rechazado por falta de documentación probatoria.')
            toast.info('Justificación rechazada')
            fetchData()
        } catch (error) {
            toast.error('Error al procesar')
        }
    }

    const filtered = justifications.filter(j =>
        j.agent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        j.description.toLowerCase().includes(searchTerm.toLowerCase())
    )

    const stats = {
        pending: justifications.filter(j => j.status === 'pending').length,
        total: justifications.length
    }

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 pb-12">
            {/* Header */}
            <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 sticky top-0 z-10">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/rrhh">
                            <Button variant="ghost" size="icon">
                                <ArrowLeft className="w-5 h-5" />
                            </Button>
                        </Link>
                        <div className="flex items-center gap-2">
                            <FileCheck className="w-6 h-6 text-blue-600" />
                            <h1 className="text-xl font-bold text-slate-900 dark:text-slate-50">Justificación de Faltas</h1>
                        </div>
                    </div>
                    <Button variant="outline" size="sm" onClick={fetchData} disabled={loading}>
                        <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                        Actualizar
                    </Button>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">
                <div className="grid gap-6 md:grid-cols-4 mb-8">
                    <Card className="md:col-span-1">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-xs font-medium text-slate-500 uppercase">Pendientes de Revisión</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold text-amber-600">{stats.pending}</div>
                        </CardContent>
                    </Card>
                    <Card className="md:col-span-1 text-slate-100 bg-blue-600 dark:bg-blue-700">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-xs font-medium text-blue-100 uppercase">Total Recibidas</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold">{stats.total}</div>
                        </CardContent>
                    </Card>

                    <div className="md:col-span-2 flex items-end gap-4">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <Input
                                placeholder="Buscar por agente o motivo..."
                                className="pl-10"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <Button variant="outline">
                            <Filter className="w-4 h-4 mr-2" />
                            Filtros
                        </Button>
                    </div>
                </div>

                <Card>
                    <CardContent className="pt-6">
                        {loading ? (
                            <div className="h-48 flex items-center justify-center">
                                <RefreshCw className="w-8 h-8 text-slate-300 animate-spin" />
                            </div>
                        ) : (
                            <JustificationsList
                                justifications={filtered}
                                onApprove={handleApprove}
                                onReject={handleReject}
                            />
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
