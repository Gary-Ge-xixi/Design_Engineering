import { describe, expect, it } from "vitest";
import { Frame, Icon } from "../../src/adapters/figma/figma-use-render-shim.js";

describe("figma-use render shim", () => {
  it("flattens style props onto figma-use elements", () => {
    const node = Frame({
      style: {
        w: 393,
        flex: "col",
        bg: "#FFFFFF"
      },
      name: "Mobile Root"
    }) as {
      props: Record<string, unknown>;
    };

    expect(node.props.w).toBe(393);
    expect(node.props.flex).toBe("col");
    expect(node.props.bg).toBe("#FFFFFF");
    expect(node.props.name).toBe("Mobile Root");
    expect(node.props.style).toBeUndefined();
  });

  it("preserves icon nodes for figma-use native icon rendering", () => {
    const node = Frame({
      children: Icon({
        icon: "search",
        size: 20,
        color: "#AB2D00"
      })
    }) as {
      children: Array<{ type: string; props: Record<string, unknown> } | string>;
    };

    const icon = node.children[0] as { type: string; props: Record<string, unknown> };
    expect(icon.type).toBe("__icon__");
    expect(icon.props.name).toBe("search");
    expect(icon.props.size).toBe(20);
    expect(icon.props.color).toBe("#AB2D00");
  });
});
