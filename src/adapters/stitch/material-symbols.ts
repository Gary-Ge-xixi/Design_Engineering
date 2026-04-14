import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const iconOverrides: Record<string, string> = {
  delivery_dining: "delivery_truck_speed-fill.svg",
  local_offer: "sell-fill.svg"
};

function iconFilename(iconName: string, filled: boolean): string {
  if (iconOverrides[iconName]) {
    return iconOverrides[iconName]!;
  }

  return `${iconName}${filled ? "-fill" : ""}.svg`;
}

function svgPath(iconName: string, filled: boolean, style: "rounded" | "outlined" | "sharp" = "rounded"): string {
  return resolve(process.cwd(), "node_modules", "@material-symbols", "svg-400", style, iconFilename(iconName, filled));
}

export function createMaterialSymbolDataUri(
  iconName: string,
  color: string,
  options: { filled?: boolean; style?: "rounded" | "outlined" | "sharp" } = {}
): string {
  const filled = options.filled ?? true;
  const style = options.style ?? "rounded";
  const file = svgPath(iconName, filled, style);
  const raw = readFileSync(file, "utf8");
  const withFill = raw.replace("<svg ", `<svg fill="${color}" `);
  return `data:image/svg+xml;utf8,${encodeURIComponent(withFill)}`;
}
