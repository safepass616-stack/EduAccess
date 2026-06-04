// Prisma client singleton
// Run `npx prisma generate` after first clone to activate this module

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PrismaClientType = any

declare global {
  // eslint-disable-next-line no-var
  var __prisma: PrismaClientType | undefined
}

export async function getPrisma(): Promise<PrismaClientType> {
  if (global.__prisma) return global.__prisma
  // Dynamic import so build succeeds before `prisma generate` is run
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { PrismaClient } = require('@prisma/client')
  global.__prisma = new PrismaClient()
  return global.__prisma
}
