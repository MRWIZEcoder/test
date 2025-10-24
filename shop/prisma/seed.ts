import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client";

const prisma = new PrismaClient();

async function main() {
  const count = await prisma.product.count();
  if (count > 0) return;

  await prisma.product.createMany({
    data: [
      {
        name: "Classic Tee",
        slug: "classic-tee",
        description: "Soft cotton tee for everyday wear.",
        imageUrl: "/vercel.svg",
        priceCents: 1999,
      },
      {
        name: "Hoodie",
        slug: "hoodie",
        description: "Cozy fleece hoodie with kangaroo pocket.",
        imageUrl: "/next.svg",
        priceCents: 4999,
      },
      {
        name: "Cap",
        slug: "cap",
        description: "Adjustable cap with embroidered logo.",
        imageUrl: "/file.svg",
        priceCents: 1499,
      },
    ],
  });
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
