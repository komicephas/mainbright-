import { useEffect, useState } from 'react'

export const useOffline = () => {
  const [isOffline, setIsOffline] = useState<boolean>(() => !navigator.onLine)

  useEffect(() => {
    const onOnline = (): void => setIsOffline(false)
    const onOffline = (): void => setIsOffline(true)

    window.addEventListener('online', onOnline)
    window.addEventListener('offline', onOffline)

    if ('serviceWorker' in navigator) {
      void navigator.serviceWorker.register('/sw.js')
    }

    return () => {
      window.removeEventListener('online', onOnline)
      window.removeEventListener('offline', onOffline)
    }
  }, [])

  return { isOffline }
}
