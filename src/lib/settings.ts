import { prisma } from "@/lib/db";

export async function getSetting(key: string, fallback = "") {
  const row = await prisma.setting.findUnique({ where: { key } });
  return row?.value ?? fallback;
}

export async function insightEnabled() {
  return (await getSetting("insightEnabled", "true")) === "true";
}

export async function publicBrand() {
  const [companyName, supportEmail, journalName] = await Promise.all([
    getSetting("companyName", "Pain Margin"),
    getSetting("supportEmail", "hello@painmargin.test"),
    getSetting("journalName", "Personal margin"),
  ]);
  return { companyName, supportEmail, journalName };
}
