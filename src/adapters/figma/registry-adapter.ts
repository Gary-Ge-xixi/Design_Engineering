import type { RegistrySnapshot } from "../../core/registry/types.js";
import { FigmaUseClient } from "./figma-use-client.js";

export interface RegistryAdapter {
  scan(fileKey: string): Promise<RegistrySnapshot>;
}

export class FigmaUseRegistryAdapter implements RegistryAdapter {
  constructor(private readonly client: FigmaUseClient = new FigmaUseClient()) {}

  async scan(fileKey: string): Promise<RegistrySnapshot> {
    const [components, variables, styles] = await Promise.all([
      this.client.getComponents(),
      this.client.listVariables(),
      this.client.getStyles()
    ]);

    return {
      fileKey,
      scannedAt: new Date().toISOString(),
      components: components.map((component) => ({
        key: component.key ?? component.id ?? component.name,
        name: component.name,
        type: component.type === "COMPONENT_SET" ? "component_set" : "component"
      })),
      variables: variables.map((variable) => ({
        key: variable.key ?? variable.id ?? variable.name,
        name: variable.name,
        resolvedType: variable.resolvedType ?? variable.type
      })),
      styles: styles.map((style) => ({
        key: style.key ?? style.id ?? style.name,
        name: style.name,
        styleType:
          style.type === "TEXT"
            ? "text"
            : style.type === "EFFECT"
              ? "effect"
              : style.type === "PAINT"
                ? "paint"
                : "unknown"
      }))
    };
  }
}
