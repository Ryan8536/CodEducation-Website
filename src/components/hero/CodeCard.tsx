export type Token = [text: string, tone?: "dim" | "accent"];
export type Line = Token[];

const TONE = { dim: "text-ink/60", accent: "text-accent" };

export default function CodeCard({ file, lines }: { file: string; lines: Line[] }) {
  return (
    <div className="border border-ink/20 bg-[#101e2e] font-mono text-[12.5px]">
      <p className="border-b border-ink/12 px-4 py-2.5 leading-none text-ink/70">{file}</p>
      <div className="px-4 py-3.5 leading-[22px] whitespace-pre">
        {lines.map((line, i) => (
          <div key={i}>
            {line.map(([text, tone], j) => (
              <span key={j} className={tone && TONE[tone]}>
                {text}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
