import { prisma } from "./config/prisma.js"
import bcrypt from "bcrypt";
import { env } from "./config/env.js";

async function main() {
  const passwordHash = await bcrypt.hash(
    env.SUPER_ADMIN_PASSWORD,
    12
  );

  await prisma.user.upsert({
    where: {
      email: env.SUPER_ADMIN_EMAIL
    },
    update: {},
    create: {
      email: env.SUPER_ADMIN_EMAIL,
      passwordHash,
      name: "Ayush Kumar",
      platformRole: "SuperAdmin"
    }
  });
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());