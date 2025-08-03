import { useState } from "react";
import { 
  Home, 
  CheckSquare, 
  Kanban, 
  Users, 
  BarChart3, 
  Settings,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

const navigationItems = [
  { title: "Inicio", url: "/inicio", icon: Home },
  { title: "Mis Tareas", url: "/mis-tareas", icon: CheckSquare },
  { title: "Paneles", url: "/paneles", icon: Kanban },
  { title: "Gestión Equipo", url: "/gestion-equipo", icon: Users },
  { title: "Dashboard", url: "/dashboard", icon: BarChart3 },
  { title: "Configuración", url: "/configuracion", icon: Settings },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const location = useLocation();
  const currentPath = location.pathname;
  
  const isCollapsed = state === "collapsed";

  const isActive = (path: string) => {
    if (path === "/inicio" && (currentPath === "/" || currentPath === "/inicio")) return true;
    if (path !== "/inicio" && currentPath.startsWith(path)) return true;
    return false;
  };

  const getNavClassName = (itemUrl: string) => {
    return isActive(itemUrl) 
      ? "bg-primary text-primary-foreground font-medium shadow-sm" 
      : "hover:bg-accent hover:text-accent-foreground";
  };

  return (
    <Sidebar className={`transition-all duration-300 ${isCollapsed ? "w-16" : "w-64"}`}>
      <SidebarContent className="bg-card border-r border-border">
        {/* Logo/Header */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">C</span>
            </div>
            {!isCollapsed && (
              <div>
                <h2 className="font-semibold text-foreground">CypCore</h2>
                <p className="text-xs text-muted-foreground">Task Manager</p>
              </div>
            )}
          </div>
        </div>

        <SidebarGroup>
          <SidebarGroupLabel className={isCollapsed ? "sr-only" : ""}>
            Navegación Principal
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigationItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      className={`${getNavClassName(item.url)} flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:scale-[1.02]`}
                      title={isCollapsed ? item.title : undefined}
                    >
                      <item.icon className="h-5 w-5 shrink-0" />
                      {!isCollapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Footer */}
        {!isCollapsed && (
          <div className="mt-auto p-4 border-t border-border">
            <div className="text-xs text-muted-foreground">
              © 2024 CypCore Task Manager
            </div>
          </div>
        )}
      </SidebarContent>
    </Sidebar>
  );
}