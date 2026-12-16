import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function ProtectedRoute() {
  const { isHydrating, isAuthenticated } = useAuth();
  const location = useLocation();

  // TODO: ajustar
  if (!isHydrating) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div
          role="status"
          aria-label="Loading"
          className="h-10 w-10 animate-spin rounded-full border-4 border-zinc-200 border-t-zinc-900 motion-reduce:animate-[spin_2s_linear_infinite]"
        />
      </div>
    );
  }

  if (!isAuthenticated)
    return <Navigate to="/login" state={{ from: location }} replace />;

  return <Outlet />;
}
