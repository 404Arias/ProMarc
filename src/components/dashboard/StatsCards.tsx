"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Calendar, TrendingUp, DollarSign } from "lucide-react"

interface StatsData {
  totalPatients: number
  monthlyAppointments: number
  attendanceRate: number
  monthlyRevenue: number
}

interface StatsCardsProps {
  stats: StatsData
  isLoading?: boolean
}

export function StatsCards({ stats, isLoading = false }: StatsCardsProps) {
  const cards = [
    {
      title: "Total Pacientes",
      value: stats.totalPatients.toString(),
      icon: Users,
      trend: "+12% vs mes anterior",
      trendUp: true,
    },
    {
      title: "Citas del Mes",
      value: stats.monthlyAppointments.toString(),
      icon: Calendar,
      trend: "+8% vs mes anterior",
      trendUp: true,
    },
    {
      title: "Tasa de Asistencia",
      value: `${stats.attendanceRate}%`,
      icon: TrendingUp,
      trend: "+2% vs mes anterior",
      trendUp: true,
    },
    {
      title: "Ingresos del Mes",
      value: `$${stats.monthlyRevenue.toLocaleString()}`,
      icon: DollarSign,
      trend: "+15% vs mes anterior",
      trendUp: true,
    },
  ]

  if (isLoading) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <div className="h-4 bg-muted animate-pulse rounded" />
              <div className="h-4 w-4 bg-muted animate-pulse rounded" />
            </CardHeader>
            <CardContent>
              <div className="h-8 bg-muted animate-pulse rounded mb-2" />
              <div className="h-3 bg-muted animate-pulse rounded w-24" />
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {cards.map((card, index) => (
        <Card key={index} className="transition-all hover:shadow-md">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {card.title}
            </CardTitle>
            <card.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{card.value}</div>
            <p className={`text-xs ${
              card.trendUp ? "text-green-600" : "text-red-600"
            }`}>
              {card.trend}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}