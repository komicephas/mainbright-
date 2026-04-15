type SubtitleDisplayProps = {
  lines: string[]
}

export function SubtitleDisplay({ lines }: SubtitleDisplayProps) {
  return (
    <div className="subtitle-display" aria-live="polite">
      {lines.map((line) => (
        <p key={line}>{line}</p>
      ))}
    </div>
  )
}
