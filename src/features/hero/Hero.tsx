import { GlobeExperience } from '../globe/GlobeExperience'

type HeroProps = {
  selectedId: string
  motionEnabled: boolean
  onSelect: (id: string) => void
}

function DragGlyph() {
  return (
    <svg viewBox="0 0 62 40" aria-hidden="true">
      <path d="M11 20h40M11 20l7-7M11 20l7 7M51 20l-7-7M51 20l-7 7" />
      <path d="M31 7v26" opacity=".35" />
    </svg>
  )
}

export function Hero({ selectedId, motionEnabled, onSelect }: HeroProps) {
  const beginManual = () => {
    document.querySelector('#situation')?.scrollIntoView({
      behavior: motionEnabled ? 'smooth' : 'auto',
    })
  }

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__side-code" aria-hidden="true">
        <span>SE–001</span>
        <span>OPERATING FIELD EDITION</span>
      </div>

      <div className="hero__copy">
        <h1 id="hero-title">A manual for our only spaceship.</h1>
        <p>
          Buckminster Fuller asked us to see Earth as a finite vessel with no instruction book — and ourselves as its crew.
        </p>
        <button className="manual-button manual-button--signal" type="button" onClick={beginManual}>
          <span>Begin the manual</span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 12h14M14 7l5 5-5 5" />
          </svg>
        </button>
      </div>

      <div className="hero__globe-stage">
        <div className="hero__orbit hero__orbit--one" aria-hidden="true" />
        <div className="hero__orbit hero__orbit--two" aria-hidden="true" />
        <GlobeExperience
          className="hero__globe"
          selectedId={selectedId}
          motionEnabled={motionEnabled}
          onSelect={onSelect}
        />
        <div className="hero__drag-note" aria-hidden="true">
          <DragGlyph />
          <span>Drag the vessel</span>
        </div>
        <div className="hero__coordinate" aria-hidden="true">
          <span>VSL / EARTH</span>
          <span>CREW / EVERYONE</span>
        </div>
      </div>

      <div className="hero__bottom-rule" aria-hidden="true">
        <span>FIG. 01.1</span>
        <span>ONE VESSEL · NO OUTSIDE</span>
        <span>FOLIO 01</span>
      </div>
    </section>
  )
}
