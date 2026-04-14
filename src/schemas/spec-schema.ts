import { z } from "zod";

const platformSchema = z.enum(["mobile", "web"]);

const themeSchema = z.object({
  colorScheme: z.string(),
  density: z.string(),
  shapeScale: z.string()
});

const frameSchema = z.object({
  width: z.number().int().positive(),
  height: z.number().int().positive()
});

const viewportSchema = z.object({
  width: z.number().int().positive(),
  minHeight: z.number().int().positive(),
  paddingX: z.number().int().min(0),
  flow: z.enum(["vertical"]),
  safeTop: z.number().int().min(0),
  safeBottom: z.number().int().min(0)
});

const sectionSchema = z
  .object({
    id: z.string().min(1),
    component: z.string().min(1),
    variant: z.string().min(1).optional(),
    title: z.string().min(1).optional(),
    label: z.string().min(1).optional(),
    instances: z.array(z.record(z.string(), z.unknown())).optional()
  })
  .passthrough();

export const specDocumentSchema = z.object({
  specVersion: z.union([z.string(), z.number()]).transform(String),
  designSystem: z.string().min(1),
  platform: platformSchema,
  screenType: z.string().min(1),
  theme: themeSchema,
  frame: frameSchema,
  viewport: viewportSchema,
  name: z.string().min(1),
  purpose: z.string().min(1),
  sections: z.array(sectionSchema).min(1),
  tokens: z.record(z.string(), z.unknown()).default({})
});

export type SpecDocumentInput = z.input<typeof specDocumentSchema>;
export type SpecDocumentOutput = z.output<typeof specDocumentSchema>;
