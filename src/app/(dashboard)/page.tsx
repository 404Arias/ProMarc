"use client"

import { useEffect, useState } from "react"
import { StatsCards } from "@/components/dashboard/StatsCards"
import { AppointmentsChart } from "@/components/dashboard/AppointmentsChart"
import { RecentActivity } from "@/components/dashboard/RecentActivity"
import { QuickActions } from "@/components/dashboard/QuickActions"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { formatDateTime } from "@/lib/utils"
import { Calendar, Clock, User } from "lucide-react"

// Mock data - in a real app, this would come from your API
const mockStats = {
  totalPatients: 248,
  monthlyAppointments: 42,
  attendanceRate: 92,
  monthlyRevenue: 3842,
}

const mockChartData = [
  { name: "Lun", citas: 8, completadas: 7, canceladas: 1 },
  { name: "Mar", citas: 12, completadas: 10, canceladas: 2 },
  { name: "Mié", citas: 6, completadas: 5, canceladas: 1 },
  { name: "Jue", citas: 15, completadas: 13, canceladas: 2 },
  { name: "Vie", citas: 10, completadas: 9, canceladas: 1 },
  { name: "Sáb", citas: 4, completadas: 4, canceladas: 0 },
  { name: "Dom", citas: 2, completadas: 2, canceladas: 0 },
]

const mockActivities = [
  {
    id: "1",
    type: "appointment" as const,
    title: "Cita completada",
    description: "María González - Consulta general",
    timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 min ago
    user: { name: "María González" }
  },
  {
    id: "2",
    type: "patient" as const,
    title: "Nuevo paciente registrado",
    description: "Carlos Rodríguez se registró en el sistema",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
    user: { name: "Carlos Rodríguez" }
  },
  {
    id: "3",
    type: "appointment" as const,
    title: "Cita agendada",
    description: "Ana López - Revisión mensual",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4), // 4 hours ago
    user: { name: "Ana López" }
  },
  {
    id: "4",
    type: "document" as const,
    title: "Folleto generado",
    description: "Folleto sobre diabetes generado con IA",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 6), // 6 hours ago
  },
  {
    id: "5",
    type: "schedule" as const,
    title: "Horario actualizado",
    description: "Horario de atención modificado para mañana",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 8), // 8 hours ago
  }
]

const mockUpcomingAppointments = [
  {
    id: "1",
    patient: { name: "Pedro Martínez", avatar: "" },
    time: new Date(Date.now() + 1000 * 60 * 60 * 2), // 2 hours from now
    type: "Consulta",
    status: "confirmed"
  },
  {
    id: "2",
    patient: { name: "Laura Silva", avatar: "" },
    time: new Date(Date.now() + 1000 * 60 * 60 * 4), // 4 hours from now
    type: "Seguimiento",
    status: "confirmed"
  },
  {
    id: "3",
    patient: { name: "Roberto Chen", avatar: "" },
    time: new Date(Date.now() + 1000 * 60 * 60 * 6), // 6 hours from now
    type: "Primera consulta",
    status: "pending"
  }
]

export default function DashboardPage() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="space-y-6">
      {/* Welcome section */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">¡Bienvenido de vuelta!</h1>
        <p className="text-muted-foreground">
          Aquí tienes un resumen de tu actividad profesional hoy.
        </p>
      </div>

      {/* Stats cards */}
      <StatsCards stats={mockStats} isLoading={isLoading} />

      {/* Charts and main content */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Chart takes 2 columns */}
        <div className="md:col-span-2">
          <AppointmentsChart data={mockChartData} isLoading={isLoading} />
        </div>

        {/* Upcoming appointments */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Próximas Citas
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {isLoading ? (
              Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex items-center space-x-3">
                  <div className="h-10 w-10 bg-muted animate-pulse rounded-full" />
                  <div className="space-y-2 flex-1">
                    <div className="h-4 bg-muted animate-pulse rounded w-3/4" />
                    <div className="h-3 bg-muted animate-pulse rounded w-1/2" />
                  </div>
                </div>
              ))
            ) : mockUpcomingAppointments.length === 0 ? (
              <p className="text-muted-foreground text-center py-4">
                No hay citas programadas
              </p>
            ) : (
              mockUpcomingAppointments.map((appointment) => (
                <div key={appointment.id} className="flex items-center space-x-3">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={appointment.patient.avatar} />
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {appointment.patient.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium leading-none">
                      {appointment.patient.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formatDateTime(appointment.time)}
                    </p>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-xs">
                        {appointment.type}
                      </Badge>
                      <Badge 
                        variant={appointment.status === "confirmed" ? "default" : "secondary"}
                        className="text-xs"
                      >
                        {appointment.status === "confirmed" ? "Confirmada" : "Pendiente"}
                      </Badge>
                    </div>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>

      {/* Bottom section */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Recent Activity */}
        <RecentActivity activities={mockActivities} isLoading={isLoading} />

        {/* Quick Actions */}
        <QuickActions />
      </div>
    </div>
  )
}