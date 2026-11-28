import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const prisma = globalForPrisma.prisma ?? new PrismaClient()

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma

// Заглушка, чтобы остальной код не ругался на docClient
export const docClient = {
  send: async (command: any) => {
    console.log("Имитация DynamoDB команды:", command.constructor.name);
    return { Items: [] }; 
  }
} as any;

export async function isDatabaseAvailable(): Promise<boolean> {
  try {
    // Проверяем, жива ли база
    await prisma.$queryRaw`SELECT 1`;
    return true;
  } catch (e) {
    console.warn("База данных недоступна:", e);
    return false;
  }
}