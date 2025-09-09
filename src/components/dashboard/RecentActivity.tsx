"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { formatDateTime } from "@/lib/utils"
import { CalendarCheck, UserPlus, FileText, Calendar } from "lucide-react"

interface Activity {
  id: string
  type: "appointment" | "patient" | "document" | "schedule"
  title: string
  description: string
  timestamp: Date
  user?: {
    name: string
    avatar?: string
  }
}

interface RecentActivityProps {
  activities: Activity[]
  isLoading?: boolean
}

export function RecentActivity({ activities, isLoading = false }: RecentActivityProps) {
  const getActivityIcon = (type: Activity["type"]) => {
    switch (type) {
      case "appointment":
        return CalendarCheck
      case "patient":
        return UserPlus
      case "document":
        return FileText
      case "schedule":
        return Calendar
      default:
        return CalendarCheck
    }
  }

  const getActivityColor = (type: Activity["type"]) => {
    switch (type) {
      case "appointment":
        return "bg-blue-500"
      case "patient":
        return "bg-green-500"
      case "document":
        return "bg-purple-500"
      case "schedule":
        return "bg-orange-500"
      default:
        return "bg-gray-500"
    }
  }

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Actividad Reciente</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex items-center space-x-4">
              <div className="h-8 w-8 bg-muted animate-pulse rounded-full" />
              <div className="space-y-2 flex-1">
                <div className="h-4 bg-muted animate-pulse rounded w-3/4" />
                <div className="h-3 bg-muted animate-pulse rounded w-1/2" />
              </div>
              <div className="h-3 bg-muted animate-pulse rounded w-16" />
            </div>
          ))}
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Actividad Reciente</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {activities.length === 0 ? (
          <p className="text-muted-foreground text-center py-4">
            No hay actividad reciente
          </p>
        ) : (
          activities.map((activity) => {
            const Icon = getActivityIcon(activity.type)
            return (
              <div key={activity.id} className="flex items-start space-x-4">
                <div className={`p-2 rounded-full ${getActivityColor(activity.type)} text-white`}>
                  <Icon className="h-3 w-3" />
                </div>
                <div className="space-y-1 flex-1 min-w-0">
                  <p className="text-sm font-medium leading-none">
                    {activity.title}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {activity.description}
                  </p>
                </div>
                <div className="text-xs text-muted-foreground whitespace-nowrap">
                  {formatDateTime(activity.timestamp)}
                </div>
              </div>
            )
          })
        )}
      </CardContent>
    </Card>
  )
}