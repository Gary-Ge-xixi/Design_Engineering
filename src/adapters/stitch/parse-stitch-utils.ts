export function normalizeText(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

export function parseThemeColors(html: string): Record<string, string> {
  const colors: Record<string, string> = {};
  const matches = html.matchAll(/"([^"]+)":\s*"(#[0-9a-fA-F]{6})"/g);
  for (const match of matches) {
    colors[match[1]!] = match[2]!;
  }
  return colors;
}

export function applyOpacity(hex: string, opacity: number): string {
  const alpha = Math.max(0, Math.min(255, Math.round(opacity * 255)));
  return `${hex}${alpha.toString(16).padStart(2, "0").toUpperCase()}`;
}

export function resolveThemeColor(className: string | undefined, prefix: string, colors: Record<string, string>, fallback: string): string {
  if (!className) {
    return fallback;
  }

  const regex = new RegExp(`${prefix}-([a-z0-9-\\[\\]#]+)(?:\\/(\\d+))?`, "i");
  const match = className.match(regex);
  if (!match) {
    return fallback;
  }

  const colorKey = match[1]!;
  if (colorKey.startsWith("[#")) {
    return colorKey.slice(1, -1);
  }

  const base = colors[colorKey];
  if (!base) {
    return fallback;
  }

  if (match[2]) {
    return applyOpacity(base, Number(match[2]) / 100);
  }

  return base;
}

export function extractInlineHex(className: string | undefined, fallback: string): string {
  const match = className?.match(/\[#([0-9a-fA-F]{6})\]/);
  return match ? `#${match[1]}` : fallback;
}
