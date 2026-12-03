/**
 * The CMS (.pages.yml) edits the lists in src/content/data/*.json. Each data file is checked here
 * at build time, so a missing or wrong field stops the build with the file and the field named,
 * before anything goes live. An emptied optional field ('' or null) counts as "not set".
 */
import {z} from 'astro/zod';

export {z};

export const text = z.string().min(1);
export const optionalText = z.preprocess(v => (v === null || v === undefined ? '' : v), z.string());
export const tone = z.preprocess(v => (v === '' || v === null ? undefined : v), z.enum(['lilac', 'mint', 'sand', 'ice']).optional());
export const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'lowercase letters, digits and dashes only');
export const textList = z.preprocess(v => v ?? [], z.array(text));
export const pairList = <K extends string, V extends string>(k: K, v: V) =>
  z.preprocess(x => x ?? [], z.array(z.object({[k]: text, [v]: text} as Record<K | V, typeof text>)));

export function validate<T extends z.ZodTypeAny>(file: string, schema: T, data: unknown): z.output<T> {
  const result = schema.safeParse(data);
  if (result.success) return result.data;
  const problems = result.error.issues.map(i => `  - ${i.path.join('.') || '(file)'}: ${i.message}`).join('\n');
  throw new Error(`src/content/data/${file} has a mistake:\n${problems}`);
}
