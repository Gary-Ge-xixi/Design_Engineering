import { describe, expect, it } from "vitest";
import { buildPlan } from "../../src/core/planner/build-plan.js";

describe("buildPlan", () => {
  it("creates section-based execution steps", async () => {
    const plan = await buildPlan({
      viewport: {
        width: 393,
        minHeight: 852,
        paddingX: 24,
        flow: "vertical",
        safeTop: 16,
        safeBottom: 16
      },
      pageContract: {
        contentWidth: 345,
        sectionGap: 22,
        sectionStack: "single_column",
        disallowHorizontalOverflow: true,
        bottomNavigation: "pinned"
      },
      sections: [{ id: "primary-action", component: "button" }]
    });

    expect(plan.steps.length).toBeGreaterThan(0);
    expect(plan.checkpoints.length).toBeGreaterThan(0);
    expect(plan.steps[0]?.type).toBe("create_wrapper");
    expect(plan.steps[0]?.viewport?.width).toBe(393);
    expect(plan.steps[0]?.pageContract?.contentWidth).toBe(345);
  });
});
