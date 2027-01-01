import type { ReactNode } from "react";

export type InlineLink = {
  text: string;
  href: string;
};

export function InlineLinks({
  text,
  links,
}: {
  text: string;
  links?: readonly InlineLink[];
}) {
  if (!links?.length) return <>{text}</>;

  const parts: ReactNode[] = [];
  let remaining = text;
  while (remaining.length > 0) {
    let nextIndex = -1;
    let nextLink: InlineLink | undefined;
    for (const link of links) {
      const index = remaining.indexOf(link.text);
      if (index !== -1 && (nextIndex === -1 || index < nextIndex)) {
        nextIndex = index;
        nextLink = link;
      }
    }
    if (!nextLink) {
      parts.push(remaining);
      break;
    }
    if (nextIndex > 0) {
      parts.push(remaining.slice(0, nextIndex));
    }
    parts.push(
      <a
        key={parts.length}
        href={nextLink.href}
        className="font-medium text-sky underline decoration-sky-soft underline-offset-4 hover:text-navy"
      >
        {nextLink.text}
      </a>,
    );
    remaining = remaining.slice(nextIndex + nextLink.text.length);
  }
  return <>{parts}</>;
}
