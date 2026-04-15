import { useRef } from 'react'
import type { ModuleContent } from '../../types'
import { useLSFSync } from '../../hooks/useLSFSync'
import { LSFOverlay } from '../lsf/LSFOverlay'
import { SubtitleDisplay } from './SubtitleDisplay'

type ModulePlayerProps = {
  module: ModuleContent
}

export function ModulePlayer({ module }: ModulePlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const sync = useLSFSync(audioRef, videoRef)

  return (
    <section className="module-player" aria-labelledby="module-player-title">
      <div className="module-player__content">
        <h2 id="module-player-title">{module.title}</h2>
        <p>{module.description}</p>
        <audio ref={audioRef} controls preload="metadata" aria-label={`Audio ${module.title}`}>
          <source src={module.audioUrl} />
          <track kind="captions" srcLang="fr" label="Français" default />
        </audio>
        <SubtitleDisplay lines={module.transcript} />
        <p className={sync.isHealthy ? 'sync-ok' : 'sync-warning'}>
          Synchronisation LSF: dérive {sync.driftMs} ms
        </p>
      </div>
      <div className="module-player__overlay">
        <div className="lsf-bridge">
          <video ref={videoRef} className="visually-hidden" preload="metadata">
            {module.lsfVideoUrl ? <source src={module.lsfVideoUrl} /> : null}
            <track kind="captions" srcLang="fr" label="Français" default />
          </video>
          <LSFOverlay videoUrl={module.lsfVideoUrl} title={module.title} />
        </div>
      </div>
    </section>
  )
}
