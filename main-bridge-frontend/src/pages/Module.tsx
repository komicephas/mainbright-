import { ModulePlayer } from '../components/player/ModulePlayer'
import { DEMO_MODULE } from '../config/constants'

export function ModulePage() {
  return (
    <main className="page-shell">
      <section className="hero-panel">
        <p className="eyebrow">Module pédagogique</p>
        <h1>{DEMO_MODULE.title}</h1>
        <p>{DEMO_MODULE.description}</p>
      </section>
      <ModulePlayer module={DEMO_MODULE} />
    </main>
  )
}
