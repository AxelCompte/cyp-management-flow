import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  BarChart3, 
  TrendingUp,
  Calendar,
  Users,
  Target,
  Clock,
  PieChart,
  Activity,
  Award,
  Filter
} from "lucide-react";

export default function Dashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState("month");
  const [selectedTeam, setSelectedTeam] = useState("all");
  const userRole = "admin"; // Simular rol del usuario actual

  // Datos de ejemplo para gráficos
  const projectStats = [
    { name: "Proyecto Alpha", completed: 12, active: 8, onHold: 2, status: "on-track" },
    { name: "Proyecto Beta", completed: 8, active: 15, onHold: 1, status: "at-risk" },
    { name: "Proyecto Gamma", completed: 6, active: 4, onHold: 0, status: "completed" },
  ];

  const teamPerformance = [
    { name: "Juan Pérez", completed: 15, inProgress: 3, hoursWorked: 120, efficiency: 92 },
    { name: "María García", completed: 18, inProgress: 2, hoursWorked: 140, efficiency: 88 },
    { name: "Carlos López", completed: 12, inProgress: 4, hoursWorked: 100, efficiency: 85 },
    { name: "Ana Martín", completed: 14, inProgress: 5, hoursWorked: 130, efficiency: 90 },
  ];

  const timelineData = [
    { week: "Sem 1", completed: 8, created: 12 },
    { week: "Sem 2", completed: 15, created: 10 },
    { week: "Sem 3", completed: 12, created: 14 },
    { week: "Sem 4", completed: 18, created: 8 },
  ];

  const categoryDistribution = [
    { category: "Activas", count: 24, color: "bg-blue-500" },
    { category: "Backlog", count: 18, color: "bg-gray-500" },
    { category: "En Pausa", count: 6, color: "bg-yellow-500" },
    { category: "Completadas", count: 45, color: "bg-green-500" },
  ];

  const getStatusBadge = (status: string) => {
    const variants = {
      "on-track": { variant: "success", label: "En Progreso" },
      "at-risk": { variant: "warning", label: "En Riesgo" },
      "completed": { variant: "default", label: "Completado" },
      "delayed": { variant: "destructive", label: "Retrasado" }
    };
    return variants[status as keyof typeof variants] || variants["on-track"];
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Análisis y métricas de productividad
          </p>
        </div>
        <div className="flex gap-3">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Período" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">Esta Semana</SelectItem>
              <SelectItem value="month">Este Mes</SelectItem>
              <SelectItem value="quarter">Trimestre</SelectItem>
              <SelectItem value="year">Año</SelectItem>
            </SelectContent>
          </Select>
          {userRole === "admin" && (
            <Select value={selectedTeam} onValueChange={setSelectedTeam}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Equipo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los Equipos</SelectItem>
                <SelectItem value="frontend">Frontend</SelectItem>
                <SelectItem value="backend">Backend</SelectItem>
                <SelectItem value="design">Diseño</SelectItem>
              </SelectContent>
            </Select>
          )}
        </div>
      </div>

      {/* Métricas principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="shadow-elegant hover:shadow-glow transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Tareas Completadas
            </CardTitle>
            <Target className="h-5 w-5 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">45</div>
            <p className="text-xs text-success">
              <TrendingUp className="inline w-3 h-3 mr-1" />
              +12% vs mes anterior
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-elegant hover:shadow-glow transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Proyectos Activos
            </CardTitle>
            <Activity className="h-5 w-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">8</div>
            <p className="text-xs text-muted-foreground">
              3 en riesgo, 5 en progreso
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-elegant hover:shadow-glow transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Horas Trabajadas
            </CardTitle>
            <Clock className="h-5 w-5 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">1,240h</div>
            <p className="text-xs text-muted-foreground">
              Este mes
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-elegant hover:shadow-glow transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Eficiencia Promedio
            </CardTitle>
            <Award className="h-5 w-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">89%</div>
            <p className="text-xs text-success">
              +3% vs mes anterior
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="projects" className="space-y-6">
        <TabsList className="grid w-full lg:w-auto grid-cols-3">
          <TabsTrigger value="projects">Proyectos</TabsTrigger>
          <TabsTrigger value="team">Equipo</TabsTrigger>
          {userRole === "admin" && <TabsTrigger value="admin">Vista Admin</TabsTrigger>}
        </TabsList>

        {/* Vista de Proyectos */}
        <TabsContent value="projects" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Estado de Proyectos */}
            <Card className="shadow-elegant">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-primary" />
                  Estado de Proyectos
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {projectStats.map((project, index) => {
                    const total = project.completed + project.active + project.onHold;
                    const completedPercentage = (project.completed / total) * 100;
                    const statusInfo = getStatusBadge(project.status);
                    
                    return (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-medium text-foreground">{project.name}</span>
                          <Badge variant={statusInfo.variant as any}>
                            {statusInfo.label}
                          </Badge>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div
                            className="bg-gradient-primary h-2 rounded-full transition-all duration-500"
                            style={{ width: `${completedPercentage}%` }}
                          ></div>
                        </div>
                        <div className="flex justify-between text-sm text-muted-foreground">
                          <span>{project.completed} completadas</span>
                          <span>{project.active} activas</span>
                          <span>{project.onHold} pausadas</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Distribución por Categorías */}
            <Card className="shadow-elegant">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="w-5 h-5 text-primary" />
                  Distribución de Tareas
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {categoryDistribution.map((category, index) => {
                    const total = categoryDistribution.reduce((sum, cat) => sum + cat.count, 0);
                    const percentage = (category.count / total) * 100;
                    
                    return (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-3 h-3 rounded-full ${category.color}`}></div>
                          <span className="text-sm font-medium text-foreground">{category.category}</span>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-bold text-foreground">{category.count}</div>
                          <div className="text-xs text-muted-foreground">{percentage.toFixed(1)}%</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Timeline de Tareas */}
          <Card className="shadow-elegant">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                Evolución Temporal
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {timelineData.map((week, index) => (
                  <div key={index} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                    <div className="font-medium text-foreground">{week.week}</div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Completadas</span>
                        <span className="font-medium text-success">{week.completed}</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div
                          className="bg-success h-2 rounded-full"
                          style={{ width: `${(week.completed / 20) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Creadas</span>
                        <span className="font-medium text-primary">{week.created}</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div
                          className="bg-primary h-2 rounded-full"
                          style={{ width: `${(week.created / 20) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Vista de Equipo */}
        <TabsContent value="team" className="space-y-6">
          <Card className="shadow-elegant">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" />
                Rendimiento del Equipo
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {teamPerformance.map((member, index) => (
                  <div key={index} className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center p-4 rounded-lg border border-border hover:bg-accent/50 transition-colors">
                    <div>
                      <div className="font-medium text-foreground">{member.name}</div>
                      <div className="text-sm text-muted-foreground">{member.hoursWorked}h trabajadas</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-success">{member.completed}</div>
                      <div className="text-xs text-muted-foreground">Completadas</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-warning">{member.inProgress}</div>
                      <div className="text-xs text-muted-foreground">En Progreso</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-primary">{member.efficiency}%</div>
                      <div className="text-xs text-muted-foreground">Eficiencia</div>
                    </div>
                    <div className="flex justify-center">
                      <Badge variant={member.efficiency >= 90 ? "default" : member.efficiency >= 80 ? "secondary" : "destructive"}>
                        {member.efficiency >= 90 ? "Excelente" : member.efficiency >= 80 ? "Bueno" : "Mejorable"}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Vista Admin */}
        {userRole === "admin" && (
          <TabsContent value="admin" className="space-y-6">
            <Card className="shadow-elegant">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-primary" />
                  Vista Ejecutiva - Todos los Equipos
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center text-muted-foreground py-12">
                  <BarChart3 className="w-16 h-16 mx-auto mb-4 text-primary" />
                  <h3 className="text-xl font-semibold mb-2">Dashboard Ejecutivo</h3>
                  <p className="mb-4">Vista comparativa de todos los equipos y proyectos</p>
                  <p className="text-sm">Esta funcionalidad estará disponible próximamente</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
}