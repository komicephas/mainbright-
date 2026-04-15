import { useState } from 'react'
import { AUTH_CONFIDENCE_THRESHOLD } from '../../config/constants'
import { useA11y } from '../../hooks/useA11y'
import { loginWithVoice } from '../../services/api'
import { isSpeechRecognitionAvailable, listenOnce } from '../../services/stt'
import { createVoiceHash } from '../../services/voiceHash'
import { AccessibleButton } from '../ui/AccessibleButton'

type VoiceAuthProps = {
  onSuccess: (token: string) => void
}

export function VoiceAuth({ onSuccess }: VoiceAuthProps) {
  const { speak, announce } = useA11y()
  const [status, setStatus] = useState(
    'Dites votre prénom pour vous connecter sans clavier.'
  )

  const startListening = async (): Promise<void> => {
    if (!isSpeechRecognitionAvailable()) {
      const fallback = 'La reconnaissance vocale est indisponible sur cet appareil.'
      setStatus(fallback)
      announce(fallback, 'assertive')
      return
    }

    speak('Dites votre prénom pour vous connecter.', 'assertive')
    setStatus('Écoute en cours...')

    try {
      const result = await listenOnce()
      if (result.confidence < AUTH_CONFIDENCE_THRESHOLD) {
        const message = "Je n'ai pas bien compris. Répétez."
        setStatus(message)
        speak(message, 'assertive')
        return
      }

      const voiceHash = await createVoiceHash(
        result.transcript,
        import.meta.env.VITE_VOICE_HASH_SALT ?? 'demo-voice-salt'
      )
      const response = await loginWithVoice({
        transcript: result.transcript,
        voiceHash
      })
      if (!response.ok) {
        setStatus(response.error.ttsMessage)
        announce(response.error.ttsMessage, 'assertive')
        return
      }

      const successMessage = `Connexion vocale confirmée pour ${result.transcript}.`
      setStatus(successMessage)
      speak(successMessage, 'assertive')
      onSuccess(response.data.token)
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Erreur inconnue de reconnaissance vocale.'
      setStatus(message)
      announce(message, 'assertive')
    }
  }

  return (
    <section className="auth-panel" aria-labelledby="voice-auth-title">
      <h2 id="voice-auth-title">Authentification vocale biométrique</h2>
      <p>{status}</p>
      <AccessibleButton
        aria-label="Démarrer la connexion vocale"
        fullWidth
        onClick={() => void startListening()}
      >
        Parler maintenant
      </AccessibleButton>
    </section>
  )
}
