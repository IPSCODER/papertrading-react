import DashboardPage from "@/features/dashboard/pages/DashboardPage";
import AdminPage from "@/features/admin/pages/AdminPage";
import { ROLES } from "@/constants/roles";

export const routes = [
  {
    path: "/dashboard",
    element: <DashboardPage />,
    isProtected: true,
    allowedRoles: [ROLES.USER, ROLES.ADMIN],
  },
  {
    path: "/admin",
    element: <AdminPage />,
    isProtected: true,
    allowedRoles: [ROLES.ADMIN],
  },
];
