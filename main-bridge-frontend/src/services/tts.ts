import { LOCALE } from '../config/constants'

export type SpeakPriority = 'polite' | 'assertive'

export const speakText = (
  text: string,
  priority: SpeakPriority = 'polite'
): void => {
  if (typeof window === 'undefined' || !('speechSynthesis' in window) || !text.trim()) {
    return
  }

  if (priority === 'assertive') {
    window.speechSynthesis.cancel()
  }

  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = LOCALE
  utterance.rate = 0.92
  utterance.pitch = 1
  window.speechSynthesis.speak(utterance)
}

export const spellDigits = (value: string): string =>
  value
    .split('')
    .filter((char) => /\d/.test(char))
    .join(' ')
