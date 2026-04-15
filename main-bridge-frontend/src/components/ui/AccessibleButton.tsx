import type { ButtonHTMLAttributes, PropsWithChildren } from 'react'

type AccessibleButtonProps = PropsWithChildren<
  ButtonHTMLAttributes<HTMLButtonElement> & {
    tone?: 'primary' | 'secondary' | 'ghost'
    fullWidth?: boolean
  }
>

export function AccessibleButton({
  children,
  tone = 'primary',
  fullWidth = false,
  className = '',
  type = 'button',
  ...props
}: AccessibleButtonProps) {
  return (
    <button
      type={type}
      className={`accessible-button accessible-button--${tone} ${
        fullWidth ? 'accessible-button--full' : ''
      } ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  )
}
