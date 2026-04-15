import { API_BASE_URL, AUTH_MAX_ATTEMPTS, OTP_TTL_MS } from '../config/constants'
import type {
  ApiError,
  ApiResult,
  OTPState,
  PictogramAttempt,
  UserProfile,
  VoiceAuthPayload
} from '../types'

const STORAGE_KEY = 'main_bridge_demo_user'
const OTP_KEY = 'main_bridge_demo_otp'

const createError = (code: string, message: string, ttsMessage = message): ApiError => ({
  code,
  message,
  ttsMessage
})

const ok = <T>(data: T): ApiResult<T> => ({ ok: true, data })
const fail = <T>(error: ApiError): ApiResult<T> => ({ ok: false, error })

const saveUser = (profile: UserProfile): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(profile))
}

export const getSavedUser = (): UserProfile | null => {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) {
    return null
  }

  try {
    return JSON.parse(raw) as UserProfile
  } catch {
    return null
  }
}

export const registerProfile = async (
  profile: UserProfile
): Promise<ApiResult<UserProfile>> => {
  saveUser(profile)
  return ok(profile)
}

export const loginWithVoice = async (
  payload: VoiceAuthPayload
): Promise<ApiResult<{ token: string }>> => {
  if (!payload.transcript.trim() || payload.voiceHash.length < 32) {
    return fail(createError('VOICE_NOT_RECOGNIZED', 'Voix non reconnue.'))
  }
  return ok({ token: `voice-${payload.voiceHash.slice(0, 12)}` })
}

export const loginWithPictograms = async (
  payload: PictogramAttempt
): Promise<ApiResult<{ token: string; attemptsRemaining: number }>> => {
  if (payload.orderedIds.length !== 3) {
    return fail(createError('PICTOGRAM_INVALID', 'Sélection incomplète.'))
  }
  return ok({
    token: `picto-${payload.pictogramHash.slice(0, 12)}`,
    attemptsRemaining: AUTH_MAX_ATTEMPTS - 1
  })
}

export const sendOtp = async (phone: string): Promise<ApiResult<OTPState>> => {
  const code = '1234'
  const state: OTPState = {
    phone,
    code,
    expiresAt: Date.now() + OTP_TTL_MS
  }
  localStorage.setItem(OTP_KEY, JSON.stringify(state))
  return ok(state)
}

export const verifyOtp = async (
  phone: string,
  otp: string
): Promise<ApiResult<{ token: string }>> => {
  const raw = localStorage.getItem(OTP_KEY)
  if (!raw) {
    return fail(createError('OTP_MISSING', 'Aucun code en attente.'))
  }

  const stored = JSON.parse(raw) as OTPState
  if (stored.phone !== phone || stored.code !== otp || stored.expiresAt < Date.now()) {
    return fail(createError('OTP_INVALID', 'Code invalide ou expiré.'))
  }

  return ok({ token: `otp-${stored.code}` })
}

export const loginWithBiometric = async (): Promise<ApiResult<{ token: string }>> =>
  ok({ token: 'biometric-local-token' })

export const getApiBaseUrl = (): string => API_BASE_URL
