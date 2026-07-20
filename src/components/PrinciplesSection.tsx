import { PRINCIPLES, PRINCIPLE_ORDER } from '../content/principles'
import { ArrowIcon, PrincipleGlyph } from './ManualIcons'

export interface PrinciplesSectionProps {
  selectedId: string
  onSelect: (id: string) => void
}

export function PrinciplesSection({ selectedId, onSelect }: PrinciplesSectionProps) {
  return (
    <section className="principles manual-section" id="principles" aria-labelledby="principles-title">
      <div className="principles__rail principles__rail--identity" aria-hidden="true">
        <span className="principles__rail-title">Spaceship Earth</span>
        <span className="principles__rail-subtitle">Buckminster Fuller’s operating manual</span>
        <span className="principles__rail-note">We are all crew.</span>
      </div>

      <div className="principles__main">
        <header className="principles__header manual-section__header">
          <p className="manual-section__label">Operating manual / Section 1. Principles</p>
          <p className="manual-section__folio-inline" aria-hidden="true">
            Folio <span>03</span>
          </p>
          <h2 className="principles__title" id="principles-title">
            Six instructions for crew<span aria-hidden="true">.</span>
          </h2>
        </header>

        <div className="principles__list" role="list">
          {PRINCIPLE_ORDER.map((principleId) => {
            const principle = PRINCIPLES[principleId]
            const selected = selectedId === principle.id
            const buttonId = `principle-${principle.id}-button`
            const panelId = `principle-${principle.id}-panel`

            return (
              <article
                className={`principle ${selected ? 'principle--selected' : ''}`}
                data-accent={principle.accent}
                data-principle={principle.id}
                key={principle.id}
                role="listitem"
              >
                <button
                  className="principle__trigger"
                  id={buttonId}
                  type="button"
                  aria-expanded={selected}
                  aria-controls={panelId}
                  onClick={() => onSelect(principle.id)}
                >
                  <span className="principle__number">{principle.number}</span>
                  <span className="principle__slash" aria-hidden="true">/</span>
                  <span className="principle__name">{principle.manualTitle}</span>
                  <ArrowIcon className="principle__arrow" />
                  <PrincipleGlyph className="principle__glyph" kind={principle.objectKind} />
                </button>

                <div
                  className="principle__panel"
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!selected}
                >
                  <p className="principle__summary">{principle.summary}</p>
                  <div className="principle__instructions">
                    <p className="principle__operating-rule">
                      <span>Operating rule</span>
                      {principle.operatingRule}
                    </p>
                    <p className="principle__crew-note">
                      <span>Crew note</span>
                      {principle.crewNote}
                    </p>
                  </div>
                  <details className="principle__source">
                    <summary>Source note</summary>
                    <p>{principle.sourceNote}</p>
                  </details>
                </div>
              </article>
            )
          })}
        </div>

        <footer className="principles__footer manual-section__footer">
          <span>Think globally. Act cooperatively.</span>
          <span>Every system is connected.</span>
        </footer>
      </div>

      <aside className="principles__rail principles__rail--index" aria-label="Principle index note">
        <p>Each principle is a system. Every system is connected.</p>
        <LogoStamp />
        <p className="principles__mission">
          Make the world work for everyone, without ecological offense or the disadvantage of anyone.
        </p>
      </aside>
    </section>
  )
}

function LogoStamp() {
  return (
    <svg className="principles__stamp" viewBox="0 0 96 96" fill="none" aria-hidden="true" focusable="false">
      <circle cx="48" cy="48" r="30" stroke="currentColor" />
      <path d="m48 18-21 53h42L48 18Zm0 0v60M27 71l42-34M69 71 27 37M18 48h60" stroke="currentColor" />
      <circle cx="48" cy="48" r="40" stroke="currentColor" strokeDasharray="2 4" />
    </svg>
  )
}
