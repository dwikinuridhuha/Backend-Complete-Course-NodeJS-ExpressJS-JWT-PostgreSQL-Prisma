// src/lib/prisma.js
import { neonConfig } from "@neondatabase/serverless";
import { PrismaNeon } from "@prisma/adapter-neon";
import { PrismaClient } from "../generated/prisma/client.ts"; // Path sesuai output generate kamu, tambah .ts
import ws from "ws";

// Setup WebSocket untuk Neon
neonConfig.webSocketConstructor = ws;

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL tidak ada di .env!");
}

const adapter = new PrismaNeon({ connectionString });

// Singleton pattern
let prisma;

if (process.env.NODE_ENV === "production") {
  prisma = new PrismaClient({ adapter });
} else {
  if (!global.prisma) {
    global.prisma = new PrismaClient({ adapter });
  }
  prisma = global.prisma;
}

// Optional logging
if (process.env.NODE_ENV === "development") {
  prisma.$on("query", (e) => {
    console.log("Query:", e.query);
    console.log("Duration:", e.duration + "ms");
  });
}

export default prisma;
