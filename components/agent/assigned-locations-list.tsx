import { AssignmentWithDetails } from '@/lib/types'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Skeleton } from '@/components/ui/skeleton'
import { MapPin } from 'lucide-react'

interface AssignedLocationsListProps {
  assignments: AssignmentWithDetails[]
  selectedLocation: string
  onSelectLocation: (locationId: string) => void
  loading?: boolean
}

export function AssignedLocationsList({
  assignments,
  selectedLocation,
  onSelectLocation,
  loading,
}: AssignedLocationsListProps) {
  if (loading) {
    return (
      <div className="space-y-3">
        {[...Array(2)].map((_, i) => (
          <Skeleton key={i} className="h-16 w-full" />
        ))}
      </div>
    )
  }

  if (assignments.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        No tiene ubicaciones asignadas
      </div>
    )
  }

  // Obtener ubicaciones únicas
  const uniqueLocations = Array.from(
    new Map(
      assignments.map((a) => [a.location.id, a.location])
    ).values()
  )

  return (
    <div className="space-y-3">
      <Label>Seleccione una ubicación</Label>
      <RadioGroup value={selectedLocation} onValueChange={onSelectLocation}>
        {uniqueLocations.map((location) => (
          <div
            key={location.id}
            className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-muted/50 cursor-pointer"
          >
            <RadioGroupItem value={location.id} id={location.id} />
            <Label
              htmlFor={location.id}
              className="flex-1 cursor-pointer flex items-start gap-3"
            >
              <MapPin className="w-5 h-5 text-muted-foreground mt-0.5" />
              <div>
                <div className="font-medium">{location.name}</div>
                <div className="text-sm text-muted-foreground">
                  {location.address}
                </div>
              </div>
            </Label>
          </div>
        ))}
      </RadioGroup>
    </div>
  )
}
