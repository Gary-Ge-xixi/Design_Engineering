export type LogLevel = "info" | "warn" | "error";

export function log(level: LogLevel, message: string): void {
  const prefix = `[figmause:${level}]`;
  if (level === "error") {
    console.error(prefix, message);
    return;
  }

  console.log(prefix, message);
}
