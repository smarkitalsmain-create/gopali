import type { MDXComponents } from "mdx/types";

/** Global MDX component overrides for journal articles. */
const components: MDXComponents = {};

export function useMDXComponents(): MDXComponents {
  return components;
}
