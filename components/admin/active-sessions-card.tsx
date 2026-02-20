import { WorkSessionWithDetails } from '@/lib/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { Clock, MapPin, User } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import { es } from 'date-fns/locale'

interface ActiveSessionsCardProps {
  sessions: WorkSessionWithDetails[]
  loading?: boolean
}

export function ActiveSessionsCard({ sessions, loading }: ActiveSessionsCardProps) {
  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Agentes Trabajando Ahora</CardTitle>
          <CardDescription>Vista en tiempo real</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[...Array(2)].map((_, i) => (
              <Skeleton key={i} className="h-20 w-full" />
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Agentes Trabajando Ahora</CardTitle>
            <CardDescription>Vista en tiempo real de sesiones activas</CardDescription>
          </div>
          <Badge variant="default" className="animate-pulse">
            En Vivo
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        {sessions.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            No hay agentes trabajando en este momento
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {sessions.map((session) => (
              <Card key={session.id} className="border-2 border-green-500/20">
                <CardContent className="pt-6">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-muted-foreground" />
                      <span className="font-medium">{session.agent.name}</span>
                    </div>
                    
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      <span>{session.location.name}</span>
                    </div>
                    
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span>
                        Hace{' '}
                        {formatDistanceToNow(new Date(session.start_time), {
                          locale: es,
                        })}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
