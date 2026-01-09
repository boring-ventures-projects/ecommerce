import "dotenv/config";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient({
  datasources: {
    db: {
      url: process.env.DATABASE_URL || "file:./dev.db",
    },
  },
});

async function main() {
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.user.deleteMany();

  const electronics = await prisma.category.create({
    data: {
      name: "Electrónica",
    },
  });

  const clothing = await prisma.category.create({
    data: {
      name: "Ropa",
    },
  });

  await prisma.product.createMany({
    data: [
      {
        name: "Smartphone X",
        description: "El último smartphone con cámara de alta resolución.",
        price: 999.99,
        stock: 50,
        categoryId: electronics.id,
        imageUrl:
          "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80",
      },
      {
        name: "Laptop Pro",
        description: "Potencia pura para profesionales.",
        price: 1999.99,
        stock: 20,
        categoryId: electronics.id,
        imageUrl:
          "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=80",
      },
      {
        name: "Camiseta Básica",
        description: "Algodón 100% orgánico.",
        price: 29.99,
        stock: 100,
        categoryId: clothing.id,
        imageUrl:
          "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
      },
      {
        name: "Auriculares Noise Cancelling",
        description: "Sumérgete en la música.",
        price: 299.99,
        stock: 30,
        categoryId: electronics.id,
        imageUrl:
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
      },
    ],
  });

  console.log("Seed completed");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
