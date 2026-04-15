import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import { useA11y } from './hooks/useA11y'
import { useOffline } from './hooks/useOffline'
import { Dashboard } from './pages/Dashboard'
import { Login } from './pages/Login'
import { ModulePage } from './pages/Module'
import { Register } from './pages/Register'

function Layout() {
  const { preferences, setPreferences } = useA11y()
  const { isOffline } = useOffline()

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Aller au contenu
      </a>
      <header className="topbar">
        <div>
          <p className="eyebrow">NextGen Six · Lomé</p>
          <strong>MAIN_BRIDGE</strong>
        </div>
        <nav aria-label="Navigation principale" className="nav-links">
          <Link to="/">Tableau de bord</Link>
          <Link to="/register">Inscription</Link>
          <Link to="/login">Connexion</Link>
          <Link to="/module">Module</Link>
        </nav>
      </header>

      <aside className="status-bar" aria-label="Préférences et statut">
        <span className={`network-pill ${isOffline ? 'is-offline' : 'is-online'}`}>
          {isOffline ? 'Mode hors ligne actif' : 'Connexion disponible'}
        </span>
        <label className="toggle">
          <input
            type="checkbox"
            checked={preferences.dyslexiaFont}
            onChange={(event) =>
              setPreferences((current) => ({
                ...current,
                dyslexiaFont: event.target.checked
              }))
            }
          />
          <span>Police dyslexie</span>
        </label>
      </aside>

      <div id="aria-live-polite" aria-live="polite" aria-atomic="true" className="sr-only" />
      <div
        id="aria-live-assertive"
        aria-live="assertive"
        aria-atomic="true"
        className="sr-only"
      />

      <div id="main-content">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/module" element={<ModulePage />} />
        </Routes>
      </div>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  )
}

export default App
