export type AccessibilityPreference = {
  contrast: 'standard' | 'high'
  fontSize: 'base' | 'large' | 'x-large'
  dyslexiaFont: boolean
  captionsEnabled: boolean
  lsfEnabled: boolean
}

export type AuthMode = 'voice' | 'pictogram' | 'biometric' | 'otp'

export type DisabilityProfile =
  | 'analphabete'
  | 'malvoyant'
  | 'malentendant'
  | 'mobilite_reduite'

export type UserProfile = {
  uid: string
  firstName: string
  phone: string
  disability: DisabilityProfile
  authMode: AuthMode
  preferences: AccessibilityPreference
}

export type ApiError = {
  code: string
  message: string
  ttsMessage: string
}

export type ApiResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: ApiError }

export type VoiceAuthPayload = {
  transcript: string
  voiceHash: string
}

export type PictogramItem = {
  id: string
  label: string
  emoji: string
  color: string
}

export type PictogramAttempt = {
  orderedIds: string[]
  pictogramHash: string
}

export type OTPState = {
  phone: string
  code: string
  expiresAt: number
}

export type ModuleContent = {
  id: string
  title: string
  description: string
  audioUrl: string
  lsfVideoUrl?: string
  transcript: string[]
  durationSeconds: number
}
