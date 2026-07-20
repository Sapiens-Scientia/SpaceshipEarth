import { useCallback, useEffect, useState } from 'react'
import { Header } from './components/Header'
import { SituationSection } from './components/SituationSection'
import { PrinciplesSection } from './components/PrinciplesSection'
import { ContextSection } from './components/ContextSection'
import { CrewCheckSection } from './components/CrewCheckSection'
import { FieldNotesSection } from './components/FieldNotesSection'
import { Footer } from './components/Footer'
import { Hero } from './features/hero/Hero'
import { useCrewSound } from './hooks/useCrewSound'

function App() {
  const [selectedId, setSelectedId] = useState('whole')
  const [soundOn, setSoundOn] = useState(false)
  const [motionEnabled, setMotionEnabled] = useState(() =>
    typeof window === 'undefined' ? true : !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [announcement, setAnnouncement] = useState('')
  const playSound = useCrewSound()

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncPreference = (event: MediaQueryListEvent) => setMotionEnabled(!event.matches)
    mediaQuery.addEventListener('change', syncPreference)
    return () => mediaQuery.removeEventListener('change', syncPreference)
  }, [])

  const selectPrinciple = useCallback(
    (id: string) => {
      setSelectedId(id)
      setAnnouncement(`Selected operating principle: ${id}.`)
      if (soundOn) playSound('select')
    },
    [playSound, soundOn],
  )

  const toggleSound = () => {
    const next = !soundOn
    setSoundOn(next)
    if (next) playSound('engage')
  }

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip the globe
      </a>
      <Header
        soundOn={soundOn}
        onToggleSound={toggleSound}
        motionEnabled={motionEnabled}
        onToggleMotion={() => setMotionEnabled((enabled) => !enabled)}
      />

      <main id="main-content">
        <Hero selectedId={selectedId} motionEnabled={motionEnabled} onSelect={selectPrinciple} />
        <SituationSection />
        <PrinciplesSection selectedId={selectedId} onSelect={selectPrinciple} />
        <ContextSection />
        <CrewCheckSection />
        <FieldNotesSection />
      </main>

      <Footer />
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>
    </>
  )
}

export default App
