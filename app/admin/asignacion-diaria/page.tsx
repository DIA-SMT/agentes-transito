'use client'

import React, { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Calendar as CalendarIcon, ArrowLeft, RefreshCw, UserPlus, MapPin, LayoutGrid } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { assignmentsService } from '@/lib/services/assignments.service'
import { AssignmentWithDetails } from '@/lib/types'
import { DailyAssignmentsBoard } from '@/components/admin/daily-assignments-board'
import { toast } from 'sonner'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'

export default function AsignacionDiariaPage() {
    const [assignments, setAssignments] = useState<AssignmentWithDetails[]>([])
    const [loading, setLoading] = useState(true)
    const [selectedDate, setSelectedDate] = useState(new Date())

    const fetchData = async () => {
        setLoading(true)
        try {
            const data = await assignmentsService.getAllAssignments()
            setAssignments(data)
        } catch (error) {
            toast.error('Error al cargar asignaciones')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchData()
    }, [])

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
                            <LayoutGrid className="w-6 h-6 text-indigo-600" />
                            <h1 className="text-xl font-bold text-slate-900 dark:text-slate-50">Asignación Diaria</h1>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="text-sm font-medium bg-slate-100 dark:bg-slate-700 px-3 py-1 rounded-md flex items-center gap-2">
                            <CalendarIcon className="w-4 h-4 text-slate-500" />
                            {format(selectedDate, "eeee, d 'de' MMMM", { locale: es })}
                        </div>
                        <Button variant="outline" size="sm" onClick={fetchData} disabled={loading}>
                            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                        </Button>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                    <div>
                        <h2 className="text-2xl font-bold tracking-tight">Tablero de Operaciones</h2>
                        <p className="text-slate-500">Visualización de agentes en calle y turnos programados.</p>
                    </div>
                    <div className="flex gap-2">
                        <Button className="bg-indigo-600 hover:bg-indigo-700">
                            <UserPlus className="w-4 h-4 mr-2" />
                            Asignar Agente
                        </Button>
                    </div>
                </div>

                {loading ? (
                    <div className="h-64 flex items-center justify-center">
                        <RefreshCw className="w-8 h-8 text-slate-300 animate-spin" />
                    </div>
                ) : (
                    <DailyAssignmentsBoard assignments={assignments} />
                )}

                {/* Legend */}
                <div className="mt-8 p-4 bg-white dark:bg-slate-800 border rounded-lg flex flex-wrap gap-6 text-xs text-slate-500">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-amber-400" />
                        <span>Turno Mañana (06:00 - 14:00)</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-orange-400" />
                        <span>Turno Tarde (14:00 - 22:00)</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-indigo-400" />
                        <span>Turno Noche (22:00 - 06:00)</span>
                    </div>
                </div>
            </div>
        </div>
    )
}
