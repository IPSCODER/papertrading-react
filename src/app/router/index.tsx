import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { routes } from "./routes";
import RoleGuard from "./RoleGuard";

const user = {
  role: "ADMIN",
};

const router = createBrowserRouter(
  routes.map((route) => ({
    path: route.path,
    element: route.allowedRoles ? (
      <RoleGuard allowedRoles={route.allowedRoles} userRole={user.role}>
        {route.element}
      </RoleGuard>
    ) : (
      route.element
    ),
  })),
);

const AppRouter = () => {
  return <RouterProvider router={router} />;
};

export default AppRouter;
