import { useEffect, useMemo, useState } from 'react'
import { speakText, type SpeakPriority } from '../services/tts'
import type { AccessibilityPreference } from '../types'

const STORAGE_KEY = 'main_bridge_prefs'

const defaultPreferences: AccessibilityPreference = {
  contrast: 'high',
  fontSize: 'large',
  dyslexiaFont: false,
  captionsEnabled: true,
  lsfEnabled: true
}

const setLiveRegion = (targetId: string, text: string): void => {
  const element = document.getElementById(targetId)
  if (!element) {
    return
  }

  element.textContent = ''
  window.setTimeout(() => {
    element.textContent = text
  }, 50)
}

export const useA11y = () => {
  const [preferences, setPreferences] = useState<AccessibilityPreference>(() => {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return defaultPreferences
    }

    try {
      return { ...defaultPreferences, ...(JSON.parse(raw) as AccessibilityPreference) }
    } catch {
      return defaultPreferences
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences))
    document.documentElement.dataset.contrast = preferences.contrast
    document.documentElement.dataset.fontSize = preferences.fontSize
    document.documentElement.dataset.dyslexiaFont = String(preferences.dyslexiaFont)
  }, [preferences])

  const classes = useMemo(
    () => ({
      text: preferences.contrast === 'high' ? 'text-high-contrast' : 'text-standard',
      bg: preferences.contrast === 'high' ? 'bg-high-contrast' : 'bg-standard',
      font: preferences.dyslexiaFont ? 'font-dyslexia' : 'font-default'
    }),
    [preferences]
  )

  const speak = (text: string, priority: SpeakPriority = 'polite'): void => {
    speakText(text, priority)
  }

  const announce = (
    text: string,
    politeness: 'polite' | 'assertive' = 'polite'
  ): void => {
    setLiveRegion(
      politeness === 'assertive' ? 'aria-live-assertive' : 'aria-live-polite',
      text
    )
  }

  return {
    preferences,
    setPreferences,
    classes,
    speak,
    announce
  }
}
