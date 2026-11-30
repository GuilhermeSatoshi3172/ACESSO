import { Navigate } from "react-router";

export default function DemoRouteGuard({
  children,
  isAuthenticated,
  loginPath,
}) {
  if (!isAuthenticated()) {
    return <Navigate to={loginPath} replace />;
  }

  return children;
}
