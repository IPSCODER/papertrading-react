export const ROLES = {
  ADMIN: "admin",
  USER: "user",
  TRADER: "trader",
};

export type Role = (typeof ROLES)[keyof typeof ROLES];
