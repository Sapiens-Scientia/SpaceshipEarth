import { ArrowIcon } from './ManualIcons'

const FIELD_NOTES = [
  {
    number: '01',
    term: 'Comprehensivist',
    definition:
      'A person who stays curious across disciplines and looks for relationships that narrow specialization can hide.',
    prompt: 'Whose map of this system is missing from the table?',
  },
  {
    number: '02',
    term: 'Synergy',
    definition:
      'The behavior of a whole that cannot be understood by examining its parts separately. Relationships are part of the design.',
    prompt: 'What becomes possible only when these parts cooperate?',
  },
  {
    number: '03',
    term: 'Ephemeralization',
    definition:
      'The tendency of better design to deliver more useful performance with less material, energy, time, and friction.',
    prompt: 'Can the service improve while the physical load gets lighter?',
  },
  {
    number: '04',
    term: 'Anticipatory design science',
    definition:
      'A practical method for looking ahead, prototyping early, and meeting human needs within the resources already aboard.',
    prompt: 'What foreseeable failure can we design out before it becomes a crisis?',
  },
] as const

export function FieldNotesSection() {
  return (
    <section className="field-notes manual-section" id="field-notes" aria-labelledby="field-notes-title">
      <header className="field-notes__header manual-section__header">
        <div>
          <p className="manual-section__label">Manual index / Working vocabulary</p>
          <h2 className="field-notes__title" id="field-notes-title">
            Field notes for a whole-system crew.
          </h2>
        </div>
        <p className="field-notes__introduction">
          Fuller built a vocabulary for seeing familiar problems at planetary scale. Keep these terms handy; use the
          questions to mark up the systems you touch.
        </p>
      </header>

      <div className="field-notes__index" role="list">
        {FIELD_NOTES.map((note) => (
          <article className="field-note" key={note.number} role="listitem">
            <div className="field-note__index" aria-hidden="true">{note.number}</div>
            <div className="field-note__body">
              <h3 className="field-note__term">{note.term}</h3>
              <p className="field-note__definition">{note.definition}</p>
              <p className="field-note__prompt">
                <span>Try this</span>
                {note.prompt}
              </p>
            </div>
          </article>
        ))}
      </div>

      <aside className="field-notes__reading-note" aria-labelledby="reading-note-title">
        <div className="field-notes__reading-marker" aria-hidden="true">
          <span>OM</span>
          <span>1969</span>
        </div>
        <div>
          <h3 id="reading-note-title">A note on the manual</h3>
          <p>
            <cite>Operating Manual for Spaceship Earth</cite> is compact, restless, and written in the language of its
            time. This guide translates its central systems questions into contemporary prose; it is an invitation to
            read Fuller, not a replacement for him.
          </p>
          <p>
            Keep the optimism, and keep the pencil moving. Ask where technology alone is not enough, where power shapes
            a system, and whether the benefits truly reach every crew member.
          </p>
        </div>
      </aside>

      <footer className="field-notes__footer manual-section__footer">
        <p>Think globally. Act cooperatively.</p>
        <a href="#crew-check">
          Run the crew check
          <ArrowIcon className="field-notes__footer-arrow" />
        </a>
      </footer>
    </section>
  )
}
