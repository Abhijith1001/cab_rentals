import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/format";

/*
 * A deliberately small Markdown renderer for trusted sample content.
 * Supports: ## and ### headings, paragraphs, "- " and "1. " lists,
 * **bold** and [links](/path). Output is React elements only, so nothing is
 * injected as raw HTML. Links to anything other than a site path, an
 * in-page anchor, https:// or mailto: are rendered as plain text.
 */

export const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");

const INLINE = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let index = 0;
  for (const match of text.matchAll(INLINE)) {
    const start = match.index ?? 0;
    if (start > last) out.push(text.slice(last, start));
    const key = `${keyPrefix}-${index++}`;
    const [, bold, label, href] = match;
    if (bold !== undefined) {
      out.push(<strong key={key}>{bold}</strong>);
    } else if (href.startsWith("/") || href.startsWith("#")) {
      out.push(
        <Link key={key} href={href}>
          {label}
        </Link>,
      );
    } else if (href.startsWith("https://") || href.startsWith("mailto:")) {
      out.push(
        <a key={key} href={href} target="_blank" rel="noopener noreferrer">
          {label}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>,
      );
    } else {
      out.push(label);
    }
    last = start + match[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

type Block =
  | { kind: "h2" | "h3" | "p"; text: string }
  | { kind: "ul" | "ol"; items: string[] };

function parse(markdown: string): Block[] {
  const blocks: Block[] = [];
  let paragraph: string[] = [];
  const flush = () => {
    if (paragraph.length) blocks.push({ kind: "p", text: paragraph.join(" ") });
    paragraph = [];
  };

  for (const raw of markdown.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) {
      flush();
      continue;
    }
    const heading = /^(#{2,3})\s+(.*)$/.exec(line);
    const bullet = /^-\s+(.*)$/.exec(line);
    const numbered = /^\d+\.\s+(.*)$/.exec(line);
    if (heading) {
      flush();
      blocks.push({ kind: heading[1].length === 2 ? "h2" : "h3", text: heading[2] });
    } else if (bullet || numbered) {
      flush();
      const kind = bullet ? "ul" : "ol";
      const item = (bullet ?? numbered)![1];
      const prev = blocks.at(-1);
      if (prev && prev.kind === kind) prev.items.push(item);
      else blocks.push({ kind, items: [item] });
    } else {
      paragraph.push(line);
    }
  }
  flush();
  return blocks;
}

export function Markdown({ source, className }: { source: string; className?: string }) {
  const blocks = parse(source);
  return (
    <div className={cn("prose-copy", className)}>
      {blocks.map((block, i) => {
        const key = `b${i}`;
        switch (block.kind) {
          case "h2":
            return (
              <h2 key={key} id={slugify(block.text)}>
                {renderInline(block.text, key)}
              </h2>
            );
          case "h3":
            return (
              <h3 key={key} id={slugify(block.text)}>
                {renderInline(block.text, key)}
              </h3>
            );
          case "p":
            return <p key={key}>{renderInline(block.text, key)}</p>;
          case "ul":
          case "ol": {
            const List = block.kind;
            return (
              <List key={key}>
                {block.items.map((item, j) => (
                  <li key={`${key}-${j}`}>{renderInline(item, `${key}-${j}`)}</li>
                ))}
              </List>
            );
          }
        }
      })}
    </div>
  );
}
