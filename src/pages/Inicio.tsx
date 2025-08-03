import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  Plus, 
  Calendar,
  TrendingUp,
  Users,
  Target
} from "lucide-react";
import { useState } from "react";

export default function Inicio() {
  const [notes, setNotes] = useState("• Revisar propuesta cliente ABC\n• Preparar presentación Q4\n• Llamada con equipo desarrollo");

  // Datos de ejemplo
  const metrics = {
    activeTasks: 12,
    dueSoon: 3,
    completed: 8,
    avgDuration: "2.5 días"
  };

  const upcomingTasks = [
    { id: 1, title: "Revisar diseño UI", project: "Proyecto Alpha", dueDate: "Hoy", priority: "high" },
    { id: 2, title: "Actualizar documentación", project: "Proyecto Beta", dueDate: "Mañana", priority: "medium" },
    { id: 3, title: "Testing módulo pagos", project: "Proyecto Gamma", dueDate: "2 días", priority: "high" },
  ];

  const recentActivity = [
    { id: 1, action: "Tarea completada", task: "Implementar autenticación", time: "hace 2h" },
    { id: 2, action: "Nueva tarea asignada", task: "Revisar código backend", time: "hace 4h" },
    { id: 3, action: "Comentario añadido", task: "Diseño dashboard", time: "hace 6h" },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Panel de Inicio</h1>
          <p className="text-muted-foreground mt-1">
            Resumen de tu actividad y tareas pendientes
          </p>
        </div>
        <Button className="bg-gradient-primary hover:shadow-glow">
          <Plus className="w-4 h-4 mr-2" />
          Nueva Tarea
        </Button>
      </div>

      {/* Métricas principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="shadow-elegant hover:shadow-glow transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Tareas Activas
            </CardTitle>
            <Target className="h-5 w-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{metrics.activeTasks}</div>
            <p className="text-xs text-success">
              <TrendingUp className="inline w-3 h-3 mr-1" />
              +2 desde ayer
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-elegant hover:shadow-glow transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Próximas a Vencer
            </CardTitle>
            <AlertTriangle className="h-5 w-5 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{metrics.dueSoon}</div>
            <p className="text-xs text-warning">
              Requieren atención
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-elegant hover:shadow-glow transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Completadas Hoy
            </CardTitle>
            <CheckCircle2 className="h-5 w-5 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{metrics.completed}</div>
            <p className="text-xs text-success">
              ¡Excelente progreso!
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-elegant hover:shadow-glow transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Duración Promedio
            </CardTitle>
            <Clock className="h-5 w-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{metrics.avgDuration}</div>
            <p className="text-xs text-muted-foreground">
              Por tarea completada
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Tareas próximas a vencer */}
        <Card className="lg:col-span-2 shadow-elegant">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" />
              Tareas Próximas a Vencer
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingTasks.map((task) => (
                <div key={task.id} className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-accent/50 transition-colors">
                  <div className="flex-1">
                    <h4 className="font-medium text-foreground">{task.title}</h4>
                    <p className="text-sm text-muted-foreground">{task.project}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant={task.priority === 'high' ? 'destructive' : 'secondary'}>
                      {task.priority === 'high' ? 'Alta' : 'Media'}
                    </Badge>
                    <span className="text-sm text-muted-foreground">{task.dueDate}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Notas y recordatorios */}
        <Card className="shadow-elegant">
          <CardHeader>
            <CardTitle className="text-lg">Notas y Recordatorios</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Añade tus notas y recordatorios aquí..."
              className="min-h-[200px] resize-none"
            />
            <Button variant="outline" className="w-full mt-3">
              Guardar Notas
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Actividad reciente */}
      <Card className="shadow-elegant">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-primary" />
            Actividad Reciente
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-accent/50 transition-colors">
                <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm">
                    <span className="font-medium text-foreground">{activity.action}:</span>
                    <span className="text-muted-foreground ml-1">{activity.task}</span>
                  </p>
                  <p className="text-xs text-muted-foreground">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}