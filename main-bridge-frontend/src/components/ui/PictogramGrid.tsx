import { useMemo } from 'react'
import { shufflePictograms } from '../../services/voiceHash'
import type { PictogramItem } from '../../types'

type PictogramGridProps = {
  items: PictogramItem[]
  selectedIds: string[]
  onSelect: (item: PictogramItem) => void
  onFocusLabel?: (label: string) => void
}

export function PictogramGrid({
  items,
  selectedIds,
  onSelect,
  onFocusLabel
}: PictogramGridProps) {
  const randomized = useMemo(() => shufflePictograms(items), [items])

  return (
    <div className="pictogram-grid" role="list" aria-label="Grille de pictogrammes">
      {randomized.map((item) => {
        const isSelected = selectedIds.includes(item.id)
        return (
          <button
            key={item.id}
            type="button"
            className={`pictogram-card ${isSelected ? 'is-selected' : ''}`}
            aria-label={`Pictogramme ${item.label}`}
            aria-pressed={isSelected}
            onFocus={() => onFocusLabel?.(item.label)}
            onClick={() => onSelect(item)}
          >
            <span
              aria-hidden="true"
              className="pictogram-card__icon"
              style={{ backgroundColor: item.color }}
            >
              {item.emoji}
            </span>
            <span className="pictogram-card__label">{item.label}</span>
          </button>
        )
      })}
    </div>
  )
}
