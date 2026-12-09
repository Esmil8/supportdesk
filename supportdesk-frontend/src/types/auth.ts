export type Role = "ADMIN" | "AGENTE" | "SOLICITANTE";

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: Role;
};

export type LoginResponse = {
  token: string;
  user: AuthUser;
};
