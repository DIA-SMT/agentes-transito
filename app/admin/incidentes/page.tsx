'use client'

import React, { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { AlertTriangle, ArrowLeft, Plus, Filter, Search } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { incidentsService } from '@/lib/services/incidents.service'
import { agentsService } from '@/lib/services/agents.service'
import { locationsService } from '@/lib/services/locations.service'
import { IncidentWithDetails, Agent, Location } from '@/lib/types'
import { IncidentsList } from '@/components/admin/incidents-list'
import { CreateIncidentDialog } from '@/components/admin/create-incident-dialog'
import { toast } from 'sonner'

export default function IncidentsPage() {
    const [incidents, setIncidents] = useState<IncidentWithDetails[]>([])
    const [agents, setAgents] = useState<Agent[]>([])
    const [locations, setLocations] = useState<Location[]>([])
    const [loading, setLoading] = useState(true)
    const [dialogOpen, setDialogOpen] = useState(false)
    const [searchTerm, setSearchTerm] = useState('')

    const fetchData = async () => {
        setLoading(true)
        try {
            const [incidentsData, agentsData, locationsData] = await Promise.all([
                incidentsService.getAllIncidents(),
                agentsService.getAllAgents(),
                locationsService.getAllLocations()
            ])
            setIncidents(incidentsData)
            setAgents(agentsData)
            setLocations(locationsData)
        } catch (error) {
            console.error('Error fetching incidents data:', error)
            toast.error('Error al cargar datos')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchData()
    }, [])

    const handleResolve = async (id: string) => {
        try {
            await incidentsService.resolveIncident(id, 'Incidente resuelto desde el panel administrativo.')
            toast.success('Incidente marcado como resuelto')
            fetchData()
        } catch (error) {
            toast.error('Error al resolver incidente')
        }
    }

    const handleCreate = async (data: any) => {
        try {
            await incidentsService.createIncident(data)
            toast.success('Incidente registrado correctamente')
            fetchData()
        } catch (error) {
            toast.error('Error al registrar incidente')
        }
    }

    const filteredIncidents = incidents.filter(i =>
        i.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        i.agent.name.toLowerCase().includes(searchTerm.toLowerCase())
    )

    const stats = {
        total: incidents.length,
        open: incidents.filter(i => i.status === 'open').length,
        resolved: incidents.filter(i => i.status === 'resolved').length,
    }

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 pb-12">
            {/* Navbar Minimal */}
            <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 sticky top-0 z-10">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/admin">
                            <Button variant="ghost" size="icon">
                                <ArrowLeft className="w-5 h-5" />
                            </Button>
                        </Link>
                        <div className="flex items-center gap-2">
                            <AlertTriangle className="w-6 h-6 text-red-600" />
                            <h1 className="text-xl font-bold text-slate-900 dark:text-slate-50">Control de Incidentes</h1>
                        </div>
                    </div>
                    <Button onClick={() => setDialogOpen(true)} className="bg-red-600 hover:bg-red-700 text-white">
                        <Plus className="w-4 h-4 mr-2" />
                        Nuevo Incidente
                    </Button>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">
                {/* Quick Stats */}
                <div className="grid gap-6 md:grid-cols-3 mb-8">
                    <Card className="border-l-4 border-l-red-500">
                        <CardHeader className="py-4">
                            <CardTitle className="text-xs font-semibold uppercase text-slate-500">Total Abiertos</CardTitle>
                            <div className="text-2xl font-bold text-red-600">{stats.open}</div>
                        </CardHeader>
                    </Card>
                    <Card className="border-l-4 border-l-green-500">
                        <CardHeader className="py-4">
                            <CardTitle className="text-xs font-semibold uppercase text-slate-500">Resueltos</CardTitle>
                            <div className="text-2xl font-bold text-green-600">{stats.resolved}</div>
                        </CardHeader>
                    </Card>
                    <Card>
                        <CardHeader className="py-4">
                            <CardTitle className="text-xs font-semibold uppercase text-slate-500">Total Reportados</CardTitle>
                            <div className="text-2xl font-bold">{stats.total}</div>
                        </CardHeader>
                    </Card>
                </div>

                {/* Filters */}
                <div className="flex flex-col md:flex-row gap-4 mb-6">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <Input
                            placeholder="Buscar por agente o descripción..."
                            className="pl-10"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <Button variant="outline">
                        <Filter className="w-4 h-4 mr-2" />
                        Filtros Avanzados
                    </Button>
                </div>

                {/* List */}
                {loading ? (
                    <div className="h-64 flex items-center justify-center">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600"></div>
                    </div>
                ) : (
                    <IncidentsList
                        incidents={filteredIncidents}
                        onResolve={handleResolve}
                    />
                )}
            </div>

            <CreateIncidentDialog
                isOpen={dialogOpen}
                onClose={() => setDialogOpen(false)}
                onConfirm={handleCreate}
                agents={agents}
                locations={locations}
            />
        </div>
    )
}
