'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { AbsenceReason } from '@/lib/types'
import { FileText, Send } from 'lucide-react'

interface AbsenceJustificationFormProps {
    onSubmit: (data: any) => Promise<void>
}

export function AbsenceJustificationForm({ onSubmit }: AbsenceJustificationFormProps) {
    const [formData, setFormData] = useState({
        absence_date: new Date().toISOString().split('T')[0],
        reason: 'illness' as AbsenceReason,
        description: '',
    })

    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!formData.description) return
        setLoading(true)
        try {
            await onSubmit(formData)
            setFormData({
                absence_date: new Date().toISOString().split('T')[0],
                reason: 'illness',
                description: '',
            })
        } finally {
            setLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <Card>
                <CardHeader>
                    <CardTitle className="text-lg">Nueva Justificación</CardTitle>
                    <CardDescription>
                        Si faltaste a un turno asignado, por favor envía tu justificación aquí.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="date">Fecha de la inasistencia</Label>
                            <Input
                                id="date"
                                type="date"
                                value={formData.absence_date}
                                onChange={(e) => setFormData({ ...formData, absence_date: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="reason">Motivo principal</Label>
                            <Select
                                value={formData.reason}
                                onValueChange={(val: AbsenceReason) => setFormData({ ...formData, reason: val })}
                            >
                                <SelectTrigger id="reason">
                                    <SelectValue placeholder="Seleccionar..." />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="illness">Enfermedad</SelectItem>
                                    <SelectItem value="family_emergency">Emergencia Familiar</SelectItem>
                                    <SelectItem value="medical_appointment">Turno Médico</SelectItem>
                                    <SelectItem value="transport_issue">Problema Transporte</SelectItem>
                                    <SelectItem value="personal">Asunto Personal</SelectItem>
                                    <SelectItem value="other">Otro</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="desc">Descripción y detalles</Label>
                        <Textarea
                            id="desc"
                            placeholder="Explica brevemente el motivo de tu falta..."
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            rows={4}
                        />
                    </div>

                    <div className="p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-md flex gap-3 text-sm text-blue-700 dark:text-blue-300">
                        <FileText className="w-5 h-5 flex-shrink-0" />
                        <p>Recuerda presentar el certificado físico o digital en la oficina de RRHH para validar esta solicitud.</p>
                    </div>

                    <Button type="submit" className="w-full" disabled={loading || !formData.description}>
                        <Send className="w-4 h-4 mr-2" />
                        {loading ? 'Enviando...' : 'Enviar Justificación'}
                    </Button>
                </CardContent>
            </Card>
        </form>
    )
}
