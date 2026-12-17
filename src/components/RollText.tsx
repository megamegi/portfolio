interface RollTextProps {
  text: string;
  className?: string;
}

/**
 * Exact eugenetkv.com rolling-character hover effect (.roll .ch)
 * Splits text into staggered vertical-rolling spans (14ms per character).
 */
export function RollText({ text, className = '' }: RollTextProps) {
  return (
    <span className={`roll-wrap inline-flex overflow-hidden ${className}`}>
      {Array.from(text).map((ch, i) => (
        <span
          key={`${ch}-${i}`}
          className="roll-ch relative inline-block whitespace-pre"
          style={{ transitionDelay: `${i * 14}ms` }}
        >
          <span className="roll-top block">{ch === ' ' ? '\u00A0' : ch}</span>
          <span aria-hidden="true" className="roll-bot absolute left-0 top-full block">
            {ch === ' ' ? '\u00A0' : ch}
          </span>
        </span>
      ))}
    </span>
  );
}
