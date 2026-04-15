import { useState } from 'react'
import { useA11y } from '../../hooks/useA11y'
import { sendOtp, verifyOtp } from '../../services/api'
import { spellDigits } from '../../services/tts'
import { AccessibleButton } from '../ui/AccessibleButton'
import { NumericKeypad } from './NumericKeypad'

type OTPAuthProps = {
  onSuccess: (token: string) => void
}

export function OTPAuth({ onSuccess }: OTPAuthProps) {
  const { speak, announce } = useA11y()
  const [phone, setPhone] = useState('90000000')
  const [otp, setOtp] = useState('')
  const [spokenCode, setSpokenCode] = useState('')
  const [status, setStatus] = useState('Demandez un code SMS puis validez avec le clavier géant.')

  const handleSend = async (): Promise<void> => {
    const response = await sendOtp(phone)
    if (!response.ok) {
      setStatus(response.error.ttsMessage)
      announce(response.error.ttsMessage, 'assertive')
      return
    }
    setSpokenCode(response.data.code)
    const message = 'Code envoyé. Utilisez le bouton lire mon code si besoin.'
    setStatus(message)
    speak(message)
  }

  const handleVerify = async (): Promise<void> => {
    const response = await verifyOtp(phone, otp)
    if (!response.ok) {
      setStatus(response.error.ttsMessage)
      announce(response.error.ttsMessage, 'assertive')
      return
    }
    const message = 'Code validé. Connexion autorisée.'
    setStatus(message)
    speak(message, 'assertive')
    onSuccess(response.data.token)
  }

  return (
    <section className="auth-panel" aria-labelledby="otp-auth-title">
      <h2 id="otp-auth-title">OTP SMS avec lecture vocale</h2>
      <label className="field">
        <span>Numéro de téléphone</span>
        <input
          aria-label="Numéro de téléphone"
          inputMode="numeric"
          pattern="[0-9]{8,12}"
          value={phone}
          onChange={(event) => setPhone(event.target.value.replace(/\D/g, ''))}
        />
      </label>
      <p>{status}</p>
      <div className="button-row">
        <AccessibleButton fullWidth onClick={() => void handleSend()}>
          Envoyer un code
        </AccessibleButton>
        <AccessibleButton
          tone="secondary"
          fullWidth
          onClick={() => speak(`Votre code est ${spellDigits(spokenCode)}`, 'assertive')}
        >
          Lire mon code
        </AccessibleButton>
      </div>
      <output className="otp-output" aria-live="polite">
        {otp || '____'}
      </output>
      <NumericKeypad value={otp} onChange={setOtp} />
      <AccessibleButton fullWidth onClick={() => void handleVerify()}>
        Vérifier le code
      </AccessibleButton>
    </section>
  )
}
