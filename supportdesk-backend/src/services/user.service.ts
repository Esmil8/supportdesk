import bcrypt from "bcryptjs";
import { Role } from "@prisma/client";
import { prisma } from "../prisma/client";
import { AppError } from "../utils/app-error";

export async function createAgent(name: string, email: string, password: string) {
  const existingUser = await prisma.user.findUnique({ where: { email } });

  if (existingUser) {
    throw new AppError(409, "El correo ya está registrado");
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: {
      name,
      email,
      passwordHash,
      role: Role.AGENTE,
    },
  });

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  };
}
