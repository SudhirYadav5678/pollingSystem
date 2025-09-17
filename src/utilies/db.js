

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Connect
export const connectDB = async () => {
  try {
    await prisma.$connect();
    console.log("✅ Connected to PostgreSQL with Prisma");
  } catch (error) {
    console.error("❌ Failed to connect to PostgreSQL", error);
    process.exit(1);
  }
};

// Disconnect
export const disconnectDB = async () => {
  try {
    await prisma.$disconnect();
    console.log("🔌 Disconnected from PostgreSQL");
  } catch (error) {
    console.error("❌ Failed to disconnect", error);
  }
};

export default prisma;
