import { Frame, Text } from "figma-use/render";
import type { ElemeFoundationsPayload } from "../../src/adapters/stitch/parse-eleme-foundations-html.js";
import { color } from "./eleme-shared.js";

export default function ElemeFoundationsPage(payload: ElemeFoundationsPayload) {
  const colors = payload.theme.colors;
  const surface = color(colors, "surface", "#F8F9FF");
  const surfaceCard = color(colors, "surface-container-lowest", "#FFFFFF");
  const primary = color(colors, "primary", "#005BB2");
  const onSurface = color(colors, "on-surface", "#121C2A");
  const onSurfaceVariant = color(colors, "on-surface-variant", "#414754");

  return (
    <Frame name="Eleme Delivery / Foundations" style={{ w: 1280, minH: 1600, bg: surface, flex: "col", gap: 24, p: 32 }}>
      <Frame style={{ flex: "col", gap: 8 }}>
        <Text style={{ size: 42, weight: "bold", color: onSurface }}>{payload.title}</Text>
        <Frame style={{ flex: "row", gap: 8 }}>
          {payload.versionLabels.map((label) => (
            <Frame key={label} style={{ px: 12, py: 6, rounded: 999, bg: primary }}>
              <Text style={{ size: 11, weight: "bold", color: "#FFFFFF" }}>{label}</Text>
            </Frame>
          ))}
        </Frame>
      </Frame>

      <Frame style={{ w: 1216, rounded: 24, bg: surfaceCard, flex: "col", gap: 12, p: 24 }}>
        <Text style={{ size: 24, weight: "bold", color: onSurface }}>{payload.visionTitle}</Text>
        <Text style={{ size: 14, color: onSurfaceVariant }}>{payload.visionText}</Text>
      </Frame>

      <Frame style={{ flex: "col", gap: 12 }}>
        <Text style={{ size: 24, weight: "bold", color: onSurface }}>色彩系统</Text>
        <Frame style={{ w: 1216, flex: "row", gap: 16, wrap: true }}>
          {payload.palette.map((item) => (
            <Frame key={item.name} style={{ w: 220, rounded: 20, bg: surfaceCard, flex: "col", gap: 12, p: 16 }}>
              <Frame style={{ w: 188, h: 92, rounded: 18, bg: item.color }} />
              <Text style={{ size: 14, weight: "bold", color: onSurface }}>{item.name}</Text>
              <Text style={{ size: 12, color: onSurfaceVariant }}>{item.description}</Text>
            </Frame>
          ))}
        </Frame>
      </Frame>

      <Frame style={{ w: 1216, flex: "row", gap: 20 }}>
        <Frame style={{ w: 598, rounded: 24, bg: surfaceCard, flex: "col", gap: 12, p: 24 }}>
          <Text style={{ size: 22, weight: "bold", color: onSurface }}>排版原则</Text>
          {payload.typographyRules.map((rule) => (
            <Text key={rule} style={{ size: 13, color: onSurfaceVariant }}>{rule}</Text>
          ))}
        </Frame>
        <Frame style={{ w: 598, rounded: 24, bg: surfaceCard, flex: "col", gap: 12, p: 24 }}>
          <Text style={{ size: 22, weight: "bold", color: onSurface }}>布局逻辑</Text>
          {payload.layoutRules.map((rule) => (
            <Text key={rule} style={{ size: 13, color: onSurfaceVariant }}>{rule}</Text>
          ))}
        </Frame>
      </Frame>

      <Frame style={{ w: 1216, rounded: 24, bg: surfaceCard, flex: "col", gap: 12, p: 24 }}>
        <Text style={{ size: 22, weight: "bold", color: onSurface }}>规范强调</Text>
        <Frame style={{ flex: "row", gap: 16 }}>
          {payload.capabilityCards.map((card) => (
            <Frame key={card} style={{ px: 16, py: 12, rounded: 18, bg: "#E9F3FF" }}>
              <Text style={{ size: 14, weight: "bold", color: primary }}>{card}</Text>
            </Frame>
          ))}
        </Frame>
      </Frame>
    </Frame>
  );
}
