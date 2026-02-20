import { Location } from '@/lib/types'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { MapPin } from 'lucide-react'

interface LocationsListProps {
  locations: Location[]
  loading?: boolean
}

export function LocationsList({ locations, loading }: LocationsListProps) {
  if (loading) {
    return (
      <div className="space-y-3">
        {[...Array(4)].map((_, i) => (
          <Skeleton key={i} className="h-16 w-full" />
        ))}
      </div>
    )
  }

  if (locations.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        No hay ubicaciones creadas aún
      </div>
    )
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Nombre</TableHead>
          <TableHead>Dirección</TableHead>
          <TableHead>Descripción</TableHead>
          <TableHead>Coordenadas</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {locations.map((location) => (
          <TableRow key={location.id}>
            <TableCell>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                <span className="font-medium">{location.name}</span>
              </div>
            </TableCell>
            <TableCell>{location.address}</TableCell>
            <TableCell className="text-muted-foreground">
              {location.description || '—'}
            </TableCell>
            <TableCell className="text-sm text-muted-foreground">
              {location.latitude && location.longitude ? (
                <span>
                  {location.latitude.toFixed(6)}, {location.longitude.toFixed(6)}
                </span>
              ) : (
                '—'
              )}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
