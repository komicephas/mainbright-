import { useEffect, useMemo, useState } from 'react'
import type { RefObject } from 'react'

export const useLSFSync = (
  audioRef: RefObject<HTMLAudioElement | null>,
  videoRef: RefObject<HTMLVideoElement | null>
) => {
  const [driftMs, setDriftMs] = useState(0)

  useEffect(() => {
    const audio = audioRef.current
    const video = videoRef.current
    if (!audio || !video) {
      return
    }

    const sync = (): void => {
      const drift = Math.abs(audio.currentTime - video.currentTime) * 1000
      setDriftMs(Math.round(drift))
      if (drift > 300) {
        video.currentTime = audio.currentTime
      }
    }

    audio.addEventListener('timeupdate', sync)
    return () => audio.removeEventListener('timeupdate', sync)
  }, [audioRef, videoRef])

  return useMemo(
    () => ({
      driftMs,
      isHealthy: driftMs <= 300
    }),
    [driftMs]
  )
}
