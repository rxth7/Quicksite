import { cn } from "@/lib/utils";

export type Tone = "base" | "punct" | "fn" | "key" | "prop" | "str" | "num" | "tag" | "attr";
export type Token = [text: string, tone?: Tone];

const toneClass: Record<Tone, string | undefined> = {
  base: undefined,
  punct: "tok-punct",
  fn: "tok-fn",
  key: "tok-key",
  prop: "tok-prop",
  str: "tok-str",
  num: "tok-num",
  tag: "tok-tag",
  attr: "tok-attr",
};

export function CodeBlock({ lines, className }: { lines: Token[][]; className?: string }) {
  return (
    <pre className={cn("code-card", className)}>
      <code>
        {lines.map((tokens, lineIndex) => (
          <span key={lineIndex} className="block">
            {tokens.map(([text, tone], i) => (
              <span key={i} className={tone ? toneClass[tone] : undefined}>
                {text}
              </span>
            ))}
            {tokens.length === 0 ? " " : null}
          </span>
        ))}
      </code>
    </pre>
  );
}
