import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Settings,
  User,
  Bell,
  Shield,
  Palette,
  Database,
  Save,
  Eye,
  EyeOff
} from "lucide-react";

export default function Configuracion() {
  const [showPassword, setShowPassword] = useState(false);
  const [profileData, setProfileData] = useState({
    name: "Usuario Demo",
    email: "usuario@cypcore.com",
    phone: "+34 666 777 888",
    bio: "Desarrollador Frontend especializado en React y TypeScript"
  });

  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    taskAssigned: true,
    taskCompleted: true,
    projectUpdates: false,
    teamMessages: true
  });

  const [preferences, setPreferences] = useState({
    theme: "light",
    language: "es",
    timezone: "Europe/Madrid",
    weekStart: "monday"
  });

  const handleProfileChange = (field: string, value: string) => {
    setProfileData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNotificationChange = (setting: string, value: boolean) => {
    setNotifications(prev => ({
      ...prev,
      [setting]: value
    }));
  };

  const handlePreferenceChange = (setting: string, value: string) => {
    setPreferences(prev => ({
      ...prev,
      [setting]: value
    }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Configuración</h1>
          <p className="text-muted-foreground mt-1">
            Personaliza tu experiencia en la plataforma
          </p>
        </div>
        <Button className="bg-gradient-primary hover:shadow-glow">
          <Save className="w-4 h-4 mr-2" />
          Guardar Cambios
        </Button>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="grid w-full lg:w-auto grid-cols-2 lg:grid-cols-5">
          <TabsTrigger value="profile" className="flex items-center gap-2">
            <User className="w-4 h-4" />
            <span className="hidden sm:inline">Perfil</span>
          </TabsTrigger>
          <TabsTrigger value="notifications" className="flex items-center gap-2">
            <Bell className="w-4 h-4" />
            <span className="hidden sm:inline">Notificaciones</span>
          </TabsTrigger>
          <TabsTrigger value="security" className="flex items-center gap-2">
            <Shield className="w-4 h-4" />
            <span className="hidden sm:inline">Seguridad</span>
          </TabsTrigger>
          <TabsTrigger value="appearance" className="flex items-center gap-2">
            <Palette className="w-4 h-4" />
            <span className="hidden sm:inline">Apariencia</span>
          </TabsTrigger>
          <TabsTrigger value="data" className="flex items-center gap-2">
            <Database className="w-4 h-4" />
            <span className="hidden sm:inline">Datos</span>
          </TabsTrigger>
        </TabsList>

        {/* Perfil */}
        <TabsContent value="profile" className="space-y-6">
          <Card className="shadow-elegant">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-primary" />
                Información Personal
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center text-primary-foreground text-2xl font-bold">
                  {profileData.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <Button variant="outline">Cambiar Foto</Button>
                  <p className="text-sm text-muted-foreground mt-1">
                    JPG, PNG o GIF. Máximo 2MB.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Nombre Completo</Label>
                  <Input
                    id="name"
                    value={profileData.name}
                    onChange={(e) => handleProfileChange('name', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={profileData.email}
                    onChange={(e) => handleProfileChange('email', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Teléfono</Label>
                  <Input
                    id="phone"
                    value={profileData.phone}
                    onChange={(e) => handleProfileChange('phone', e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">Biografía</Label>
                <Textarea
                  id="bio"
                  placeholder="Cuéntanos algo sobre ti..."
                  value={profileData.bio}
                  onChange={(e) => handleProfileChange('bio', e.target.value)}
                  className="min-h-[100px]"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notificaciones */}
        <TabsContent value="notifications" className="space-y-6">
          <Card className="shadow-elegant">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-primary" />
                Preferencias de Notificación
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h4 className="font-medium text-foreground">Canales de Notificación</h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Notificaciones por Email</Label>
                      <p className="text-sm text-muted-foreground">Recibir notificaciones en tu email</p>
                    </div>
                    <Switch
                      checked={notifications.email}
                      onCheckedChange={(checked) => handleNotificationChange('email', checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Notificaciones Push</Label>
                      <p className="text-sm text-muted-foreground">Notificaciones en el navegador</p>
                    </div>
                    <Switch
                      checked={notifications.push}
                      onCheckedChange={(checked) => handleNotificationChange('push', checked)}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium text-foreground">Tipos de Notificación</h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Tareas Asignadas</Label>
                      <p className="text-sm text-muted-foreground">Cuando te asignan una nueva tarea</p>
                    </div>
                    <Switch
                      checked={notifications.taskAssigned}
                      onCheckedChange={(checked) => handleNotificationChange('taskAssigned', checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Tareas Completadas</Label>
                      <p className="text-sm text-muted-foreground">Cuando se completa una tarea en tus proyectos</p>
                    </div>
                    <Switch
                      checked={notifications.taskCompleted}
                      onCheckedChange={(checked) => handleNotificationChange('taskCompleted', checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Actualizaciones de Proyecto</Label>
                      <p className="text-sm text-muted-foreground">Cambios importantes en los proyectos</p>
                    </div>
                    <Switch
                      checked={notifications.projectUpdates}
                      onCheckedChange={(checked) => handleNotificationChange('projectUpdates', checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Mensajes del Equipo</Label>
                      <p className="text-sm text-muted-foreground">Mensajes y comentarios del equipo</p>
                    </div>
                    <Switch
                      checked={notifications.teamMessages}
                      onCheckedChange={(checked) => handleNotificationChange('teamMessages', checked)}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Seguridad */}
        <TabsContent value="security" className="space-y-6">
          <Card className="shadow-elegant">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" />
                Seguridad de la Cuenta
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h4 className="font-medium text-foreground">Cambiar Contraseña</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="current-password">Contraseña Actual</Label>
                    <div className="relative">
                      <Input
                        id="current-password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Contraseña actual"
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="new-password">Nueva Contraseña</Label>
                    <Input
                      id="new-password"
                      type="password"
                      placeholder="Nueva contraseña"
                    />
                  </div>
                </div>
                <Button>Actualizar Contraseña</Button>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium text-foreground">Sesiones Activas</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 rounded-lg border border-border">
                    <div>
                      <p className="font-medium text-foreground">Navegador Actual</p>
                      <p className="text-sm text-muted-foreground">Chrome en Windows • Ahora</p>
                    </div>
                    <Button variant="outline" size="sm">Cerrar Sesión</Button>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg border border-border">
                    <div>
                      <p className="font-medium text-foreground">Móvil</p>
                      <p className="text-sm text-muted-foreground">Safari en iPhone • Hace 2 horas</p>
                    </div>
                    <Button variant="outline" size="sm">Cerrar Sesión</Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Apariencia */}
        <TabsContent value="appearance" className="space-y-6">
          <Card className="shadow-elegant">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="w-5 h-5 text-primary" />
                Personalización
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div>
                  <Label>Tema</Label>
                  <p className="text-sm text-muted-foreground mb-3">Personaliza la apariencia de la interfaz</p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex items-center space-x-2 p-3 rounded-lg border border-border cursor-pointer hover:bg-accent/50">
                      <input type="radio" name="theme" value="light" defaultChecked />
                      <div>
                        <Label>Claro</Label>
                        <p className="text-xs text-muted-foreground">Tema claro</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2 p-3 rounded-lg border border-border cursor-pointer hover:bg-accent/50">
                      <input type="radio" name="theme" value="dark" />
                      <div>
                        <Label>Oscuro</Label>
                        <p className="text-xs text-muted-foreground">Tema oscuro</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2 p-3 rounded-lg border border-border cursor-pointer hover:bg-accent/50">
                      <input type="radio" name="theme" value="auto" />
                      <div>
                        <Label>Automático</Label>
                        <p className="text-xs text-muted-foreground">Sigue el sistema</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Idioma</Label>
                    <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                      <option value="es">Español</option>
                      <option value="en">English</option>
                      <option value="fr">Français</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label>Zona Horaria</Label>
                    <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                      <option value="Europe/Madrid">Madrid (CET)</option>
                      <option value="Europe/London">Londres (GMT)</option>
                      <option value="America/New_York">Nueva York (EST)</option>
                    </select>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Datos */}
        <TabsContent value="data" className="space-y-6">
          <Card className="shadow-elegant">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="w-5 h-5 text-primary" />
                Gestión de Datos
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-foreground mb-2">Exportar Datos</h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    Descarga una copia de todos tus datos en formato JSON
                  </p>
                  <Button variant="outline">Exportar Mis Datos</Button>
                </div>

                <div className="border-t pt-4">
                  <h4 className="font-medium text-foreground mb-2">Eliminar Cuenta</h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    Esta acción eliminará permanentemente tu cuenta y todos los datos asociados.
                    Esta acción no se puede deshacer.
                  </p>
                  <Button variant="destructive">Eliminar Cuenta</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}