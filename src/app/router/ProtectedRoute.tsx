import { Navigate, Outlet } from "react-router-dom";

type props = {
  isAuthenticated: boolean;
};

const ProtectedRoute = ({ isAuthenticated }: props) => {
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
