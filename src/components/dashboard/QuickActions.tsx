"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  CalendarPlus, 
  UserPlus, 
  FileText, 
  Sparkles,
  Clock,
  Users
} from "lucide-react"

export function QuickActions() {
  const actions = [
    {
      title: "Nueva Cita",
      description: "Agendar una nueva cita",
      icon: CalendarPlus,
      href: "/appointments/new",
      color: "bg-blue-500 hover:bg-blue-600",
    },
    {
      title: "Nuevo Paciente",
      description: "Registrar un nuevo paciente",
      icon: UserPlus,
      href: "/patients/new",
      color: "bg-green-500 hover:bg-green-600",
    },
    {
      title: "Generar Contenido",
      description: "Crear contenido con IA",
      icon: Sparkles,
      href: "/ai-tools",
      color: "bg-purple-500 hover:bg-purple-600",
    },
    {
      title: "Ver Agenda",
      description: "Revisar citas programadas",
      icon: Clock,
      href: "/appointments",
      color: "bg-orange-500 hover:bg-orange-600",
    },
    {
      title: "Gestionar Pacientes",
      description: "Ver todos los pacientes",
      icon: Users,
      href: "/patients",
      color: "bg-teal-500 hover:bg-teal-600",
    },
    {
      title: "Reportes",
      description: "Ver métricas y reportes",
      icon: FileText,
      href: "/reports",
      color: "bg-indigo-500 hover:bg-indigo-600",
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Acciones Rápidas</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {actions.map((action, index) => (
            <Link key={index} href={action.href}>
              <Button
                variant="ghost"
                className="h-auto p-4 flex flex-col items-center space-y-2 text-center hover:bg-accent/50 transition-colors"
              >
                <div className={`p-3 rounded-full ${action.color} text-white`}>
                  <action.icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-medium text-sm">{action.title}</div>
                  <div className="text-xs text-muted-foreground">
                    {action.description}
                  </div>
                </div>
              </Button>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}