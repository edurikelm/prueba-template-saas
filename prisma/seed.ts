import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");
  const user = await prisma.userProfile.create({
    data: { email: "demo@example.com", name: "Demo User", role: "OWNER", plan: "FREE" },
  });
  console.log("Created user:", user.email);

  const properties = await Promise.all([
    prisma.property.create({ data: { name: "Departamento Centro", address: "Calle Principal 123", description: "Hermoso departamento en el centro", price: 50000, userId: user.id } }),
    prisma.property.create({ data: { name: "Casa Jardín", address: "Av. Las Flores 456", description: "Casa con jardín y piscina", price: 85000, userId: user.id } }),
  ]);
  console.log(`Created ${properties.length} properties`);

  const clients = await Promise.all([
    prisma.client.create({ data: { name: "Juan Pérez", email: "juan@example.com", phone: "+5491112345678", userId: user.id } }),
    prisma.client.create({ data: { name: "María García", email: "maria@example.com", phone: "+5491198765432", userId: user.id } }),
  ]);
  console.log(`Created ${clients.length} clients`);
  console.log("Seeding completed!");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });