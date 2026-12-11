import { Navigate } from "react-router";
import { useAuth } from "../../contexts/AuthContext.jsx";

export default function RequireAuth({ children, allowedTypes, loginPath }) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <p role="status">Validando sessão…</p>;
  }
  if (!user) {
    return <Navigate to={loginPath} replace />;
  }
  if (allowedTypes && !allowedTypes.includes(user.id_tipo)) {
    return <Navigate to="/" replace />;
  }
  return children;
}