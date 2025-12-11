// prisma/seed.ts
import {
  PrismaClient,
  Role,
  OrderStatus,
  PaymentMethod,
  PaymentStatus,
} from "../src/generated/prisma/index.js";
import * as bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting seeding...");

  // Clear existing data (optional - hati-hati di production!)
  await prisma.cartItem.deleteMany();
  await prisma.cart.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.order.deleteMany();
  await prisma.address.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.user.deleteMany();

  console.log("✅ Cleared existing data");

  // =====================
  // 1. SEED USERS
  // =====================
  const hashedPassword = await bcrypt.hash("password123", 10);

  const admin = await prisma.user.create({
    data: {
      name: "Admin User",
      email: "admin@example.com",
      password: hashedPassword,
      phone: "081234567890",
      role: Role.ADMIN,
    },
  });

  const customer1 = await prisma.user.create({
    data: {
      name: "John Doe",
      email: "john@example.com",
      password: hashedPassword,
      phone: "081234567891",
      role: Role.CUSTOMER,
    },
  });

  const customer2 = await prisma.user.create({
    data: {
      name: "Jane Smith",
      email: "jane@example.com",
      password: hashedPassword,
      phone: "081234567892",
      role: Role.CUSTOMER,
    },
  });

  console.log("✅ Created users");

  // =====================
  // 2. SEED ADDRESSES
  // =====================
  await prisma.address.createMany({
    data: [
      {
        userId: customer1.id,
        street: "Jl. Merdeka No. 123",
        city: "Jakarta",
        province: "DKI Jakarta",
        postalCode: "12345",
        isPrimary: true,
      },
      {
        userId: customer1.id,
        street: "Jl. Sudirman No. 456",
        city: "Jakarta",
        province: "DKI Jakarta",
        postalCode: "12346",
        isPrimary: false,
      },
      {
        userId: customer2.id,
        street: "Jl. Malioboro No. 789",
        city: "Yogyakarta",
        province: "DI Yogyakarta",
        postalCode: "55511",
        isPrimary: true,
      },
    ],
  });

  console.log("✅ Created addresses");

  // =====================
  // 3. SEED CATEGORIES
  // =====================
  const electronics = await prisma.category.create({
    data: { name: "Electronics" },
  });

  const fashion = await prisma.category.create({
    data: { name: "Fashion" },
  });

  const books = await prisma.category.create({
    data: { name: "Books" },
  });

  const sports = await prisma.category.create({
    data: { name: "Sports" },
  });

  console.log("✅ Created categories");

  // =====================
  // 4. SEED PRODUCTS
  // =====================
  const laptop = await prisma.product.create({
    data: {
      name: "Laptop Gaming ASUS ROG",
      description: "High-performance gaming laptop with RTX 4060",
      price: 15000000,
      stock: 10,
      imageUrl: "https://example.com/laptop.jpg",
      categoryId: electronics.id,
    },
  });

  const smartphone = await prisma.product.create({
    data: {
      name: "Samsung Galaxy S24",
      description: "Latest flagship smartphone",
      price: 12000000,
      stock: 25,
      imageUrl: "https://example.com/phone.jpg",
      categoryId: electronics.id,
    },
  });

  const tshirt = await prisma.product.create({
    data: {
      name: "Cotton T-Shirt",
      description: "Comfortable cotton t-shirt",
      price: 150000,
      stock: 100,
      imageUrl: "https://example.com/tshirt.jpg",
      categoryId: fashion.id,
    },
  });

  const jeans = await prisma.product.create({
    data: {
      name: "Denim Jeans",
      description: "Classic blue jeans",
      price: 350000,
      stock: 50,
      imageUrl: "https://example.com/jeans.jpg",
      categoryId: fashion.id,
    },
  });

  const book = await prisma.product.create({
    data: {
      name: "Clean Code by Robert Martin",
      description: "A handbook of agile software craftsmanship",
      price: 250000,
      stock: 30,
      imageUrl: "https://example.com/book.jpg",
      categoryId: books.id,
    },
  });

  const dumbbells = await prisma.product.create({
    data: {
      name: "Adjustable Dumbbells 20kg",
      description: "Space-saving adjustable dumbbells",
      price: 1500000,
      stock: 15,
      imageUrl: "https://example.com/dumbbells.jpg",
      categoryId: sports.id,
    },
  });

  console.log("✅ Created products");

  // =====================
  // 5. SEED CARTS
  // =====================
  const cart1 = await prisma.cart.create({
    data: {
      userId: customer1.id,
      items: {
        create: [
          {
            productId: laptop.id,
            quantity: 1,
          },
          {
            productId: tshirt.id,
            quantity: 3,
          },
        ],
      },
    },
  });

  const cart2 = await prisma.cart.create({
    data: {
      userId: customer2.id,
      items: {
        create: [
          {
            productId: smartphone.id,
            quantity: 1,
          },
          {
            productId: book.id,
            quantity: 2,
          },
        ],
      },
    },
  });

  console.log("✅ Created carts with items");

  // =====================
  // 6. SEED ORDERS
  // =====================
  const order1 = await prisma.order.create({
    data: {
      userId: customer1.id,
      status: OrderStatus.COMPLETED,
      totalAmount: 12500000,
      orderItems: {
        create: [
          {
            productId: smartphone.id,
            quantity: 1,
            price: 12000000,
          },
          {
            productId: jeans.id,
            quantity: 1,
            price: 350000,
          },
          {
            productId: tshirt.id,
            quantity: 1,
            price: 150000,
          },
        ],
      },
      payment: {
        create: {
          method: PaymentMethod.BANK_TRANSFER,
          status: PaymentStatus.SUCCESS,
          amount: 12500000,
          transactionId: "TRX-001-" + Date.now(),
          paidAt: new Date(),
        },
      },
    },
  });

  const order2 = await prisma.order.create({
    data: {
      userId: customer2.id,
      status: OrderStatus.PROCESSING,
      totalAmount: 15250000,
      orderItems: {
        create: [
          {
            productId: laptop.id,
            quantity: 1,
            price: 15000000,
          },
          {
            productId: book.id,
            quantity: 1,
            price: 250000,
          },
        ],
      },
      payment: {
        create: {
          method: PaymentMethod.E_WALLET,
          status: PaymentStatus.SUCCESS,
          amount: 15250000,
          transactionId: "TRX-002-" + Date.now(),
          paidAt: new Date(),
        },
      },
    },
  });

  const order3 = await prisma.order.create({
    data: {
      userId: customer1.id,
      status: OrderStatus.PENDING,
      totalAmount: 1500000,
      orderItems: {
        create: [
          {
            productId: dumbbells.id,
            quantity: 1,
            price: 1500000,
          },
        ],
      },
      payment: {
        create: {
          method: PaymentMethod.COD,
          status: PaymentStatus.PENDING,
          amount: 1500000,
        },
      },
    },
  });

  console.log("✅ Created orders with payments");

  // =====================
  // SUMMARY
  // =====================
  const counts = {
    users: await prisma.user.count(),
    addresses: await prisma.address.count(),
    categories: await prisma.category.count(),
    products: await prisma.product.count(),
    carts: await prisma.cart.count(),
    cartItems: await prisma.cartItem.count(),
    orders: await prisma.order.count(),
    orderItems: await prisma.orderItem.count(),
    payments: await prisma.payment.count(),
  };

  console.log("\n📊 Seeding Summary:");
  console.log("─────────────────────────────");
  Object.entries(counts).forEach(([key, value]) => {
    console.log(`${key.padEnd(15)}: ${value}`);
  });
  console.log("─────────────────────────────");
  console.log("✨ Seeding completed successfully!\n");
}

main()
  .catch((e) => {
    console.error("❌ Error during seeding:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
