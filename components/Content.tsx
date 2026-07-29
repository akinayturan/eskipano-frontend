import { Fragment, type ReactNode } from "react";

type ContentProps = {
  html: string;
  className?: string;
  shortcodes?: Record<string, ReactNode>;
};

export function hasShortcode(html: string, name: string) {
  return new RegExp(`\\{\\{\\s*${escapeRegExp(name)}\\s*\\}\\}`, "i").test(html);
}

export function Content({ html, className, shortcodes = {} }: ContentProps) {
  const normalizedShortcodes = Object.fromEntries(
    Object.entries(shortcodes).map(([name, component]) => [name.toLowerCase(), component])
  );
  const pattern = /(?:<p>\s*)?\{\{\s*([a-z][\w-]*)\s*\}\}(?:\s*<\/p>)?/gi;
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(html)) !== null) {
    const component = normalizedShortcodes[match[1].toLowerCase()];
    if (component === undefined) {
      continue;
    }

    const before = html.slice(lastIndex, match.index);
    if (before) {
      nodes.push(<div className={className} dangerouslySetInnerHTML={{ __html: before }} key={`html-${lastIndex}`} />);
    }

    nodes.push(<Fragment key={`shortcode-${match.index}`}>{component}</Fragment>);
    lastIndex = pattern.lastIndex;
  }

  const after = html.slice(lastIndex);
  if (after) {
    nodes.push(<div className={className} dangerouslySetInnerHTML={{ __html: after }} key={`html-${lastIndex}`} />);
  }

  return <>{nodes}</>;
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
