import { ReactNode } from "react";
import { Role } from "@/constants/roles";

export type RouteType = {
  path: string;
  element: ReactNode;
  isProtected?: boolean;
  allowedRoles?: Role[];
};
