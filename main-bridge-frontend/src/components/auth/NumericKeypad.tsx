import { AccessibleButton } from '../ui/AccessibleButton'

type NumericKeypadProps = {
  value: string
  onChange: (next: string) => void
  maxLength?: number
}

const digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0']

export function NumericKeypad({
  value,
  onChange,
  maxLength = 4
}: NumericKeypadProps) {
  const appendDigit = (digit: string): void => {
    if (value.length >= maxLength) {
      return
    }
    onChange(`${value}${digit}`)
  }

  return (
    <div className="keypad" aria-label="Clavier numérique">
      {digits.map((digit) => (
        <AccessibleButton
          key={digit}
          aria-label={`Saisir ${digit}`}
          className="keypad__key"
          onClick={() => appendDigit(digit)}
        >
          {digit}
        </AccessibleButton>
      ))}
      <AccessibleButton
        tone="secondary"
        aria-label="Effacer le dernier chiffre"
        className="keypad__key"
        onClick={() => onChange(value.slice(0, -1))}
      >
        ⌫
      </AccessibleButton>
    </div>
  )
}
