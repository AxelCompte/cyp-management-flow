import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { 
  Plus, 
  Edit,
  Trash2,
  Users,
  Clock,
  Save,
  UserPlus,
  Shield,
  User,
  Calendar as CalendarIcon
} from "lucide-react";
import { format, addWeeks, startOfWeek } from "date-fns";
import { es } from "date-fns/locale";

export default function GestionEquipo() {
  const [editingMember, setEditingMember] = useState<number | null>(null);
  const [tempHours, setTempHours] = useState<number>(0);
  const [showWeeklyCalendar, setShowWeeklyCalendar] = useState<number | null>(null);
  const [selectedWeek, setSelectedWeek] = useState<Date>(new Date());
  const [weeklyHours, setWeeklyHours] = useState<{[memberId: number]: {[weekKey: string]: number}}>({});

  // Datos de ejemplo
  const teamInfo = {
    name: "Equipo de Desarrollo Frontend",
    totalMembers: 6,
    totalWeeklyHours: 240,
    manager: "María García"
  };

  const avatarColors = [
    "bg-gradient-to-r from-blue-500 to-blue-600",
    "bg-gradient-to-r from-green-500 to-green-600", 
    "bg-gradient-to-r from-purple-500 to-purple-600",
    "bg-gradient-to-r from-red-500 to-red-600",
    "bg-gradient-to-r from-yellow-500 to-yellow-600",
    "bg-gradient-to-r from-pink-500 to-pink-600",
    "bg-gradient-to-r from-indigo-500 to-indigo-600",
    "bg-gradient-to-r from-teal-500 to-teal-600"
  ];

  const [teamMembers, setTeamMembers] = useState([
    {
      id: 1,
      name: "María García",
      email: "maria.garcia@cypcore.com",
      role: "manager",
      weeklyHours: 40,
      avatar: "MG",
      avatarColor: avatarColors[0],
      status: "active",
      joinDate: "2023-01-15"
    },
    {
      id: 2,
      name: "Juan Pérez",
      email: "juan.perez@cypcore.com",
      role: "employee",
      weeklyHours: 40,
      avatar: "JP",
      avatarColor: avatarColors[1],
      status: "active",
      joinDate: "2023-03-01"
    },
    {
      id: 3,
      name: "Ana Martín",
      email: "ana.martin@cypcore.com",
      role: "employee",
      weeklyHours: 32,
      avatar: "AM",
      avatarColor: avatarColors[2],
      status: "active",
      joinDate: "2023-05-10"
    },
    {
      id: 4,
      name: "Carlos López",
      email: "carlos.lopez@cypcore.com",
      role: "employee",
      weeklyHours: 40,
      avatar: "CL",
      avatarColor: avatarColors[3],
      status: "active",
      joinDate: "2023-02-20"
    },
    {
      id: 5,
      name: "Luis Rodríguez",
      email: "luis.rodriguez@cypcore.com",
      role: "employee",
      weeklyHours: 36,
      avatar: "LR",
      avatarColor: avatarColors[4],
      status: "active",
      joinDate: "2023-06-01"
    },
    {
      id: 6,
      name: "Sofia Chen",
      email: "sofia.chen@cypcore.com",
      role: "employee",
      weeklyHours: 32,
      avatar: "SC",
      avatarColor: avatarColors[5],
      status: "on-leave",
      joinDate: "2023-04-15"
    }
  ]);

  const userRole = "manager"; // Simular rol del usuario actual

  const getRoleBadge = (role: string) => {
    const variants = {
      "manager": { variant: "default", label: "Manager", icon: Shield },
      "employee": { variant: "secondary", label: "Empleado", icon: User }
    };
    return variants[role as keyof typeof variants] || variants.employee;
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      "active": { variant: "success", label: "Activo" },
      "on-leave": { variant: "warning", label: "De Baja" },
      "inactive": { variant: "destructive", label: "Inactivo" }
    };
    return variants[status as keyof typeof variants] || variants.active;
  };

  const handleEditHours = (memberId: number, currentHours: number) => {
    setEditingMember(memberId);
    setTempHours(currentHours);
  };

  const handleSaveHours = (memberId: number) => {
    setTeamMembers(prev => 
      prev.map(member => 
        member.id === memberId 
          ? { ...member, weeklyHours: tempHours }
          : member
      )
    );
    setEditingMember(null);
  };

  const handleCancelEdit = () => {
    setEditingMember(null);
    setTempHours(0);
  };

  const canEditMember = (memberRole: string) => {
    return userRole === "manager" || memberRole === "employee";
  };

  const canDeleteMember = () => {
    return userRole === "manager";
  };

  const getWeekKey = (date: Date) => {
    return format(startOfWeek(date, { weekStartsOn: 1 }), 'yyyy-MM-dd');
  };

  const getWeeklyHours = (memberId: number, weekDate: Date) => {
    const weekKey = getWeekKey(weekDate);
    return weeklyHours[memberId]?.[weekKey] || teamMembers.find(m => m.id === memberId)?.weeklyHours || 0;
  };

  const updateWeeklyHours = (memberId: number, weekDate: Date, hours: number) => {
    const weekKey = getWeekKey(weekDate);
    setWeeklyHours(prev => ({
      ...prev,
      [memberId]: {
        ...prev[memberId],
        [weekKey]: hours
      }
    }));
  };

  const generateWeeks = (startDate: Date, numWeeks: number = 8) => {
    const weeks = [];
    for (let i = -2; i < numWeeks - 2; i++) {
      weeks.push(addWeeks(startOfWeek(startDate, { weekStartsOn: 1 }), i));
    }
    return weeks;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Gestión de Equipo</h1>
          <p className="text-muted-foreground mt-1">
            Administra los miembros del equipo y sus horas disponibles
          </p>
        </div>
        {userRole === "manager" && (
          <Button className="bg-gradient-primary hover:shadow-glow">
            <UserPlus className="w-4 h-4 mr-2" />
            Añadir Miembro
          </Button>
        )}
      </div>

      {/* Información del Equipo */}
      <Card className="shadow-elegant">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-primary" />
            Información del Equipo
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="space-y-2">
              <Label className="text-sm font-medium text-muted-foreground">Nombre del Equipo</Label>
              <p className="font-semibold text-foreground">{teamInfo.name}</p>
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-medium text-muted-foreground">Manager</Label>
              <p className="font-semibold text-foreground">{teamInfo.manager}</p>
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-medium text-muted-foreground">Total Miembros</Label>
              <p className="font-semibold text-foreground">{teamInfo.totalMembers} personas</p>
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-medium text-muted-foreground">Horas Semanales Totales</Label>
              <p className="font-semibold text-foreground">
                {teamMembers.reduce((acc, member) => acc + member.weeklyHours, 0)} horas
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Lista de Miembros */}
      <Card className="shadow-elegant">
        <CardHeader>
          <CardTitle>Miembros del Equipo</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {teamMembers.map((member) => {
              const roleInfo = getRoleBadge(member.role);
              const statusInfo = getStatusBadge(member.status);
              const isEditing = editingMember === member.id;
              
              return (
                <div
                  key={member.id}
                  className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-accent/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    {/* Avatar */}
                    <div className={`w-12 h-12 ${member.avatarColor} rounded-full flex items-center justify-center text-white font-semibold shadow-lg`}>
                      {member.avatar}
                    </div>
                    
                    {/* Información del miembro */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="font-semibold text-foreground">{member.name}</h3>
                        <Badge variant={roleInfo.variant as any} className="flex items-center gap-1">
                          <roleInfo.icon className="w-3 h-3" />
                          {roleInfo.label}
                        </Badge>
                        <Badge variant={statusInfo.variant as any}>
                          {statusInfo.label}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{member.email}</p>
                      <p className="text-xs text-muted-foreground">Desde: {member.joinDate}</p>
                    </div>
                  </div>

                  {/* Horas semanales */}
                  <div className="flex items-center gap-4">
                    <div className="text-center">
                      <Label className="text-xs text-muted-foreground">Horas Semanales</Label>
                      {isEditing ? (
                        <div className="flex items-center gap-2 mt-1">
                          <Input
                            type="number"
                            value={tempHours}
                            onChange={(e) => setTempHours(Number(e.target.value))}
                            className="w-20 h-8"
                            min="0"
                            max="60"
                          />
                          <div className="flex gap-1">
                            <Button
                              size="sm"
                              onClick={() => handleSaveHours(member.id)}
                              className="h-8 w-8 p-0"
                            >
                              <Save className="w-3 h-3" />
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={handleCancelEdit}
                              className="h-8 w-8 p-0"
                            >
                              ×
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 mt-1">
                          <span className="font-semibold text-foreground">{member.weeklyHours}h</span>
                          {(userRole === "manager" || (userRole === "employee" && member.role === "employee")) && (
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleEditHours(member.id, member.weeklyHours)}
                              className="h-6 w-6 p-0"
                            >
                              <Edit className="w-3 h-3" />
                            </Button>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Calendario semanal */}
                    <div className="text-center">
                      <Label className="text-xs text-muted-foreground">Planificación</Label>
                      <div className="mt-1">
                        <Popover open={showWeeklyCalendar === member.id} onOpenChange={(open) => setShowWeeklyCalendar(open ? member.id : null)}>
                          <PopoverTrigger asChild>
                            <Button
                              size="sm"
                              variant="outline"
                              className="h-8 w-8 p-0"
                            >
                              <CalendarIcon className="w-3 h-3" />
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <div className="p-4 space-y-4">
                              <h4 className="font-medium text-sm">Horas semanales - {member.name}</h4>
                              <div className="space-y-3 max-h-60 overflow-y-auto">
                                {generateWeeks(new Date()).map((weekStart) => {
                                  const weekEnd = addWeeks(weekStart, 1);
                                  const currentHours = getWeeklyHours(member.id, weekStart);
                                  
                                  return (
                                    <div key={getWeekKey(weekStart)} className="flex items-center justify-between gap-3 p-2 border rounded">
                                      <div className="text-xs">
                                        <div className="font-medium">
                                          {format(weekStart, 'dd MMM', { locale: es })} - {format(addWeeks(weekStart, 1), 'dd MMM', { locale: es })}
                                        </div>
                                        <div className="text-muted-foreground">
                                          {format(weekStart, 'yyyy', { locale: es })}
                                        </div>
                                      </div>
                                      <Input
                                        type="number"
                                        value={currentHours}
                                        onChange={(e) => updateWeeklyHours(member.id, weekStart, Number(e.target.value))}
                                        className="w-16 h-8 text-center"
                                        min="0"
                                        max="60"
                                      />
                                    </div>
                                  );
                                })}
                              </div>
                              <Button
                                size="sm"
                                onClick={() => setShowWeeklyCalendar(null)}
                                className="w-full"
                              >
                                Cerrar
                              </Button>
                            </div>
                          </PopoverContent>
                        </Popover>
                      </div>
                    </div>

                    {/* Acciones */}
                    {userRole === "manager" && (
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {/* Editar miembro */}}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {/* Eliminar miembro */}}
                          className="text-destructive hover:text-destructive-foreground hover:bg-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Resumen de Capacidad */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="shadow-elegant">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Capacidad Total Semanal
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {teamMembers.filter(m => m.status === 'active').reduce((acc, member) => acc + member.weeklyHours, 0)}h
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Solo miembros activos
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-elegant">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Promedio por Miembro
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {Math.round(teamMembers.filter(m => m.status === 'active').reduce((acc, member) => acc + member.weeklyHours, 0) / teamMembers.filter(m => m.status === 'active').length)}h
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Horas por semana
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-elegant">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Miembros Activos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {teamMembers.filter(m => m.status === 'active').length}/{teamMembers.length}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              En el equipo
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Información de roles */}
      <Card className="shadow-elegant bg-accent/20">
        <CardContent className="pt-6">
          <div className="text-sm text-muted-foreground">
            <h4 className="font-medium mb-2">Permisos por Rol:</h4>
            <ul className="space-y-1">
              <li><strong>Manager:</strong> Puede añadir/eliminar miembros y editar horas de cualquier empleado</li>
              <li><strong>Empleado:</strong> Solo puede editar sus propias horas disponibles por semana</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}