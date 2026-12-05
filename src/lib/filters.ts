import { isSiteKey } from "@/lib/pain";
import type { Prisma } from "@prisma/client";

export function withEntryFilters(base: Prisma.PainEntryWhereInput, site: string, min: string): Prisma.PainEntryWhereInput {
  const where: Prisma.PainEntryWhereInput = { ...base };
  if (site && isSiteKey(site)) where.site = site;
  if (min !== "") {
    const value = Number(min);
    if (Number.isInteger(value) && value >= 0 && value <= 10) where.score = { gte: value };
  }
  return where;
}
