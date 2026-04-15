import { useState } from 'react'
import { loginWithBiometric } from '../../services/api'
import { useA11y } from '../../hooks/useA11y'
import { AccessibleButton } from '../ui/AccessibleButton'

type BiometricAuthProps = {
  onSuccess: (token: string) => void
}

export function BiometricAuth({ onSuccess }: BiometricAuthProps) {
  const { speak } = useA11y()
  const [status, setStatus] = useState(
    'Utilisez votre biométrie locale. Aucun gabarit biométrique n’est transmis au réseau.'
  )

  const authenticate = async (): Promise<void> => {
    const response = await loginWithBiometric()
    if (!response.ok) {
      setStatus(response.error.ttsMessage)
      return
    }

    const message = 'Biométrie locale validée.'
    setStatus(message)
    speak(message, 'assertive')
    onSuccess(response.data.token)
  }

  return (
    <section className="auth-panel" aria-labelledby="biometric-auth-title">
      <h2 id="biometric-auth-title">Biométrie locale</h2>
      <p>{status}</p>
      <AccessibleButton
        aria-label="Valider par biométrie locale"
        fullWidth
        onClick={() => void authenticate()}
      >
        Utiliser mon appareil
      </AccessibleButton>
    </section>
  )
}
