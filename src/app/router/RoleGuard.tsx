import { Navigate } from "react-router-dom";
import { Role } from "@/constants/roles";

type props = {
  userRole: Role;
  allowedRoles: Role[];
  children: React.ReactNode;
};

const RoleGuard = ({ userRole, allowedRoles, children }: props) => {
  const hasAccess = allowedRoles.includes(userRole);

  if (!hasAccess) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <>{children}</>;
};

export default RoleGuard;
