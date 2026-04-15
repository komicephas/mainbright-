import type { ModuleContent, PictogramItem } from '../types'

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? 'https://api.mainbridge.tg/v1'

export const APP_NAME = 'MAIN_BRIDGE'
export const APP_TAGLINE = "Pensez à ceux qui n'ont pas eu notre chance"
export const LOCALE = 'fr-FR'
export const CURRENCY = 'FCFA'

export const AUTH_CONFIDENCE_THRESHOLD = 0.7
export const AUTH_MAX_ATTEMPTS = 3
export const OTP_TTL_MS = 10 * 60 * 1000

export const DEFAULT_PICTOGRAMS: PictogramItem[] = [
  { id: 'sun', label: 'Soleil', emoji: '☀️', color: '#facc15' },
  { id: 'tree', label: 'Arbre', emoji: '🌳', color: '#16a34a' },
  { id: 'fish', label: 'Poisson', emoji: '🐟', color: '#0ea5e9' },
  { id: 'house', label: 'Maison', emoji: '🏠', color: '#fb923c' },
  { id: 'book', label: 'Livre', emoji: '📘', color: '#3b82f6' },
  { id: 'drum', label: 'Tambour', emoji: '🥁', color: '#ef4444' },
  { id: 'moon', label: 'Lune', emoji: '🌙', color: '#6366f1' },
  { id: 'star', label: 'Étoile', emoji: '⭐', color: '#eab308' },
  { id: 'bird', label: 'Oiseau', emoji: '🕊️', color: '#14b8a6' },
  { id: 'leaf', label: 'Feuille', emoji: '🍃', color: '#22c55e' },
  { id: 'water', label: 'Eau', emoji: '💧', color: '#38bdf8' },
  { id: 'basket', label: 'Panier', emoji: '🧺', color: '#a16207' }
]

export const DEMO_MODULE: ModuleContent = {
  id: 'module-bienvenue',
  title: 'Découverte de MAIN_BRIDGE',
  description:
    'Un module de démonstration pensé pour un apprentissage inclusif, lisible, vocal et hors ligne.',
  audioUrl: '/media/demo-audio.mp3',
  lsfVideoUrl: '/media/demo-lsf.mp4',
  transcript: [
    'Bienvenue sur MAIN_BRIDGE.',
    'Choisissez votre mode d’apprentissage préféré.',
    'Le contenu reste utilisable même sans connexion.'
  ],
  durationSeconds: 42
}

export const DISABILITY_OPTIONS = [
  { id: 'analphabete', label: 'Je ne lis pas facilement', icon: '🧩' },
  { id: 'malvoyant', label: 'Je vois peu ou pas', icon: '👁️' },
  { id: 'malentendant', label: "J'utilise la langue des signes", icon: '🤟' },
  { id: 'mobilite_reduite', label: 'Mes gestes sont limités', icon: '♿' }
] as const

export const AUTH_MODE_OPTIONS = [
  { id: 'voice', title: 'Voix', description: 'Connexion avec reconnaissance vocale.' },
  { id: 'pictogram', title: 'Pictogrammes', description: 'Choix de 3 images dans un ordre connu.' },
  { id: 'otp', title: 'Code SMS', description: 'Code vocalisé et clavier numérique géant.' },
  { id: 'biometric', title: 'Biométrie locale', description: 'Empreinte ou Face ID selon votre appareil.' }
] as const
