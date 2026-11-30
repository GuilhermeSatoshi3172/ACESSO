import DemoRouteGuard from "../auth/DemoRouteGuard.jsx";
import { isDemoAdminAuthenticated } from "../../services/demoAuth.js";

export default function AdminRouteGuard({ children }) {
  return (
    <DemoRouteGuard
      isAuthenticated={isDemoAdminAuthenticated}
      loginPath="/admin/login"
    >
      {children}
    </DemoRouteGuard>
  );
}
