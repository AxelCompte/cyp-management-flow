import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import IndexRedirect from "./pages/IndexRedirect";
import Inicio from "./pages/Inicio";
import MisTareas from "./pages/MisTareas";
import Paneles from "./pages/Paneles";
import GestionEquipo from "./pages/GestionEquipo";
import Dashboard from "./pages/Dashboard";
import Configuracion from "./pages/Configuracion";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<IndexRedirect />} />
            <Route path="/inicio" element={<Inicio />} />
            <Route path="/mis-tareas" element={<MisTareas />} />
            <Route path="/paneles" element={<Paneles />} />
            <Route path="/gestion-equipo" element={<GestionEquipo />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/configuracion" element={<Configuracion />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
