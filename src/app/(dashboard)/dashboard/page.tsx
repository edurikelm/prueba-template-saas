import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Bienvenido a tu SaaS</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm font-medium">Propiedades</CardTitle></CardHeader>
          <CardContent><div className="text-2xl font-bold">0</div><p className="text-xs text-muted-foreground">Total de propiedades</p></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm font-medium">Reservas</CardTitle></CardHeader>
          <CardContent><div className="text-2xl font-bold">0</div><p className="text-xs text-muted-foreground">Reservas activas</p></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm font-medium">Clientes</CardTitle></CardHeader>
          <CardContent><div className="text-2xl font-bold">0</div><p className="text-xs text-muted-foreground">Clientes registrados</p></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm font-medium">Ingresos</CardTitle></CardHeader>
          <CardContent><div className="text-2xl font-bold">$0</div><p className="text-xs text-muted-foreground">Este mes</p></CardContent>
        </Card>
      </div>
    </div>
  );
}