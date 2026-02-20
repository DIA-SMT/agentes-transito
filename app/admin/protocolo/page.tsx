'use client'

import React, { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Book, Gavel, ArrowLeft, RefreshCw, Scale, AlertCircle } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { protocolService } from '@/lib/services/protocol.service'
import { ProtocolRule, SanctionRecordWithDetails } from '@/lib/types'
import { ProtocolRulesList } from '@/components/admin/protocol-rules-list'
import { SanctionsLog } from '@/components/admin/sanctions-log'
import { toast } from 'sonner'

export default function ProtocoloPage() {
    const [rules, setRules] = useState<ProtocolRule[]>([])
    const [sanctions, setSanctions] = useState<SanctionRecordWithDetails[]>([])
    const [loading, setLoading] = useState(true)

    const fetchData = async () => {
        setLoading(true)
        try {
            const [rulesData, sanctionsData] = await Promise.all([
                protocolService.getProtocolRules(),
                protocolService.getSanctions()
            ])
            setRules(rulesData)
            setSanctions(sanctionsData)
        } catch (error) {
            toast.error('Error al cargar datos del protocolo')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchData()
    }, [])

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 pb-12">
            {/* Header */}
            <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 sticky top-0 z-10">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/admin">
                            <Button variant="ghost" size="icon">
                                <ArrowLeft className="w-5 h-5" />
                            </Button>
                        </Link>
                        <div className="flex items-center gap-2">
                            <Scale className="w-6 h-6 text-slate-900 dark:text-slate-100" />
                            <h1 className="text-xl font-bold text-slate-900 dark:text-slate-50">Protocolo y Sanciones</h1>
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
                    <Card className="bg-slate-900 text-white md:col-span-1">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-xs font-medium text-slate-400 uppercase">Artículos del Protocolo</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold">{rules.length}</div>
                        </CardContent>
                    </Card>
                    <Card className="md:col-span-1 border-l-4 border-l-red-500">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-xs font-medium text-slate-500 uppercase">Sanciones Aplicadas (Global)</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold text-red-600">{sanctions.length}</div>
                        </CardContent>
                    </Card>

                    <div className="md:col-span-2 p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg flex gap-3">
                        <AlertCircle className="w-6 h-6 text-amber-600 flex-shrink-0" />
                        <div>
                            <p className="text-sm font-semibold text-amber-900 dark:text-amber-100">Recordatorio Legal</p>
                            <p className="text-xs text-amber-700 dark:text-amber-300">
                                Toda sanción debe ser notificada electrónicamente y por escrito al agente involucrado dentro de las 48hs de ocurrido el hecho.
                            </p>
                        </div>
                    </div>
                </div>

                <Tabs defaultValue="reglas" className="space-y-4">
                    <TabsList className="bg-white dark:bg-slate-800 border">
                        <TabsTrigger value="reglas" className="flex items-center gap-2">
                            <Book className="w-4 h-4" />
                            Reglas y Normativas
                        </TabsTrigger>
                        <TabsTrigger value="registro" className="flex items-center gap-2">
                            <Gavel className="w-4 h-4" />
                            Registro de Sanciones
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="reglas" className="mt-0">
                        <Card>
                            <CardHeader>
                                <CardTitle>Protocolo Formal de Conducta</CardTitle>
                                <CardDescription>
                                    Guía normativa para el correcto desempeño de las funciones de Inspector de Tránsito.
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                {loading ? (
                                    <div className="h-64 flex items-center justify-center">
                                        <RefreshCw className="w-8 h-8 text-slate-300 animate-spin" />
                                    </div>
                                ) : (
                                    <ProtocolRulesList rules={rules} />
                                )}
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="registro" className="mt-0">
                        <Card>
                            <CardHeader>
                                <CardTitle>Libro de Sanciones</CardTitle>
                                <CardDescription>
                                    Historial detallado de medidas disciplinarias aplicadas y el estado de sus apelaciones.
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                {loading ? (
                                    <div className="h-64 flex items-center justify-center">
                                        <RefreshCw className="w-8 h-8 text-slate-300 animate-spin" />
                                    </div>
                                ) : (
                                    <SanctionsLog sanctions={sanctions} />
                                )}
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    )
}
