'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Plus } from 'lucide-react'
import { Location } from '@/lib/types'
import { locationsService } from '@/lib/services/locations.service'
import { LocationsList } from '@/components/admin/locations-list'
import { CreateLocationDialog } from '@/components/admin/create-location-dialog'

export default function PuestosPage() {
  const [locations, setLocations] = useState<Location[]>([])
  const [loading, setLoading] = useState(true)
  const [createDialogOpen, setCreateDialogOpen] = useState(false)

  const loadLocations = async () => {
    setLoading(true)
    try {
      const data = await locationsService.getAllLocations()
      setLocations(data)
    } catch (error) {
      console.error('Error loading locations:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadLocations()
  }, [])

  const handleCreateLocation = async (data: any) => {
    await locationsService.createLocation(data)
    await loadLocations()
    setCreateDialogOpen(false)
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-balance">Puestos de Control</h1>
            <p className="text-muted-foreground mt-1">
              Gestione las ubicaciones de trabajo
            </p>
          </div>
          <Button onClick={() => setCreateDialogOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Nuevo Puesto
          </Button>
        </div>

        {/* Content */}
        <Card>
          <CardHeader>
            <CardTitle>Listado de Puestos</CardTitle>
            <CardDescription>
              {locations.length} {locations.length === 1 ? 'puesto registrado' : 'puestos registrados'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <LocationsList locations={locations} loading={loading} />
          </CardContent>
        </Card>
      </div>

      <CreateLocationDialog
        open={createDialogOpen}
        onOpenChange={setCreateDialogOpen}
        onSubmit={handleCreateLocation}
      />
    </div>
  )
}
