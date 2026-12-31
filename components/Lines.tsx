/** Renders "\n" as a line break from the given breakpoint up. */
export function Lines({ text, breakClass = "" }: { text: string; breakClass?: string }) {
  const lines = text.split("\n");
  return lines.map((line, i) => {
    const joiner = i < lines.length - 1 && !line.endsWith("-") ? " " : "";
    return (
      <span key={line}>
        {line}
        {joiner}
        {i < lines.length - 1 && <br className={breakClass} />}
      </span>
    );
  });
}
