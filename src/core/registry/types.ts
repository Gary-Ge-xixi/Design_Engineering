export interface RegistryComponent {
  key: string;
  name: string;
  type: "component" | "component_set";
}

export interface RegistryVariable {
  key: string;
  name: string;
  resolvedType?: string;
}

export interface RegistryStyle {
  key: string;
  name: string;
  styleType: "text" | "effect" | "paint" | "unknown";
}

export interface RegistrySnapshot {
  fileKey: string;
  scannedAt: string;
  components: RegistryComponent[];
  variables: RegistryVariable[];
  styles: RegistryStyle[];
}
