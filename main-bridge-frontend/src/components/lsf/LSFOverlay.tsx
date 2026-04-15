import { useRef, useState } from 'react'
import { LSFMissingAlert } from './LSFMissingAlert'

type LSFOverlayProps = {
  videoUrl?: string
  title: string
}

export function LSFOverlay({ videoUrl, title }: LSFOverlayProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [position, setPosition] = useState({ x: 12, y: 12 })

  const move = (deltaX: number, deltaY: number): void => {
    setPosition((current) => ({
      x: Math.max(0, current.x + deltaX),
      y: Math.max(0, current.y + deltaY)
    }))
  }

  if (!videoUrl) {
    return <LSFMissingAlert />
  }

  return (
    <aside
      ref={ref}
      className="lsf-overlay"
      aria-label={`Fenêtre LSF pour ${title}`}
      style={{ insetInlineStart: position.x, insetBlockStart: position.y }}
    >
      <header className="lsf-overlay__header">
        <strong>LSF</strong>
        <div className="button-row">
          <button type="button" className="mini-button" onClick={() => move(-24, 0)}>
            ←
          </button>
          <button type="button" className="mini-button" onClick={() => move(24, 0)}>
            →
          </button>
          <button type="button" className="mini-button" onClick={() => move(0, -24)}>
            ↑
          </button>
          <button type="button" className="mini-button" onClick={() => move(0, 24)}>
            ↓
          </button>
        </div>
      </header>
      <video controls preload="metadata" className="lsf-overlay__video">
        <source src={videoUrl} />
        <track kind="captions" srcLang="fr" label="Français" default />
      </video>
    </aside>
  )
}
