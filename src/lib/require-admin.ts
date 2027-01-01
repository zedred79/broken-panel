import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export async function requireAdmin() {
  const session = await auth();
  if (!session?.user) {
    return null;
  }
  return session;
}

// Per le pagine admin: il controllo sta accanto alla lettura dei dati, senza
// dipendere solo da src/proxy.ts. Va chiamato in ogni page.tsx, non nel layout
// (che non viene rieseguito a ogni navigazione).
export async function requireAdminPage() {
  if (!(await requireAdmin())) redirect("/login");
}
