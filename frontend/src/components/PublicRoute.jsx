import { Navigate, Outlet } from "react-router";
import { useAuth } from "@/hooks/useAuth";

/**
 * Wrapper para rutas públicas (login, register, recuperación de contraseña).
 * Si el usuario ya tiene sesión activa, lo redirige al dashboard.
 * Mientras se valida la sesión, no renderiza nada para evitar flashes de contenido.
 */
function PublicRoute() {
  const { user, loading } = useAuth();

  // Mientras se verifica la sesión no mostramos nada para evitar un flash de la página de login
  if (loading) {
    return null;
  }

  // Si ya hay sesión activa, redirigimos al dashboard
  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  // Sin sesión: renderizamos la ruta pública normalmente
  return <Outlet />;
}

export default PublicRoute;
