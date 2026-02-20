'use client'

import React, { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Coffee, Utensils, Clock, StopCircle, PlayCircle, History, CheckCircle2 } from 'lucide-react'
import { BreakSession, BreakType } from '@/lib/types'
import { format, differenceInSeconds } from 'date-fns'
import { es } from 'date-fns/locale'

interface BreakControlPanelProps {
    activeBreak: BreakSession | null
    onStart: (type: BreakType) => Promise<void>
    onEnd: (id: string) => Promise<void>
}

export function BreakControlPanel({ activeBreak, onStart, onEnd }: BreakControlPanelProps) {
    const [elapsedTime, setElapsedTime] = useState(0)

    useEffect(() => {
        let interval: NodeJS.Timeout
        if (activeBreak && activeBreak.status === 'active') {
            const start = new Date(activeBreak.start_time)
            interval = setInterval(() => {
                setElapsedTime(differenceInSeconds(new Date(), start))
            }, 1000)
        } else {
            setElapsedTime(0)
        }
        return () => clearInterval(interval)
    }, [activeBreak])

    const formatElapsedTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60)
        const secs = seconds % 60
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
    }

    return (
        <div className="space-y-6">
            <Card className={`border-2 transition-colors ${activeBreak ? 'border-amber-500 bg-amber-50/30' : 'border-slate-200'}`}>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Clock className={`w-5 h-5 ${activeBreak ? 'text-amber-600' : 'text-slate-400'}`} />
                        Estado de Descanso
                    </CardTitle>
                    <CardDescription>
                        {activeBreak ? 'Tienes un descanso activo en curso.' : 'No tienes descansos activos en este momento.'}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {activeBreak ? (
                        <div className="flex flex-col items-center py-6 gap-4">
                            <div className="text-5xl font-mono font-bold text-amber-600 tabular-nums">
                                {formatElapsedTime(elapsedTime)}
                            </div>
                            <div className="flex items-center gap-2 text-sm text-slate-500">
                                <Badge variant="outline" className="bg-amber-100 text-amber-700 capitalize">
                                    {activeBreak.type === 'lunch' ? 'Almuerzo' : 'Pausa Corta'}
                                </Badge>
                                <span>Iniciado a las {format(new Date(activeBreak.start_time), 'HH:mm')}</span>
                            </div>
                            <Button
                                variant="destructive"
                                size="lg"
                                className="mt-4 w-full sm:w-auto"
                                onClick={() => onEnd(activeBreak.id)}
                            >
                                <StopCircle className="w-5 h-5 mr-2" />
                                Finalizar Descanso
                            </Button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4">
                            <Button
                                variant="outline"
                                size="lg"
                                className="h-32 flex flex-col gap-2 hover:border-blue-500 hover:bg-blue-50/50 group"
                                onClick={() => onStart('short_pause')}
                            >
                                <Coffee className="w-8 h-8 text-blue-500 group-hover:scale-110 transition-transform" />
                                <div className="text-center">
                                    <span className="block font-bold">Pausa Corta</span>
                                    <span className="text-xs text-slate-500">Duración: 15 min aprox.</span>
                                </div>
                            </Button>
                            <Button
                                variant="outline"
                                size="lg"
                                className="h-32 flex flex-col gap-2 hover:border-green-500 hover:bg-green-50/50 group"
                                onClick={() => onStart('lunch')}
                            >
                                <Utensils className="w-8 h-8 text-green-500 group-hover:scale-110 transition-transform" />
                                <div className="text-center">
                                    <span className="block font-bold">Almuerzo</span>
                                    <span className="text-xs text-slate-500">Duración: 30-45 min aprox.</span>
                                </div>
                            </Button>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}

function Badge({ children, variant, className }: any) {
    return (
        <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${className}`}>
            {children}
        </span>
    )
}
