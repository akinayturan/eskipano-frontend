import { Fragment, type ReactNode } from "react";

type ContentProps = {
  html: string;
  className?: string;
  shortcodes?: Record<string, ReactNode | ShortcodeRenderer>;
};

export type ShortcodeAttributes = Record<string, string>;
export type ShortcodeRenderer = (attributes: ShortcodeAttributes) => ReactNode;

export function hasShortcode(html: string, name: string) {
  return new RegExp(`\\{\\{\\s*${escapeRegExp(name)}(?:\\s+[^}]*)?\\s*\\}\\}`, "i").test(html);
}

export function Content({ html, className, shortcodes = {} }: ContentProps) {
  const normalizedShortcodes = Object.fromEntries(
    Object.entries(shortcodes).map(([name, component]) => [name.toLowerCase(), component])
  );
  const pattern = /(?:<p>\s*)?\{\{\s*([a-z][\w-]*)([^}]*)\}\}(?:\s*<\/p>)?/gi;
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(html)) !== null) {
    const component = normalizedShortcodes[match[1].toLowerCase()];
    if (component === undefined) {
      continue;
    }

    const before = html.slice(lastIndex, match.index);
    if (before.trim()) {
      nodes.push(<div className={className} dangerouslySetInnerHTML={{ __html: before }} key={`html-${lastIndex}`} />);
    }

    const rendered = typeof component === "function" ? component(parseAttributes(match[2])) : component;
    nodes.push(<Fragment key={`shortcode-${match.index}`}>{rendered}</Fragment>);
    lastIndex = pattern.lastIndex;
  }

  const after = html.slice(lastIndex);
  if (after.trim()) {
    nodes.push(<div className={className} dangerouslySetInnerHTML={{ __html: after }} key={`html-${lastIndex}`} />);
  }

  return <>{nodes}</>;
}

function parseAttributes(source: string): ShortcodeAttributes {
  const attributes: ShortcodeAttributes = {};
  const pattern = /([a-z][\w-]*)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s]+))/gi;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(source)) !== null) {
    attributes[match[1].toLowerCase()] = match[2] ?? match[3] ?? match[4] ?? "";
  }

  return attributes;
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
