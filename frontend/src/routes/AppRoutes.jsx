import { Navigate, Route, Routes } from "react-router";
import LoginPage from "../pages/LoginPage.jsx";
import RegisterPage from "../pages/RegisterPage.jsx";
import ShopLoginPage from "../pages/ShopLoginPage.jsx";
import ShopRegisterPage from "../pages/ShopRegisterPage.jsx";
import StorePage from "../pages/cliente/StorePage.jsx";
import StoresPage from "../pages/cliente/StoresPage.jsx";
import CartPage from "../pages/cliente/CartPage.jsx";
import CheckoutPage from "../pages/cliente/CheckoutPage.jsx";
import AdminLoginPage from "../pages/administrador/AdminLoginPage.jsx";
import AdminPanelPage from "../pages/administrador/AdminPanelPage.jsx";
import AdminRouteGuard from "../components/admin/AdminRouteGuard.jsx";
import DemoRouteGuard from "../components/auth/DemoRouteGuard.jsx";
import ShopPanelPage from "../pages/lojista/ShopPanelPage.jsx";
import StorefrontPage from "../pages/StorefrontPage.jsx";
import { isDemoAccountAuthenticated } from "../services/demoAuth.js";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<StorefrontPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/cadastro" element={<RegisterPage />} />
      <Route path="/loja-login" element={<ShopLoginPage />} />
      <Route path="/loja-cadastro" element={<ShopRegisterPage />} />
      <Route path="/lojas" element={<StoresPage />} />
      <Route path="/lojas/:lojaId" element={<StorePage />} />
      <Route path="/carrinho" element={<CartPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
      <Route
        path="/lojista"
        element={
          <DemoRouteGuard
            isAuthenticated={() => isDemoAccountAuthenticated(true)}
            loginPath="/loja-login"
          >
            <ShopPanelPage />
          </DemoRouteGuard>
        }
      />
      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route
        path="/admin"
        element={
          <AdminRouteGuard>
            <AdminPanelPage />
          </AdminRouteGuard>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
