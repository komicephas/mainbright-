import { useState } from 'react'
import { DEFAULT_PICTOGRAMS } from '../../config/constants'
import { useA11y } from '../../hooks/useA11y'
import { loginWithPictograms } from '../../services/api'
import { createPictogramHash } from '../../services/voiceHash'
import type { PictogramItem } from '../../types'
import { AccessibleButton } from '../ui/AccessibleButton'
import { PictogramGrid } from '../ui/PictogramGrid'

type PictogramAuthProps = {
  onSuccess: (token: string) => void
}

export function PictogramAuth({ onSuccess }: PictogramAuthProps) {
  const { speak, announce } = useA11y()
  const [selected, setSelected] = useState<PictogramItem[]>([])
  const [status, setStatus] = useState('Choisissez 3 images dans l’ordre mémorisé.')

  const handleSelect = async (item: PictogramItem): Promise<void> => {
    const alreadySelected = selected.some((entry) => entry.id === item.id)
    const next = alreadySelected ? selected : [...selected, item].slice(0, 3)
    setSelected(next)

    if (next.length === 3) {
      const orderedIds = next.map((entry) => entry.id)
      const pictogramHash = await createPictogramHash(
        orderedIds,
        import.meta.env.VITE_PICTOGRAM_HASH_SALT ?? 'demo-picto-salt'
      )
      const response = await loginWithPictograms({ orderedIds, pictogramHash })
      if (!response.ok) {
        setStatus(response.error.ttsMessage)
        announce(response.error.ttsMessage, 'assertive')
        return
      }

      const successMessage = 'Connexion par pictogrammes validée.'
      setStatus(successMessage)
      speak(successMessage, 'assertive')
      onSuccess(response.data.token)
    }
  }

  return (
    <section className="auth-panel" aria-labelledby="picto-auth-title">
      <h2 id="picto-auth-title">PIN visuel par pictogrammes</h2>
      <p>{status}</p>
      <PictogramGrid
        items={DEFAULT_PICTOGRAMS}
        selectedIds={selected.map((item) => item.id)}
        onSelect={(item) => void handleSelect(item)}
        onFocusLabel={(label) => speak(label)}
      />
      <AccessibleButton
        tone="secondary"
        fullWidth
        aria-label="Réinitialiser la sélection"
        onClick={() => setSelected([])}
      >
        Recommencer
      </AccessibleButton>
    </section>
  )
}
