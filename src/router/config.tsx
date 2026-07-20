import type { RouteObject } from "react-router-dom";
import NotFound from "@/pages/NotFound";
import Home from "@/pages/home/page";
import MenuPage from "@/pages/menu/page";
import CheckoutPage from "@/pages/checkout/page";
import AboutPage from "@/pages/about/page";
import EventsPage from "@/pages/events/page";
import OrderTrackPage from "@/pages/track/page";
import AccountPage from "@/pages/account/page";
import Login from "@/pages/auth/Login";
import Register from "@/pages/auth/Register";
import AdminLayout from "@/pages/admin/AdminLayout";
import AdminDashboard from "@/pages/admin/Dashboard";
import AdminOrders from "@/pages/admin/Orders";
import AdminProducts from "@/pages/admin/Products";
import AdminOffers from "@/pages/admin/Offers";
import AdminEvents from "@/pages/admin/Events";
import AdminMessages from "@/pages/admin/Messages";
import AdminContent from "@/pages/admin/Content";
import AdminUsers from "@/pages/admin/Users";
import AdminActivity from "@/pages/admin/Activity";
import AdminSettings from "@/pages/admin/Settings";
import { AuthGuard } from "@/components/feature/AuthProvider";
import PrivacyPage from "@/pages/privacy/page";
import TermsPage from "@/pages/terms/page";

const routes: RouteObject[] = [
  /* ── عام ── */
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/menu",
    element: <MenuPage />,
  },
  {
    path: "/about",
    element: <AboutPage />,
  },
  {
    path: "/events",
    element: <EventsPage />,
  },
  {
    path: "/checkout",
    element: <CheckoutPage />,
  },
  {
    path: "/track/:orderId?",
    element: <OrderTrackPage />,
  },
  {
    path: "/account",
    element: (
      <AuthGuard requireAuth>
        <AccountPage />
      </AuthGuard>
    ),
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/privacy",
    element: <PrivacyPage />,
  },
  {
    path: "/terms",
    element: <TermsPage />,
  },

  /* ── لوحة تحكم الأدمن ── */
  {
    path: "/admin",
    element: (
      <AuthGuard requireAuth requireAdmin>
        <AdminLayout />
      </AuthGuard>
    ),
    children: [
      { index: true, element: <AdminDashboard /> },
      { path: "orders", element: <AdminOrders /> },
      { path: "products", element: <AdminProducts /> },
      { path: "offers", element: <AdminOffers /> },
      { path: "events", element: <AdminEvents /> },
      { path: "messages", element: <AdminMessages /> },
      { path: "content", element: <AdminContent /> },
      { path: "users", element: <AdminUsers /> },
      { path: "activity", element: <AdminActivity /> },
      { path: "settings", element: <AdminSettings /> },
    ],
  },

  /* ── 404 ── */
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;