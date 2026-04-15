import { Link } from 'react-router-dom'
import { APP_NAME, APP_TAGLINE } from '../config/constants'

export function Dashboard() {
  return (
    <main className="page-shell">
      <section className="hero-panel">
        <p className="eyebrow">Tableau de bord</p>
        <h1>{APP_NAME}</h1>
        <p>{APP_TAGLINE}</p>
      </section>

      <section className="stats-grid" aria-label="Indicateurs principaux">
        <article className="stat-card">
          <strong>100%</strong>
          <span>Parcours compatibles clavier, voix et pictogrammes</span>
        </article>
        <article className="stat-card">
          <strong>Offline</strong>
          <span>Pages enregistrées localement après la première visite</span>
        </article>
        <article className="stat-card">
          <strong>LSF</strong>
          <span>Overlay présent sur les contenus audio et vidéo</span>
        </article>
      </section>

      <Link className="inline-link" to="/module">
        Ouvrir le module de démonstration
      </Link>
    </main>
  )
}
