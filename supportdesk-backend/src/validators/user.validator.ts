import { AppError } from "../utils/app-error";

type AgentInput = {
  name: string;
  email: string;
  password: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateAgent(body: unknown): AgentInput {
  if (typeof body !== "object" || body === null) {
    throw new AppError(400, "Datos del agente inválidos");
  }

  const { name, email, password } = body as Record<string, unknown>;

  if (typeof name !== "string" || name.trim() === "") {
    throw new AppError(400, "El nombre es obligatorio");
  }

  if (typeof email !== "string" || !emailPattern.test(email.trim())) {
    throw new AppError(400, "El correo no es válido");
  }

  if (typeof password !== "string" || password.length < 6) {
    throw new AppError(400, "La contraseña debe tener al menos 6 caracteres");
  }

  return {
    name: name.trim(),
    email: email.trim().toLowerCase(),
    password,
  };
}
