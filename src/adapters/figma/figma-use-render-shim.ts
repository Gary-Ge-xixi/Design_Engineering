type ReactNode = ReactElement | string | number | null | undefined | ReactNode[];

type ReactElement = {
  type: string | ((props: Record<string, unknown>) => unknown);
  props: Record<string, unknown> & { children?: ReactNode };
};

type TreeNode = {
  type: string;
  props: Record<string, unknown>;
  children: Array<TreeNode | string>;
};

type IconNode = {
  __icon: true;
  name?: string;
  size?: number;
  color?: string;
};

export function createElement(
  type: string | ((props: Record<string, unknown>) => unknown),
  props: Record<string, unknown> | null,
  ...children: ReactNode[]
): ReactElement {
  const flatChildren = children.flat();

  return {
    type,
    props: {
      ...(props ?? {}),
      children:
        flatChildren.length === 0 ? undefined : flatChildren.length === 1 ? flatChildren[0] : flatChildren
    }
  };
}

function node(type: string, props: Record<string, unknown>) {
  const { children, style, ...rest } = props;
  const styleProps = style && typeof style === "object" && !Array.isArray(style) ? (style as Record<string, unknown>) : {};
  const childList = [children]
    .flat(Infinity)
    .map(processChild)
    .filter((child): child is TreeNode | string => child !== null);

  return {
    type,
    props: {
      ...styleProps,
      ...rest
    },
    children: childList
  };
}

function isTreeNode(value: unknown): value is TreeNode {
  return value !== null && typeof value === "object" && "type" in (value as Record<string, unknown>) && Array.isArray((value as TreeNode).children);
}

function isReactElement(value: unknown): value is ReactElement {
  return value !== null && typeof value === "object" && "type" in (value as Record<string, unknown>) && "props" in (value as Record<string, unknown>);
}

function isIconNode(value: unknown): value is IconNode {
  return value !== null && typeof value === "object" && "__icon" in (value as Record<string, unknown>) && (value as IconNode).__icon === true;
}

function toIconTreeNode(icon: IconNode): TreeNode {
  return {
    type: "__icon__",
    props: {
      name: icon.name,
      size: icon.size,
      color: icon.color
    },
    children: []
  };
}

function resolveReactElement(element: ReactElement): TreeNode | null {
  if (typeof element.type === "function") {
    const result = element.type(element.props);
    if (isTreeNode(result)) {
      return result;
    }
    if (isIconNode(result)) {
      return toIconTreeNode(result);
    }
    if (isReactElement(result)) {
      return resolveReactElement(result);
    }
  }
  return null;
}

function processChild(child: unknown): TreeNode | string | null {
  if (child === undefined || child === null || child === false) {
    return null;
  }
  if (typeof child === "string" || typeof child === "number") {
    return String(child);
  }
  if (isTreeNode(child)) {
    return child;
  }
  if (isIconNode(child)) {
    return toIconTreeNode(child);
  }
  if (isReactElement(child)) {
    return resolveReactElement(child);
  }

  return null;
}

export function Frame(props: Record<string, unknown>) {
  return node("frame", props);
}

export function Text(props: Record<string, unknown>) {
  return node("text", props);
}

export function Image(props: Record<string, unknown>) {
  return node("image", props);
}

export function Icon(props: Record<string, unknown>) {
  return {
    __icon: true,
    name: props.icon ?? props.name,
    size: props.size,
    color: props.color
  };
}

export function defineVars<T extends Record<string, { name: string; value: string }>>(vars: T): Record<keyof T, string> {
  return Object.fromEntries(Object.entries(vars).map(([key, value]) => [key, value.value])) as Record<keyof T, string>;
}

const COMPONENT_SET_REGISTRY_KEY = "__figma_use_component_set_registry__";

type ComponentSetDef = {
  name: string;
  variants: Record<string, readonly string[]>;
  render: (props: Record<string, string>) => ReactElement;
  symbol: symbol;
};

const registry =
  ((globalThis as Record<string, unknown>)[COMPONENT_SET_REGISTRY_KEY] as Map<symbol, ComponentSetDef> | undefined) ??
  (((globalThis as Record<string, unknown>)[COMPONENT_SET_REGISTRY_KEY] = new Map()) as Map<symbol, ComponentSetDef>);

export function defineComponentSet(
  name: string,
  variants: Record<string, readonly string[]>,
  render: (props: Record<string, string>) => ReactElement
) {
  const symbol = Symbol(name);
  registry.set(symbol, { name, variants, render, symbol });

  return (props: Record<string, unknown>) => {
    const { style, ...variantProps } = props;
    return createElement("__component_set_instance__", {
      __componentSetSymbol: symbol,
      __componentSetName: name,
      __variantProps: variantProps,
      style
    });
  };
}
