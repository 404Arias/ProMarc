"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { 
  CalendarPlus, 
  Search, 
  Filter,
  Calendar as CalendarIcon,
  Clock,
  User,
  MoreVertical
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { formatDateTime, formatTime } from "@/lib/utils"
import { toast } from "sonner"

// Mock data - in a real app, this would come from your API
const mockAppointments = [
  {
    id: "1",
    title: "Consulta general",
    description: "Revisión médica rutinaria",
    date: new Date(Date.now() + 1000 * 60 * 60 * 2), // 2 hours from now
    duration: 60,
    status: "scheduled",
    type: "Consulta",
    patient: {
      id: "1",
      name: "María González",
      email: "maria@example.com",
      avatar: ""
    }
  },
  {
    id: "2",
    title: "Seguimiento",
    description: "Control post-tratamiento",
    date: new Date(Date.now() + 1000 * 60 * 60 * 24), // 1 day from now
    duration: 30,
    status: "scheduled",
    type: "Seguimiento",
    patient: {
      id: "2",
      name: "Carlos Rodríguez",
      email: "carlos@example.com",
      avatar: ""
    }
  },
  {
    id: "3",
    title: "Primera consulta",
    description: "Evaluación inicial",
    date: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
    duration: 90,
    status: "completed",
    type: "Primera consulta",
    patient: {
      id: "3",
      name: "Ana López",
      email: "ana@example.com",
      avatar: ""
    }
  },
  {
    id: "4",
    title: "Terapia",
    description: "Sesión de fisioterapia",
    date: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
    duration: 45,
    status: "cancelled",
    type: "Terapia",
    patient: {
      id: "4",
      name: "Pedro Martínez",
      email: "pedro@example.com",
      avatar: ""
    }
  }
]

const statusConfig = {
  scheduled: { label: "Programada", variant: "default" as const, color: "bg-blue-500" },
  completed: { label: "Completada", variant: "default" as const, color: "bg-green-500" },
  cancelled: { label: "Cancelada", variant: "destructive" as const, color: "bg-red-500" },
}

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState(mockAppointments)
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 800)
    return () => clearTimeout(timer)
  }, [])

  const filteredAppointments = appointments.filter(appointment => {
    const matchesSearch = appointment.patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         appointment.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || appointment.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const handleStatusChange = (appointmentId: string, newStatus: string) => {
    setAppointments(prev => 
      prev.map(apt => 
        apt.id === appointmentId ? { ...apt, status: newStatus } : apt
      )
    )
    toast.success("Estado de la cita actualizado")
  }

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="h-8 bg-muted animate-pulse rounded w-48 mb-2" />
            <div className="h-4 bg-muted animate-pulse rounded w-64" />
          </div>
          <div className="h-10 bg-muted animate-pulse rounded w-32" />
        </div>
        <div className="grid gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 flex-1">
                    <div className="h-12 w-12 bg-muted animate-pulse rounded-full" />
                    <div className="space-y-2 flex-1">
                      <div className="h-4 bg-muted animate-pulse rounded w-3/4" />
                      <div className="h-3 bg-muted animate-pulse rounded w-1/2" />
                    </div>
                  </div>
                  <div className="h-6 bg-muted animate-pulse rounded w-20" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Agenda</h1>
          <p className="text-muted-foreground">
            Gestiona todas tus citas médicas
          </p>
        </div>
        <Link href="/appointments/new">
          <Button>
            <CalendarPlus className="mr-2 h-4 w-4" />
            Nueva Cita
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Buscar por paciente o tipo de cita..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>

            {/* Status filter */}
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-48">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Filtrar por estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los estados</SelectItem>
                <SelectItem value="scheduled">Programadas</SelectItem>
                <SelectItem value="completed">Completadas</SelectItem>
                <SelectItem value="cancelled">Canceladas</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Appointments List */}
      <div className="grid gap-4">
        {filteredAppointments.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <CalendarIcon className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No hay citas</h3>
              <p className="text-muted-foreground mb-4">
                No se encontraron citas que coincidan con los filtros seleccionados.
              </p>
              <Link href="/appointments/new">
                <Button>
                  <CalendarPlus className="mr-2 h-4 w-4" />
                  Crear primera cita
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          filteredAppointments.map((appointment) => (
            <Card key={appointment.id} className="transition-all hover:shadow-md">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  {/* Appointment info */}
                  <div className="flex items-center space-x-4 flex-1">
                    {/* Patient avatar */}
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={appointment.patient.avatar} />
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        {appointment.patient.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>

                    {/* Details */}
                    <div className="space-y-1 flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="font-medium truncate">
                          {appointment.patient.name}
                        </h3>
                        <Badge variant="outline" className="text-xs">
                          {appointment.type}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {appointment.title}
                      </p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <CalendarIcon className="h-3 w-3" />
                          {formatDateTime(appointment.date)}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {appointment.duration}min
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Status and actions */}
                  <div className="flex items-center gap-3">
                    <Badge variant={statusConfig[appointment.status as keyof typeof statusConfig].variant}>
                      {statusConfig[appointment.status as keyof typeof statusConfig].label}
                    </Badge>

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Acciones</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        {appointment.status === "scheduled" && (
                          <>
                            <DropdownMenuItem onClick={() => handleStatusChange(appointment.id, "completed")}>
                              Marcar como completada
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleStatusChange(appointment.id, "cancelled")}>
                              Cancelar cita
                            </DropdownMenuItem>
                          </>
                        )}
                        {appointment.status === "cancelled" && (
                          <DropdownMenuItem onClick={() => handleStatusChange(appointment.id, "scheduled")}>
                            Reprogramar cita
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuItem>Ver detalles</DropdownMenuItem>
                        <DropdownMenuItem>Editar cita</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}