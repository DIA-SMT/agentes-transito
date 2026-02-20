import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Users, MapPin, UserCircle, ShieldCheck } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-50 mb-4">
              Sistema de Gestión de Agentes de Tránsito
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Seleccione su rol para acceder al sistema
            </p>
          </div>

          {/* Role Cards */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* RRHH Card */}
            <Card className="hover:shadow-lg transition-shadow border-blue-100 dark:border-blue-900">
              <CardHeader>
                <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <CardTitle>Recursos Humanos</CardTitle>
                <CardDescription>
                  Gestión de agentes, licencias, justificaciones y autorizaciones especiales
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/rrhh">
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">
                    Acceder como RRHH
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Admin Card */}
            <Card className="hover:shadow-lg transition-shadow border-purple-100 dark:border-purple-900">
              <CardHeader>
                <div className="w-12 h-12 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center mb-4">
                  <MapPin className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                </div>
                <CardTitle>Administrador</CardTitle>
                <CardDescription>
                  Dashboard ejecutivo, asignaciones, incidentes y protocolo
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/admin">
                  <Button className="w-full bg-purple-600 hover:bg-purple-700">
                    Acceder como Admin
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Agent Card */}
            <Card className="hover:shadow-lg transition-shadow border-green-100 dark:border-green-900">
              <CardHeader>
                <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center mb-4">
                  <UserCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
                </div>
                <CardTitle>Agente</CardTitle>
                <CardDescription>
                  Control de jornadas, puestos y gestión de descansos
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/agente">
                  <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                    Acceder como Agente
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          {/* Info Note */}
          <div className="mt-12 p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg">
            <p className="text-sm text-amber-800 dark:text-amber-200 text-center">
              <strong>Nota:</strong> Este es un MVP sin autenticación, con el fin de mostrar el rol de cada usuario.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
