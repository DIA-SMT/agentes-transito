'use client'

import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { User, MapPin, Clock, Calendar } from 'lucide-react'
import { AssignmentWithDetails } from '@/lib/types'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'

interface DailyAssignmentsBoardProps {
    assignments: AssignmentWithDetails[]
}

export function DailyAssignmentsBoard({ assignments }: DailyAssignmentsBoardProps) {
    // Dividir asignaciones por turnos (Mañana, Tarde, Noche)
    const getTurno = (date: string) => {
        const hour = new Date(date).getUTCHours() - 3 // Ajuste aproximado Argentina
        if (hour >= 6 && hour < 14) return 'Mañana'
        if (hour >= 14 && hour < 22) return 'Tarde'
        return 'Noche'
    }

    const sections = ['Mañana', 'Tarde', 'Noche']

    return (
        <div className="grid gap-6 md:grid-cols-3">
            {sections.map(section => {
                const sectionAssignments = assignments.filter(a => getTurno(a.scheduled_start) === section)

                return (
                    <div key={section} className="space-y-4">
                        <h3 className="font-bold text-slate-500 uppercase text-xs tracking-widest flex items-center gap-2 px-1">
                            <div className={`w-2 h-2 rounded-full ${section === 'Mañana' ? 'bg-amber-400' : section === 'Tarde' ? 'bg-orange-400' : 'bg-indigo-400'}`} />
                            Turno {section}
                        </h3>

                        <div className="space-y-3">
                            {sectionAssignments.length === 0 ? (
                                <div className="rounded-lg border-2 border-dashed p-8 text-center text-slate-400 text-xs italic">
                                    Sin asignaciones
                                </div>
                            ) : (
                                sectionAssignments.map(a => (
                                    <Card key={a.id} className="hover:shadow-md transition-shadow cursor-default border-slate-200 dark:border-slate-800">
                                        <CardHeader className="p-3 pb-0">
                                            <div className="flex justify-between items-start">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                                                        <User className="w-4 h-4 text-slate-500" />
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-bold leading-tight">{a.agent.name}</p>
                                                        <p className="text-[10px] text-slate-500">Agente de Tránsito</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </CardHeader>
                                        <CardContent className="p-3 pt-2 space-y-2">
                                            <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                                                <MapPin className="w-3 h-3 flex-shrink-0" />
                                                <span className="truncate">{a.location.name}</span>
                                            </div>
                                            <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                                                <Clock className="w-3 h-3 flex-shrink-0" />
                                                <span>{format(new Date(a.scheduled_start), 'HH:mm')} - {format(new Date(a.scheduled_end), 'HH:mm')}</span>
                                            </div>
                                            <div className="pt-1">
                                                <Badge variant="outline" className="text-[10px] py-0 h-4 bg-slate-50 text-slate-500">
                                                    Confirmado
                                                </Badge>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))
                            )}
                        </div>
                    </div>
                )
            })}
        </div>
    )
}
