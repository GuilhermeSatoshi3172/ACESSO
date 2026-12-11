import { Navigate, Route, Routes } from "react-router";
import LoginPage from "../pages/LoginPage.jsx";
import RegisterPage from "../pages/RegisterPage.jsx";
import ShopLoginPage from "../pages/ShopLoginPage.jsx";
import ShopRegisterPage from "../pages/ShopRegisterPage.jsx";
import StorePage from "../pages/cliente/StorePage.jsx";
import StoresPage from "../pages/cliente/StoresPage.jsx";
import CartPage from "../pages/cliente/CartPage.jsx";
import OrderCheckoutPage from "../pages/cliente/OrderCheckoutPage.jsx";
import AdminLoginPage from "../pages/administrador/AdminLoginPage.jsx";
import AdminDashboardPage from "../pages/administrador/AdminDashboardPage.jsx";
import ShopDashboardPage from "../pages/lojista/ShopDashboardPage.jsx";
import RequireAuth from "../components/auth/RequireAuth.jsx";
import StorefrontPage from "../pages/StorefrontPage.jsx";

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
      <Route path="/checkout" element={<OrderCheckoutPage />} />
      <Route
        path="/lojista"
        element={
          <RequireAuth allowedTypes={[2]} loginPath="/loja-login">
            <ShopDashboardPage />
          </RequireAuth>
        }
      />
      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route
        path="/admin"
        element={
          <RequireAuth allowedTypes={[3]} loginPath="/admin/login">
            <AdminDashboardPage />
          </RequireAuth>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
