import { PrismaPg } from "@prisma/adapter-pg"
import { PrismaClient } from "./generated/prisma/client";

//informing to that the global variable is of type PrismaClientts 
const globalForPrisma = global as unknown as {
  prisma: PrismaClient | undefined;
}

//creatingprismaclient
function createPrismaClient() {
  const url = process.env.DATABASE_URL;
  //if no url then error
  if (!url) {
    throw new Error("Database_url is not defiend")
  }
  // prisma 7+ uses driver addapter insted of baking the connection into the client 
  const adapter = new PrismaPg({ connectionString: url });
  return new PrismaClient({ adapter })
}
//preventing creating multiple prisma clients
export const prisma = globalForPrisma.prisma ?? createPrismaClient()
//making prisma available accross projects

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
