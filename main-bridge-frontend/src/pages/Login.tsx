import { useState } from 'react'
import { BiometricAuth } from '../components/auth/BiometricAuth'
import { OTPAuth } from '../components/auth/OTPAuth'
import { PictogramAuth } from '../components/auth/PictogramAuth'
import { VoiceAuth } from '../components/auth/VoiceAuth'
import type { AuthMode } from '../types'

export function Login() {
  const [activeMode, setActiveMode] = useState<AuthMode>('voice')
  const [token, setToken] = useState('')

  return (
    <main className="page-shell">
      <section className="hero-panel">
        <p className="eyebrow">Connexion inclusive</p>
        <h1>Connectez-vous sans clavier</h1>
        <p>Chaque mode dispose d’un fallback et d’un guidage vocal ou visuel.</p>
      </section>

      <section className="tab-strip" aria-label="Choisir un mode de connexion">
        {(['voice', 'pictogram', 'otp', 'biometric'] as const).map((mode) => (
          <button
            key={mode}
            type="button"
            className={`tab-button ${mode === activeMode ? 'is-active' : ''}`}
            onClick={() => setActiveMode(mode)}
          >
            {mode}
          </button>
        ))}
      </section>

      {activeMode === 'voice' ? <VoiceAuth onSuccess={setToken} /> : null}
      {activeMode === 'pictogram' ? <PictogramAuth onSuccess={setToken} /> : null}
      {activeMode === 'otp' ? <OTPAuth onSuccess={setToken} /> : null}
      {activeMode === 'biometric' ? <BiometricAuth onSuccess={setToken} /> : null}

      {token ? (
        <div className="alert alert--success" role="status">
          Jeton local obtenu: <code>{token}</code>
        </div>
      ) : null}
    </main>
  )
}
