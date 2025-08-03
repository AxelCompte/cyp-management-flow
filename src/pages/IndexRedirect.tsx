import { Navigate } from "react-router-dom";

const Index = () => {
  // Redirigir a la página de inicio
  return <Navigate to="/inicio" replace />;
};

export default Index;
