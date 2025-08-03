import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Plus, 
  List, 
  Kanban, 
  Calendar,
  BarChart3,
  Filter,
  Search,
  Eye,
  EyeOff
} from "lucide-react";
import { Input } from "@/components/ui/input";

export default function MisTareas() {
  const [viewMode, setViewMode] = useState("list");
  const [searchTerm, setSearchTerm] = useState("");

  // Datos de ejemplo
  const projects = [
    { 
      id: 1, 
      name: "Proyecto Alpha", 
      tasksCount: 8, 
      status: "active", 
      progress: 65,
      visible: true
    },
    { 
      id: 2, 
      name: "Proyecto Beta", 
      tasksCount: 12, 
      status: "active", 
      progress: 40,
      visible: true
    },
    { 
      id: 3, 
      name: "Proyecto Gamma", 
      tasksCount: 5, 
      status: "planning", 
      progress: 20,
      visible: false
    },
  ];

  const tasks = [
    {
      id: 1,
      title: "Implementar autenticación",
      project: "Proyecto Alpha",
      status: "in-progress",
      priority: "high",
      assignee: "Tú",
      dueDate: "2024-01-15",
      description: "Desarrollar sistema de login con JWT"
    },
    {
      id: 2,
      title: "Diseñar dashboard",
      project: "Proyecto Beta",
      status: "todo",
      priority: "medium",
      assignee: "María García",
      dueDate: "2024-01-18",
      description: "Crear mockups del panel principal"
    },
    {
      id: 3,
      title: "Testing unitario",
      project: "Proyecto Alpha",
      status: "review",
      priority: "low",
      assignee: "Tú",
      dueDate: "2024-01-20",
      description: "Escribir tests para módulo de usuarios"
    },
  ];

  const kanbanColumns = [
    { id: "backlog", title: "Backlog", color: "bg-muted" },
    { id: "todo", title: "Por Hacer", color: "bg-blue-50" },
    { id: "in-progress", title: "En Progreso", color: "bg-yellow-50" },
    { id: "review", title: "Revisión", color: "bg-purple-50" },
    { id: "done", title: "Completado", color: "bg-green-50" },
  ];

  const getStatusBadge = (status: string) => {
    const variants = {
      "active": "default",
      "planning": "secondary",
      "completed": "default"
    } as const;
    return variants[status as keyof typeof variants] || "secondary";
  };

  const getTaskStatusBadge = (status: string) => {
    const variants = {
      "todo": "secondary",
      "in-progress": "default",
      "review": "secondary",
      "done": "default"
    } as const;
    return variants[status as keyof typeof variants] || "secondary";
  };

  const getPriorityBadge = (priority: string) => {
    const variants = {
      "high": "destructive",
      "medium": "secondary",
      "low": "secondary"
    } as const;
    return variants[priority as keyof typeof variants] || "secondary";
  };

  const filteredTasks = tasks.filter(task => 
    task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    task.project.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Mis Tareas</h1>
          <p className="text-muted-foreground mt-1">
            Gestiona tus proyectos y tareas asignadas
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Plus className="w-4 h-4 mr-2" />
            Nuevo Proyecto
          </Button>
          <Button className="bg-gradient-primary hover:shadow-glow">
            <Plus className="w-4 h-4 mr-2" />
            Nueva Tarea
          </Button>
        </div>
      </div>

      {/* Proyectos Overview */}
      <Card className="shadow-elegant">
        <CardHeader>
          <CardTitle>Mis Proyectos</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.map((project) => (
              <div
                key={project.id}
                className={`p-4 rounded-lg border border-border hover:shadow-md transition-all duration-300 ${
                  project.visible ? 'bg-card' : 'bg-muted/50 opacity-60'
                }`}
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-semibold text-foreground">{project.name}</h3>
                    <p className="text-sm text-muted-foreground">{project.tasksCount} tareas</p>
                  </div>
                  <div className="flex gap-2">
                    <Badge variant={getStatusBadge(project.status)}>
                      {project.status === 'active' ? 'Activo' : 
                       project.status === 'planning' ? 'Planificación' : 'Completado'}
                    </Badge>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {/* Toggle visibility */}}
                    >
                      {project.visible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                    </Button>
                  </div>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-gradient-primary h-2 rounded-full transition-all duration-500"
                    style={{ width: `${project.progress}%` }}
                  ></div>
                </div>
                <p className="text-xs text-muted-foreground mt-2">{project.progress}% completado</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Filtros y Vista */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div className="flex items-center gap-3 w-full lg:w-auto">
          <div className="relative flex-1 lg:w-80">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Buscar tareas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button variant="outline">
            <Filter className="w-4 h-4 mr-2" />
            Filtros
          </Button>
        </div>

        <Tabs value={viewMode} onValueChange={setViewMode} className="w-full lg:w-auto">
          <TabsList className="grid w-full lg:w-auto grid-cols-4">
            <TabsTrigger value="list" className="flex items-center gap-2">
              <List className="w-4 h-4" />
              <span className="hidden sm:inline">Lista</span>
            </TabsTrigger>
            <TabsTrigger value="kanban" className="flex items-center gap-2">
              <Kanban className="w-4 h-4" />
              <span className="hidden sm:inline">Kanban</span>
            </TabsTrigger>
            <TabsTrigger value="calendar" className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span className="hidden sm:inline">Calendario</span>
            </TabsTrigger>
            <TabsTrigger value="gantt" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              <span className="hidden sm:inline">Gantt</span>
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Contenido de Tareas */}
      <Tabs value={viewMode} onValueChange={setViewMode}>
        {/* Vista Lista */}
        <TabsContent value="list" className="space-y-4">
          <Card className="shadow-elegant">
            <CardContent className="p-0">
              <div className="divide-y divide-border">
                {filteredTasks.map((task) => (
                  <div key={task.id} className="p-4 hover:bg-accent/50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-medium text-foreground">{task.title}</h3>
                          <Badge variant={getTaskStatusBadge(task.status)}>
                            {task.status === 'todo' ? 'Por Hacer' :
                             task.status === 'in-progress' ? 'En Progreso' :
                             task.status === 'review' ? 'Revisión' : 'Completado'}
                          </Badge>
                          <Badge variant={getPriorityBadge(task.priority)}>
                            {task.priority === 'high' ? 'Alta' :
                             task.priority === 'medium' ? 'Media' : 'Baja'}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-1">{task.description}</p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span>Proyecto: {task.project}</span>
                          <span>Asignado a: {task.assignee}</span>
                          <span>Vence: {task.dueDate}</span>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">
                        Editar
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Vista Kanban */}
        <TabsContent value="kanban">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 overflow-x-auto">
            {kanbanColumns.map((column) => (
              <Card key={column.id} className="min-h-[500px] shadow-elegant">
                <CardHeader className={`${column.color} rounded-t-lg`}>
                  <CardTitle className="text-sm">{column.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-3 space-y-3">
                  {filteredTasks
                    .filter(task => task.status === column.id)
                    .map((task) => (
                      <div
                        key={task.id}
                        className="p-3 bg-card border border-border rounded-lg hover:shadow-md transition-all cursor-pointer"
                      >
                        <h4 className="font-medium text-sm mb-2">{task.title}</h4>
                        <p className="text-xs text-muted-foreground mb-2">{task.project}</p>
                        <div className="flex justify-between items-center">
                          <Badge variant={getPriorityBadge(task.priority)} className="text-xs">
                            {task.priority === 'high' ? 'Alta' :
                             task.priority === 'medium' ? 'Media' : 'Baja'}
                          </Badge>
                          <span className="text-xs text-muted-foreground">{task.dueDate}</span>
                        </div>
                      </div>
                    ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Vista Calendario */}
        <TabsContent value="calendar">
          <Card className="shadow-elegant">
            <CardContent className="p-6">
              <div className="text-center text-muted-foreground">
                <Calendar className="w-12 h-12 mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">Vista de Calendario</h3>
                <p>Funcionalidad de calendario en desarrollo</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Vista Gantt */}
        <TabsContent value="gantt">
          <Card className="shadow-elegant">
            <CardContent className="p-6">
              <div className="text-center text-muted-foreground">
                <BarChart3 className="w-12 h-12 mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">Diagrama de Gantt</h3>
                <p>Funcionalidad de Gantt en desarrollo</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}