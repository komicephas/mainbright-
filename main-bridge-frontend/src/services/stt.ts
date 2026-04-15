import { LOCALE } from '../config/constants'

export type STTResult = {
  transcript: string
  confidence: number
}

type BrowserSpeechRecognition = {
  continuous: boolean
  interimResults: boolean
  lang: string
  onresult: ((event: SpeechRecognitionEventLike) => void) | null
  onerror: (() => void) | null
  start: () => void
}

type SpeechRecognitionEventLike = {
  results: ArrayLike<
    ArrayLike<{
      transcript: string
      confidence: number
    }>
  >
}

type SpeechRecognitionFactory = new () => BrowserSpeechRecognition

declare global {
  interface Window {
    SpeechRecognition?: SpeechRecognitionFactory
    webkitSpeechRecognition?: SpeechRecognitionFactory
  }
}

export const isSpeechRecognitionAvailable = (): boolean =>
  Boolean(window.SpeechRecognition ?? window.webkitSpeechRecognition)

export const listenOnce = (): Promise<STTResult> =>
  new Promise((resolve, reject) => {
    const Factory = window.SpeechRecognition ?? window.webkitSpeechRecognition
    if (!Factory) {
      reject(new Error('SpeechRecognition indisponible'))
      return
    }

    const recognition = new Factory()
    recognition.continuous = false
    recognition.interimResults = false
    recognition.lang = LOCALE
    recognition.onerror = () => reject(new Error("Échec de la reconnaissance vocale"))
    recognition.onresult = (event) => {
      const firstResult = event.results[0]?.[0]
      if (!firstResult) {
        reject(new Error('Aucune transcription disponible'))
        return
      }
      resolve({
        transcript: firstResult.transcript,
        confidence: firstResult.confidence
      })
    }
    recognition.start()
  })
