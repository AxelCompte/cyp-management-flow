import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Edit, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Task {
  id: number;
  title: string;
  description: string;
  status: string;
  priority: string;
  assignee: string | null;
  estimatedHours: number;
  project: string;
}

interface DroppableTaskCardProps {
  task: Task;
  onTaskUpdate: (taskId: number, updates: Partial<Task>) => void;
  getPriorityBadge: (priority: string) => string;
}

export default function DroppableTaskCard({ task, onTaskUpdate, getPriorityBadge }: DroppableTaskCardProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const { toast } = useToast();

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const memberId = e.dataTransfer.getData("text/plain");
    
    if (memberId) {
      // Get member name from team data (this would normally come from props or context)
      const memberNames: { [key: string]: string } = {
        "1": "María García",
        "2": "Juan Pérez", 
        "3": "Ana Martín",
        "4": "Carlos López",
        "5": "Luis Rodríguez",
      };
      
      const memberName = memberNames[memberId] || "Usuario desconocido";
      
      // Update task assignee
      onTaskUpdate(task.id, { assignee: memberName });
      
      // Update member hours
      if ((window as any).updateMemberHours) {
        (window as any).updateMemberHours(memberId, task.estimatedHours);
      }
      
      toast({
        title: "Tarea asignada",
        description: `Tarea "${task.title}" asignada a ${memberName}. ${task.estimatedHours}h descontadas de su disponibilidad.`,
      });
    }
  };

  return (
    <div
      className={`p-3 bg-card border rounded-lg hover:shadow-md transition-all cursor-pointer group ${
        isDragOver ? 'border-primary bg-primary/5 shadow-lg' : 'border-border'
      }`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div className="flex justify-between items-start mb-2">
        <h4 className="font-medium text-sm text-foreground group-hover:text-primary transition-colors">
          {task.title}
        </h4>
        <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
          <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
            <Edit className="w-3 h-3" />
          </Button>
          <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
            <Trash2 className="w-3 h-3" />
          </Button>
        </div>
      </div>
      
      <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
        {task.description}
      </p>
      
      <div className="flex justify-between items-center mb-2">
        <Badge variant={getPriorityBadge(task.priority) as any} className="text-xs">
          {task.priority === 'high' ? 'Alta' :
           task.priority === 'medium' ? 'Media' : 'Baja'}
        </Badge>
        <span className="text-xs text-muted-foreground">{task.estimatedHours}h</span>
      </div>
      
      <div className="text-xs text-muted-foreground flex items-center justify-between">
        <span>{task.assignee || "Sin asignar"}</span>
        {isDragOver && (
          <span className="text-primary font-medium">Soltar para asignar</span>
        )}
      </div>
    </div>
  );
}