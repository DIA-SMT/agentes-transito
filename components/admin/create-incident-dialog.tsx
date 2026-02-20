'use client'

import React, { useState } from 'react'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { IncidentType, IncidentSeverity, Agent, Location } from '@/lib/types'
import { AlertTriangle } from 'lucide-react'

interface CreateIncidentDialogProps {
    isOpen: boolean
    onClose: () => void
    onConfirm: (data: any) => void
    agents: Agent[]
    locations: Location[]
}

export function CreateIncidentDialog({ isOpen, onClose, onConfirm, agents, locations }: CreateIncidentDialogProps) {
    const [formData, setFormData] = useState({
        agent_id: '',
        location_id: '',
        type: 'other' as IncidentType,
        severity: 'medium' as IncidentSeverity,
        description: '',
        reported_by: 'Administrador'
    })

    const [loading, setLoading] = useState(false)

    const handleConfirm = async () => {
        if (!formData.agent_id || !formData.description) return
        setLoading(true)
        try {
            await onConfirm(formData)
            setFormData({
                agent_id: '',
                location_id: '',
                type: 'other',
                severity: 'medium',
                description: '',
                reported_by: 'Administrador'
            })
            onClose()
        } finally {
            setLoading(false)
        }
    }

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <AlertTriangle className="w-5 h-5 text-amber-500" />
                        Registrar Nuevo Incidente
                    </DialogTitle>
                    <DialogDescription>
                        Complete los detalles del incidente ocurrido en el campo.
                    </DialogDescription>
                </DialogHeader>

                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor="agent">Agente Involucrado</Label>
                            <Select
                                value={formData.agent_id}
                                onValueChange={(val) => setFormData({ ...formData, agent_id: val })}
                            >
                                <SelectTrigger id="agent">
                                    <SelectValue placeholder="Seleccionar..." />
                                </SelectTrigger>
                                <SelectContent>
                                    {agents.map(agent => (
                                        <SelectItem key={agent.id} value={agent.id}>{agent.name}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="location">Ubicación (Opcional)</Label>
                            <Select
                                value={formData.location_id}
                                onValueChange={(val) => setFormData({ ...formData, location_id: val })}
                            >
                                <SelectTrigger id="location">
                                    <SelectValue placeholder="Seleccionar..." />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="none">Ninguna</SelectItem>
                                    {locations.map(loc => (
                                        <SelectItem key={loc.id} value={loc.id}>{loc.name}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor="type">Tipo de Incidente</Label>
                            <Select
                                value={formData.type}
                                onValueChange={(val: IncidentType) => setFormData({ ...formData, type: val })}
                            >
                                <SelectTrigger id="type">
                                    <SelectValue placeholder="Seleccionar..." />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="traffic_accident">Accidente Tránsito</SelectItem>
                                    <SelectItem value="agent_misconduct">Conducta Agente</SelectItem>
                                    <SelectItem value="equipment_failure">Falla Equipo</SelectItem>
                                    <SelectItem value="public_complaint">Queja Ciudadana</SelectItem>
                                    <SelectItem value="security_threat">Amenaza Seguridad</SelectItem>
                                    <SelectItem value="other">Otro</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="severity">Severidad</Label>
                            <Select
                                value={formData.severity}
                                onValueChange={(val: IncidentSeverity) => setFormData({ ...formData, severity: val })}
                            >
                                <SelectTrigger id="severity">
                                    <SelectValue placeholder="Seleccionar..." />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="low">Baja</SelectItem>
                                    <SelectItem value="medium">Media</SelectItem>
                                    <SelectItem value="high">Alta</SelectItem>
                                    <SelectItem value="critical">Crítica</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="description">Descripción del Suceso</Label>
                        <Textarea
                            id="description"
                            placeholder="Describa brevemente lo ocurrido..."
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            rows={4}
                        />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="reported_by">Informado por</Label>
                        <Input
                            id="reported_by"
                            value={formData.reported_by}
                            onChange={(e) => setFormData({ ...formData, reported_by: e.target.value })}
                        />
                    </div>
                </div>

                <DialogFooter>
                    <Button variant="ghost" onClick={onClose} disabled={loading}>
                        Cancelar
                    </Button>
                    <Button
                        onClick={handleConfirm}
                        disabled={loading || !formData.agent_id || !formData.description}
                        className="bg-red-600 hover:bg-red-700 text-white"
                    >
                        {loading ? 'Registrando...' : 'Registrar Incidente'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
