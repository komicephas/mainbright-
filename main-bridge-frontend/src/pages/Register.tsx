import { OnboardingFlow } from '../components/onboarding/OnboardingFlow'

export function Register() {
  return (
    <main className="page-shell">
      <section className="hero-panel">
        <p className="eyebrow">Inscription sans écriture</p>
        <h1>Créez un profil accessible en 6 étapes</h1>
        <p>
          Le parcours est pensé pour les personnes analphabètes, malvoyantes,
          malentendantes et à mobilité réduite.
        </p>
      </section>
      <OnboardingFlow onComplete={() => undefined} />
    </main>
  )
}
