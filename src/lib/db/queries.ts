import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/db";

export const getDashboardStats = unstable_cache(
  async (userId: string) => {
    const [propertiesCount, clientsCount, reservationsCount, recentReservations] = await Promise.all([
      prisma.property.count({ where: { userId, deletedAt: null } }),
      prisma.client.count({ where: { userId, deletedAt: null } }),
      prisma.reservation.count({ where: { userId, deletedAt: null } }),
      prisma.reservation.findMany({
        where: { userId, deletedAt: null },
        orderBy: { createdAt: "desc" },
        take: 5,
        include: { property: true, client: true },
      }),
    ]);

    return { propertiesCount, clientsCount, reservationsCount, recentReservations };
  },
  ["dashboard-stats"],
  { revalidate: 60, tags: [`dashboard-stats-${userId}`] }
) as (userId: string) => Promise<{
  propertiesCount: number;
  clientsCount: number;
  reservationsCount: number;
  recentReservations: Awaited<ReturnType<typeof prisma.reservation.findMany>>;
}>;