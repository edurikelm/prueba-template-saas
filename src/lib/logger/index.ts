type LogLevel = "debug" | "info" | "warn" | "error";

function formatLog(level: LogLevel, message: string, data?: unknown) {
  return { level, message, timestamp: new Date().toISOString(), ...(data && { data }) };
}

function sendToSentry(entry: ReturnType<typeof formatLog>): void {
  if (typeof window === "undefined" && process.env.NEXT_PUBLIC_SENTRY_DSN) {
    import("@sentry/nextjs").then((Sentry) => {
      Sentry.captureMessage(entry.message, { level: entry.level === "error" ? "error" : "info", extra: entry.data });
    }).catch(() => {});
  }
}

export const logger = {
  debug(message: string, data?: unknown): void {
    if (process.env.NODE_ENV === "development") console.debug(JSON.stringify(formatLog("debug", message, data)));
  },
  info(message: string, data?: unknown): void {
    console.info(JSON.stringify(formatLog("info", message, data)));
  },
  warn(message: string, data?: unknown): void {
    console.warn(JSON.stringify(formatLog("warn", message, data)));
    sendToSentry(formatLog("warn", message, data));
  },
  error(message: string, data?: unknown): void {
    console.error(JSON.stringify(formatLog("error", message, data)));
    sendToSentry(formatLog("error", message, data));
  },
};