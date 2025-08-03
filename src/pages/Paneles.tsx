import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import TeamMemberList from "@/components/TeamMemberList";
import DroppableTaskCard from "@/components/DroppableTaskCard";
import { 
  Plus, 
  List, 
  Kanban, 
  Calendar,
  BarChart3,
  Edit,
  Trash2,
  Users,
  Clock,
  Target
} from "lucide-react";

export default function Paneles() {
  const [selectedProject, setSelectedProject] = useState("1");
  const [viewMode, setViewMode] = useState("kanban");
  const [draggedMember, setDraggedMember] = useState<string | null>(null);

  // Datos de ejemplo
  const projects = [
    { id: "1", name: "Proyecto Alpha", description: "Desarrollo de aplicación web", teamSize: 5 },
    { id: "2", name: "Proyecto Beta", description: "Rediseño de sistema legacy", teamSize: 3 },
    { id: "3", name: "Proyecto Gamma", description: "Implementación API REST", teamSize: 4 },
  ];

  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Configurar base de datos",
      description: "Configurar PostgreSQL y migraciones iniciales",
      status: "backlog",
      priority: "high",
      assignee: null,
      estimatedHours: 8,
      project: "1"
    },
    {
      id: 2,
      title: "Diseñar API endpoints",
      description: "Definir estructura REST para usuarios y autenticación",
      status: "todo",
      priority: "high",
      assignee: null,
      estimatedHours: 16,
      project: "1"
    },
    {
      id: 3,
      title: "Implementar autenticación JWT",
      description: "Desarrollo del sistema de login con tokens JWT",
      status: "in-progress",
      priority: "high",
      assignee: null,
      estimatedHours: 12,
      project: "1"
    },
    {
      id: 4,
      title: "Testing unitario módulo usuarios",
      description: "Escribir tests para CRUD de usuarios",
      status: "review",
      priority: "medium",
      assignee: null,
      estimatedHours: 6,
      project: "1"
    },
    {
      id: 5,
      title: "Documentación API",
      description: "Documentar endpoints con Swagger",
      status: "done",
      priority: "low",
      assignee: null,
      estimatedHours: 4,
      project: "1"
    }
  ]);

  const kanbanColumns = [
    { id: "backlog", title: "Backlog", color: "bg-gray-100", textColor: "text-gray-700" },
    { id: "todo", title: "Next Sprint", color: "bg-blue-100", textColor: "text-blue-700" },
    { id: "in-progress", title: "Active", color: "bg-yellow-100", textColor: "text-yellow-700" },
    { id: "review", title: "Test", color: "bg-purple-100", textColor: "text-purple-700" },
    { id: "done", title: "Done", color: "bg-green-100", textColor: "text-green-700" },
  ];

  const selectedProjectData = projects.find(p => p.id === selectedProject);
  const projectTasks = tasks.filter(task => task.project === selectedProject);

  const getPriorityBadge = (priority: string) => {
    const variants = {
      "high": "destructive",
      "medium": "secondary",
      "low": "secondary"
    } as const;
    return variants[priority as keyof typeof variants] || "secondary";
  };

  const getStatusBadge = (status: string) => {
    const statusMap = {
      "backlog": { variant: "secondary", label: "Backlog" },
      "todo": { variant: "default", label: "Por Hacer" },
      "in-progress": { variant: "secondary", label: "En Progreso" },
      "review": { variant: "default", label: "Revisión" },
      "done": { variant: "default", label: "Completado" }
    } as const;
    return statusMap[status as keyof typeof statusMap] || { variant: "secondary", label: status };
  };

  const handleTaskUpdate = (taskId: number, updates: Partial<typeof tasks[0]>) => {
    setTasks(prev => 
      prev.map(task => 
        task.id === taskId ? { ...task, ...updates } : task
      )
    );
  };

  const handleDragStart = (memberId: string) => {
    setDraggedMember(memberId);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* Team Members Sidebar */}
      <div className="lg:col-span-1">
        <TeamMemberList onDragStart={handleDragStart} />
      </div>
      
      {/* Main Content */}
      <div className="lg:col-span-3 space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Paneles de Proyecto</h1>
          <p className="text-muted-foreground mt-1">
            Gestiona tareas por proyecto con diferentes vistas
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Edit className="w-4 h-4 mr-2" />
            Editar Proyecto
          </Button>
          <Button className="bg-gradient-primary hover:shadow-glow">
            <Plus className="w-4 h-4 mr-2" />
            Nueva Tarea
          </Button>
        </div>
      </div>

      {/* Selector de Proyecto */}
      <Card className="shadow-elegant">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Seleccionar Proyecto</span>
            <Select value={selectedProject} onValueChange={setSelectedProject}>
              <SelectTrigger className="w-64">
                <SelectValue placeholder="Selecciona un proyecto" />
              </SelectTrigger>
              <SelectContent>
                {projects.map((project) => (
                  <SelectItem key={project.id} value={project.id}>
                    {project.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardTitle>
        </CardHeader>
        {selectedProjectData && (
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-foreground">{selectedProjectData.name}</h3>
                <p className="text-muted-foreground">{selectedProjectData.description}</p>
              </div>
              <div className="flex items-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  <span>{selectedProjectData.teamSize} miembros</span>
                </div>
                <div className="flex items-center gap-2">
                  <Target className="w-4 h-4" />
                  <span>{projectTasks.length} tareas</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>{projectTasks.reduce((acc, task) => acc + task.estimatedHours, 0)}h estimadas</span>
                </div>
              </div>
            </div>
          </CardContent>
        )}
      </Card>

      {/* Selector de Vista */}
      <Tabs value={viewMode} onValueChange={setViewMode}>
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

        {/* Vista Lista */}
        <TabsContent value="list" className="space-y-4">
          <Card className="shadow-elegant">
            <CardContent className="p-0">
              <div className="divide-y divide-border">
                {projectTasks.map((task) => {
                  const statusInfo = getStatusBadge(task.status);
                  return (
                    <div key={task.id} className="p-4 hover:bg-accent/50 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-medium text-foreground">{task.title}</h3>
                            <Badge variant={statusInfo.variant as any}>
                              {statusInfo.label}
                            </Badge>
                            <Badge variant={getPriorityBadge(task.priority)}>
                              {task.priority === 'high' ? 'Alta' :
                               task.priority === 'medium' ? 'Media' : 'Baja'}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">{task.description}</p>
                           <div className="flex items-center gap-4 text-xs text-muted-foreground">
                             <span>Asignado a: {task.assignee || "Sin asignar"}</span>
                             <span>Estimado: {task.estimatedHours}h</span>
                           </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Vista Kanban */}
        <TabsContent value="kanban">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 overflow-x-auto">
            {kanbanColumns.map((column) => {
              const columnTasks = projectTasks.filter(task => task.status === column.id);
              return (
                <Card key={column.id} className="min-h-[600px] shadow-elegant">
                  <CardHeader className={`${column.color} rounded-t-lg`}>
                    <CardTitle className={`text-sm flex items-center justify-between ${column.textColor}`}>
                      <span>{column.title}</span>
                      <Badge variant="secondary" className="bg-white text-gray-700">
                        {columnTasks.length}
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                   <CardContent className="p-3 space-y-3">
                     {columnTasks.map((task) => (
                       <DroppableTaskCard
                         key={task.id}
                         task={task}
                         onTaskUpdate={handleTaskUpdate}
                         getPriorityBadge={getPriorityBadge}
                       />
                     ))}
                    <Button 
                      variant="outline" 
                      className="w-full border-2 border-dashed border-border hover:border-primary hover:text-primary transition-colors"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Añadir tarea
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        {/* Vista Calendario */}
        <TabsContent value="calendar">
          <Card className="shadow-elegant">
            <CardContent className="p-6">
              <div className="text-center text-muted-foreground">
                <Calendar className="w-16 h-16 mx-auto mb-4 text-primary" />
                <h3 className="text-xl font-semibold mb-2">Vista de Calendario</h3>
                <p className="mb-4">Visualiza tus tareas en un calendario interactivo</p>
                <p className="text-sm">Esta funcionalidad estará disponible próximamente</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Vista Gantt */}
        <TabsContent value="gantt">
          <Card className="shadow-elegant">
            <CardContent className="p-6">
              <div className="text-center text-muted-foreground">
                <BarChart3 className="w-16 h-16 mx-auto mb-4 text-primary" />
                <h3 className="text-xl font-semibold mb-2">Diagrama de Gantt</h3>
                <p className="mb-4">Visualiza la cronología y dependencias de tareas</p>
                <p className="text-sm">Esta funcionalidad estará disponible próximamente</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      </div>
    </div>
  );
}