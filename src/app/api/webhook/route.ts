import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/db";
import { logger } from "@/lib/logger";
import { checkRateLimit, getRateLimitHeaders, RATE_LIMITS } from "@/lib/rate-limit";
import { headers } from "next/headers";

export async function POST(request: Request) {
  try {
    const headersList = await headers();
    const ip = headersList.get("x-forwarded-for") || "unknown";
    const rateLimitKey = `webhook-${ip}`;
    const rateLimitResult = checkRateLimit(rateLimitKey, "webhook");

    if (!rateLimitResult.allowed) {
      return new Response("Rate limit exceeded", { status: 429, headers: getRateLimitHeaders(rateLimitResult) });
    }

    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return new Response("Unauthorized", { status: 401 });
    }

    const userProfile = await prisma.userProfile.findUnique({
      where: { email: user.email! },
    });

    if (!userProfile) {
      return new Response("User not found", { status: 404 });
    }

    const body = await request.json();
    logger.info("Webhook received", { type: body.type, userId: userProfile.id });

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { ...getRateLimitHeaders(rateLimitResult), "Content-Type": "application/json" },
    });
  } catch (error) {
    logger.error("Webhook error", { error });
    return new Response("Internal server error", { status: 500 });
  }
}