import { AppError } from "../utils/app-error";

export function validateLogin(body: unknown): { email: string; password: string } {
  if (typeof body !== "object" || body === null) {
    throw new AppError(400, "Datos de inicio de sesión inválidos");
  }

  const { email, password } = body as Record<string, unknown>;

  if (typeof email !== "string" || email.trim() === "") {
    throw new AppError(400, "El correo es obligatorio");
  }

  if (typeof password !== "string" || password === "") {
    throw new AppError(400, "La contraseña es obligatoria");
  }

  return { email: email.trim().toLowerCase(), password };
}
