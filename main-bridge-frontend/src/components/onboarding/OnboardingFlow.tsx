import { useMemo, useState } from 'react'
import { AUTH_MODE_OPTIONS, DISABILITY_OPTIONS } from '../../config/constants'
import { useA11y } from '../../hooks/useA11y'
import { registerProfile } from '../../services/api'
import type { AuthMode, DisabilityProfile, UserProfile } from '../../types'
import { AccessibleButton } from '../ui/AccessibleButton'

type OnboardingFlowProps = {
  onComplete: (profile: UserProfile) => void
}

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const { speak } = useA11y()
  const [step, setStep] = useState(1)
  const [firstName, setFirstName] = useState('Afi')
  const [phone, setPhone] = useState('90000000')
  const [disability, setDisability] = useState<DisabilityProfile>('malvoyant')
  const [authMode, setAuthMode] = useState<AuthMode>('voice')

  const stepTitle = useMemo(() => {
    const titles = [
      'Bienvenue audio',
      'Choix du besoin',
      'Prénom vocal',
      'Téléphone',
      'Mode de connexion',
      'Confirmation'
    ]
    return titles[step - 1] ?? titles[0]
  }, [step])

  const submit = async (): Promise<void> => {
    const profile: UserProfile = {
      uid: crypto.randomUUID(),
      firstName,
      phone,
      disability,
      authMode,
      preferences: {
        contrast: 'high',
        fontSize: 'large',
        dyslexiaFont: false,
        captionsEnabled: true,
        lsfEnabled: true
      }
    }

    const response = await registerProfile(profile)
    if (response.ok) {
      speak(`Votre profil est créé. Vous êtes ${firstName}.`, 'assertive')
      onComplete(response.data)
    }
  }

  return (
    <section className="onboarding-flow" aria-labelledby="onboarding-title">
      <header className="section-header">
        <p className="eyebrow">Onboarding sans écriture</p>
        <h2 id="onboarding-title">{stepTitle}</h2>
      </header>

      {step === 1 ? (
        <div className="step-card">
          <p>
            MAIN_BRIDGE vous accueille avec une interface vocale, visuelle et simple.
          </p>
          <AccessibleButton fullWidth onClick={() => setStep(2)}>
            Commencer
          </AccessibleButton>
        </div>
      ) : null}

      {step === 2 ? (
        <div className="selection-grid">
          {DISABILITY_OPTIONS.map((option) => (
            <button
              key={option.id}
              type="button"
              className={`selection-card ${option.id === disability ? 'is-selected' : ''}`}
              aria-label={option.label}
              onFocus={() => speak(option.label)}
              onClick={() => setDisability(option.id)}
            >
              <span aria-hidden="true">{option.icon}</span>
              <span>{option.label}</span>
            </button>
          ))}
          <AccessibleButton fullWidth onClick={() => setStep(3)}>
            Continuer
          </AccessibleButton>
        </div>
      ) : null}

      {step === 3 ? (
        <div className="step-card">
          <label className="field">
            <span>Prénom</span>
            <input
              aria-label="Prénom"
              value={firstName}
              onChange={(event) => setFirstName(event.target.value)}
            />
          </label>
          <AccessibleButton fullWidth onClick={() => setStep(4)}>
            Continuer
          </AccessibleButton>
        </div>
      ) : null}

      {step === 4 ? (
        <div className="step-card">
          <label className="field">
            <span>Téléphone</span>
            <input
              aria-label="Téléphone"
              inputMode="numeric"
              pattern="[0-9]{8,12}"
              value={phone}
              onChange={(event) => setPhone(event.target.value.replace(/\D/g, ''))}
            />
          </label>
          <AccessibleButton fullWidth onClick={() => setStep(5)}>
            Continuer
          </AccessibleButton>
        </div>
      ) : null}

      {step === 5 ? (
        <div className="selection-grid">
          {AUTH_MODE_OPTIONS.map((option) => (
            <button
              key={option.id}
              type="button"
              className={`selection-card ${option.id === authMode ? 'is-selected' : ''}`}
              aria-label={option.title}
              onFocus={() => speak(option.description)}
              onClick={() => setAuthMode(option.id)}
            >
              <strong>{option.title}</strong>
              <span>{option.description}</span>
            </button>
          ))}
          <AccessibleButton fullWidth onClick={() => setStep(6)}>
            Continuer
          </AccessibleButton>
        </div>
      ) : null}

      {step === 6 ? (
        <div className="step-card">
          <p>
            Profil prêt pour {firstName}. Mode choisi: {authMode}. Téléphone: {phone}.
          </p>
          <AccessibleButton fullWidth onClick={() => void submit()}>
            Créer mon profil
          </AccessibleButton>
        </div>
      ) : null}
    </section>
  )
}
