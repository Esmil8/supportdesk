import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaClient, Role } from "@prisma/client";

const prisma = new PrismaClient();

const demoUsers = [
  { name: "Administrador Demo", email: "admin@test.com", role: Role.ADMIN },
  { name: "Agente Demo", email: "agent@test.com", role: Role.AGENTE },
  { name: "Solicitante Demo", email: "req@test.com", role: Role.SOLICITANTE },
];

async function main() {
  const passwordHash = await bcrypt.hash("123456", 10);

  for (const user of demoUsers) {
    await prisma.user.upsert({
      where: { email: user.email },
      update: {
        name: user.name,
        role: user.role,
      },
      create: {
        name: user.name,
        email: user.email,
        passwordHash,
        role: user.role,
      },
    });
  }

  console.log("Seed completado: admin@test.com, agent@test.com, req@test.com");
}

main()
  .catch((error) => {
    console.error("Error en el seed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
