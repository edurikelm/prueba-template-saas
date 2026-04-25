import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "403 - Acceso Denegado" };

export default function ForbiddenPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4">
      <h1 className="text-4xl font-bold mb-4">403</h1>
      <p className="text-xl mb-6">No tienes permiso para acceder a esta página</p>
      <Link href="/dashboard"><Button>Volver al Dashboard</Button></Link>
    </div>
  );
}