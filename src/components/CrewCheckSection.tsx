import { useId, useState, type FormEvent } from 'react'
import { CREW_CHECK_QUESTIONS } from '../content/principles'
import { ArrowIcon } from './ManualIcons'

const CREW_DIRECTIVES = ['See the whole system', 'Reduce what you need', 'Share what you learn'] as const

export function CrewCheckSection() {
  const formId = useId()
  const [checked, setChecked] = useState<Record<string, boolean>>({})
  const [action, setAction] = useState('')
  const [logged, setLogged] = useState(false)

  const completed = CREW_CHECK_QUESTIONS.reduce(
    (total, question) => total + (checked[question.id] ? 1 : 0),
    0,
  )

  function toggleQuestion(id: string) {
    setChecked((current) => ({ ...current, [id]: !current[id] }))
    setLogged(false)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!action.trim()) return
    setLogged(true)
  }

  function clearLog() {
    setChecked({})
    setAction('')
    setLogged(false)
  }

  return (
    <section className="crew-check manual-section" id="crew-check" aria-labelledby="crew-check-title">
      <div className="crew-check__copy">
        <p className="crew-check__folio">Folio 06</p>
        <h2 className="crew-check__title" id="crew-check-title">
          The future is a design problem.
        </h2>
        <p className="crew-check__dek">
          Fuller’s wager was simple: humanity already has the knowledge to make the world work for everyone. The
          question is whether we use it in time.
        </p>

        <ul className="crew-check__directives" aria-label="Three crew directives">
          {CREW_DIRECTIVES.map((directive) => (
            <li key={directive}>
              <span className="crew-check__directive-box" aria-hidden="true" />
              {directive}
            </li>
          ))}
        </ul>
      </div>

      <form className="crew-check__form" onSubmit={handleSubmit}>
        <div className="crew-check__form-header">
          <div>
            <p className="manual-section__label">Preflight checklist</p>
            <h3>Run one decision through the manual.</h3>
          </div>
          <p className="crew-check__progress-label" aria-live="polite">
            {completed} / {CREW_CHECK_QUESTIONS.length} checked
          </p>
        </div>

        <progress
          className="crew-check__progress"
          value={completed}
          max={CREW_CHECK_QUESTIONS.length}
          aria-label={`${completed} of ${CREW_CHECK_QUESTIONS.length} preflight questions checked`}
        />

        <fieldset className="crew-check__questions">
          <legend>Before you act, ask:</legend>
          {CREW_CHECK_QUESTIONS.map((question, index) => {
            const inputId = `${formId}-${question.id}`
            return (
              <div className="crew-check__question" key={question.id}>
                <input
                  id={inputId}
                  type="checkbox"
                  checked={Boolean(checked[question.id])}
                  onChange={() => toggleQuestion(question.id)}
                />
                <label htmlFor={inputId}>
                  <span className="crew-check__question-number" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span>{question.prompt}</span>
                </label>
              </div>
            )
          })}
        </fieldset>

        <div className="crew-check__action-field">
          <label htmlFor={`${formId}-action`}>One crew action I will take</label>
          <textarea
            id={`${formId}-action`}
            value={action}
            onChange={(event) => {
              setAction(event.target.value)
              setLogged(false)
            }}
            placeholder="Write one specific action you can test this week."
            rows={3}
            required
          />
        </div>

        <div className="crew-check__actions">
          <button className="crew-check__submit" type="submit" disabled={!action.trim()}>
            <span>Take one crew action</span>
            <ArrowIcon className="crew-check__submit-icon" />
          </button>
          {(completed > 0 || action) && (
            <button className="crew-check__clear" type="button" onClick={clearLog}>
              Clear log
            </button>
          )}
        </div>

        <div className="crew-check__confirmation" role="status" aria-live="polite">
          {logged ? (
            <p>
              <strong>Crew action logged.</strong> Keep it small enough to test, and large enough to teach you
              something about the whole system.
            </p>
          ) : null}
        </div>
      </form>
    </section>
  )
}
