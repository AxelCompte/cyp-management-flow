import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface TeamMember {
  id: string;
  name: string;
  avatar: string;
  totalHours: number;
  usedHours: number;
  profileImage?: string;
}

interface TeamMemberListProps {
  onDragStart: (memberId: string) => void;
}

export default function TeamMemberList({ onDragStart }: TeamMemberListProps) {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([
    {
      id: "1",
      name: "María García",
      avatar: "MG",
      totalHours: 40,
      usedHours: 32,
    },
    {
      id: "2", 
      name: "Juan Pérez",
      avatar: "JP",
      totalHours: 40,
      usedHours: 28,
    },
    {
      id: "3",
      name: "Ana Martín", 
      avatar: "AM",
      totalHours: 32,
      usedHours: 24,
    },
    {
      id: "4",
      name: "Carlos López",
      avatar: "CL", 
      totalHours: 40,
      usedHours: 36,
    },
    {
      id: "5",
      name: "Luis Rodríguez",
      avatar: "LR",
      totalHours: 36,
      usedHours: 20,
    },
  ]);

  const handleDragStart = (e: React.DragEvent, memberId: string) => {
    e.dataTransfer.setData("text/plain", memberId);
    onDragStart(memberId);
  };

  const updateMemberHours = (memberId: string, hoursToAdd: number) => {
    setTeamMembers(prev => 
      prev.map(member => 
        member.id === memberId 
          ? { ...member, usedHours: Math.min(member.usedHours + hoursToAdd, member.totalHours) }
          : member
      )
    );
  };

  // Expose updateMemberHours to parent component
  (window as any).updateMemberHours = updateMemberHours;

  return (
    <Card className="shadow-elegant">
      <CardHeader>
        <CardTitle className="text-lg">Equipo Disponible</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {teamMembers.map((member) => {
          const availableHours = member.totalHours - member.usedHours;
          const progressPercentage = (member.usedHours / member.totalHours) * 100;
          
          return (
            <div
              key={member.id}
              className="flex items-center gap-4 p-3 border border-border rounded-lg hover:bg-accent/50 transition-colors cursor-grab active:cursor-grabbing"
              draggable
              onDragStart={(e) => handleDragStart(e, member.id)}
            >
              {/* Avatar */}
              <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center text-primary-foreground font-semibold text-sm drag-handle">
                {member.avatar}
              </div>
              
              {/* Member Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-medium text-foreground truncate">{member.name}</h4>
                  <span className="text-sm text-muted-foreground">
                    {availableHours}h disponibles
                  </span>
                </div>
                
                {/* Progress Bar */}
                <div className="space-y-1">
                  <Progress 
                    value={progressPercentage} 
                    className="h-2"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>{member.usedHours}h / {member.totalHours}h</span>
                    <span>{Math.round(progressPercentage)}% ocupado</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}