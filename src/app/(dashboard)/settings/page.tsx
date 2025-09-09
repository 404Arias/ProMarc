"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { 
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import { 
  User, 
  Bell, 
  Palette,
  Shield,
  Save,
  Camera
} from "lucide-react"
import { toast } from "sonner"
import { useSession } from "next-auth/react"

export default function SettingsPage() {
  const { data: session } = useSession()
  const [isLoading, setIsLoading] = useState(false)
  
  const [profile, setProfile] = useState({
    name: session?.user.name || "Dr. Roberto Méndez",
    email: session?.user.email || "demo@promarc.com",
    phone: "+52 555-0100",
    specialty: "Medicina General",
    license: "MED-12345",
    address: "Av. Reforma 123, CDMX"
  })

  const handleSave = async () => {
    setIsLoading(true)
    // Simulate save
    setTimeout(() => {
      toast.success("Configuración guardada exitosamente")
      setIsLoading(false)
    }, 1000)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Configuración</h1>
        <p className="text-muted-foreground">
          Administra tu perfil y preferencias de la plataforma
        </p>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="profile" className="flex items-center gap-2">
            <User className="h-4 w-4" />
            Perfil
          </TabsTrigger>
          <TabsTrigger value="notifications" className="flex items-center gap-2">
            <Bell className="h-4 w-4" />
            Notificaciones
          </TabsTrigger>
          <TabsTrigger value="appearance" className="flex items-center gap-2">
            <Palette className="h-4 w-4" />
            Apariencia
          </TabsTrigger>
          <TabsTrigger value="security" className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            Seguridad
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <Card>
            <CardHeader>
              <CardTitle>Información del Perfil</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Profile Picture */}
              <div className="flex items-center space-x-4">
                <Avatar className="h-20 w-20">
                  <AvatarImage src={session?.user.avatar || ""} />
                  <AvatarFallback className="bg-primary text-primary-foreground text-xl">
                    {profile.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div className="space-y-2">
                  <h3 className="text-lg font-medium">{profile.name}</h3>
                  <Button size="sm" variant="outline">
                    <Camera className="mr-2 h-4 w-4" />
                    Cambiar foto
                  </Button>
                </div>
              </div>

              {/* Form */}
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Nombre completo</Label>
                  <Input
                    id="name"
                    value={profile.name}
                    onChange={(e) => setProfile(prev => ({ ...prev, name: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Correo electrónico</Label>
                  <Input
                    id="email"
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile(prev => ({ ...prev, email: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Teléfono</Label>
                  <Input
                    id="phone"
                    value={profile.phone}
                    onChange={(e) => setProfile(prev => ({ ...prev, phone: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="specialty">Especialidad</Label>
                  <Input
                    id="specialty"
                    value={profile.specialty}
                    onChange={(e) => setProfile(prev => ({ ...prev, specialty: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="license">Cédula profesional</Label>
                  <Input
                    id="license"
                    value={profile.license}
                    onChange={(e) => setProfile(prev => ({ ...prev, license: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address">Dirección</Label>
                  <Input
                    id="address"
                    value={profile.address}
                    onChange={(e) => setProfile(prev => ({ ...prev, address: e.target.value }))}
                  />
                </div>
              </div>

              <Button onClick={handleSave} disabled={isLoading}>
                <Save className="mr-2 h-4 w-4" />
                {isLoading ? "Guardando..." : "Guardar cambios"}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>Preferencias de Notificaciones</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Recordatorios de citas</h4>
                    <p className="text-sm text-muted-foreground">
                      Recibe notificaciones antes de tus citas programadas
                    </p>
                  </div>
                  <Badge variant="default">Activo</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Nuevos pacientes</h4>
                    <p className="text-sm text-muted-foreground">
                      Notificaciones cuando se registren nuevos pacientes
                    </p>
                  </div>
                  <Badge variant="default">Activo</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Cancelaciones</h4>
                    <p className="text-sm text-muted-foreground">
                      Alertas cuando se cancelen citas
                    </p>
                  </div>
                  <Badge variant="secondary">Inactivo</Badge>
                </div>
              </div>
              
              <Button onClick={() => toast.success("Configuración de notificaciones actualizada")}>
                <Save className="mr-2 h-4 w-4" />
                Guardar preferencias
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="appearance">
          <Card>
            <CardHeader>
              <CardTitle>Personalización de Apariencia</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-3">Tema de color</h4>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-3 border rounded-lg cursor-pointer hover:bg-accent">
                      <div className="w-full h-8 bg-primary rounded mb-2"></div>
                      <p className="text-sm font-medium">Azul (Actual)</p>
                    </div>
                    <div className="p-3 border rounded-lg cursor-pointer hover:bg-accent">
                      <div className="w-full h-8 bg-green-500 rounded mb-2"></div>
                      <p className="text-sm font-medium">Verde</p>
                    </div>
                    <div className="p-3 border rounded-lg cursor-pointer hover:bg-accent">
                      <div className="w-full h-8 bg-purple-500 rounded mb-2"></div>
                      <p className="text-sm font-medium">Púrpura</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-3">Configuración del dashboard</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Mostrar gráficos</span>
                      <Badge variant="default">Activo</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Actividad reciente</span>
                      <Badge variant="default">Activo</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Acciones rápidas</span>
                      <Badge variant="default">Activo</Badge>
                    </div>
                  </div>
                </div>
              </div>

              <Button onClick={() => toast.success("Apariencia personalizada guardada")}>
                <Save className="mr-2 h-4 w-4" />
                Aplicar cambios
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security">
          <Card>
            <CardHeader>
              <CardTitle>Configuración de Seguridad</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2">Cambiar contraseña</h4>
                  <div className="space-y-3">
                    <Input type="password" placeholder="Contraseña actual" />
                    <Input type="password" placeholder="Nueva contraseña" />
                    <Input type="password" placeholder="Confirmar nueva contraseña" />
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-3">Sesiones activas</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-3 border rounded">
                      <div>
                        <p className="font-medium">Navegador actual</p>
                        <p className="text-sm text-muted-foreground">Chrome - Ciudad de México</p>
                      </div>
                      <Badge variant="default">Actual</Badge>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <Button onClick={() => toast.success("Contraseña actualizada")}>
                  <Save className="mr-2 h-4 w-4" />
                  Cambiar contraseña
                </Button>
                <Button variant="outline" onClick={() => toast.success("Todas las sesiones cerradas")}>
                  Cerrar todas las sesiones
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}