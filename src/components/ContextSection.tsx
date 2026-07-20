const CREW_PRACTICES = [
  { number: '01', label: 'Think globally', description: 'Trace the whole system before choosing where to act.' },
  { number: '02', label: 'Act locally', description: 'Turn a planetary idea into a testable move close to hand.' },
  { number: '03', label: 'Design intentionally', description: 'Make resource use, consequences, and beneficiaries visible.' },
  { number: '04', label: 'Share abundantly', description: 'Knowledge grows more useful as more crew members can use it.' },
  { number: '05', label: 'Respect all life', description: 'Treat the biosphere as life-support equipment, not scenery.' },
] as const

export function ContextSection() {
  return (
    <section className="context manual-section" id="context" aria-labelledby="context-title">
      <header className="context__header manual-section__header">
        <p className="manual-section__label">Section A / The vessel</p>
        <p className="context__edition">1969 edition</p>
        <h2 className="context__title" id="context-title">
          Spaceship
          <br />
          Earth<span aria-hidden="true">.</span>
        </h2>
        <p className="context__subtitle">An operating manual</p>
      </header>

      <div className="context__body manual-section__body">
        <div className="context__introduction">
          <p className="context__dek">
            An introduction to Buckminster Fuller’s ideas through his vision of a finite planet in common.
          </p>
          <p className="context__crew-call">This manual is for every crew member.</p>
          <p>
            In <cite>Operating Manual for Spaceship Earth</cite>, Fuller asks us to imagine humanity as the crew of a
            small, richly supplied vessel. No instruction book arrived with it. Its success depends on how well we
            learn to understand, maintain, and redesign its systems—together.
          </p>
          <p>
            The spaceship is not an escape fantasy. It is a boundary: one atmosphere, one material inventory, one
            interdependent crew. Fuller’s wager was that growing know-how could let finite resources support a good
            life for everyone, if design replaced waste and cooperation replaced manufactured scarcity.
          </p>
        </div>

        <figure className="context__systems-map">
          <div className="context__orbit" aria-hidden="true">
            <span className="context__orbit-core">SE</span>
            <span className="context__orbit-node context__orbit-node--climate">Climate</span>
            <span className="context__orbit-node context__orbit-node--water">Water</span>
            <span className="context__orbit-node context__orbit-node--energy">Energy</span>
            <span className="context__orbit-node context__orbit-node--food">Food</span>
            <span className="context__orbit-node context__orbit-node--culture">Culture</span>
            <span className="context__orbit-node context__orbit-node--governance">Governance</span>
          </div>
          <figcaption>Systems include climate, water, energy, shelter, food, information, culture, and governance.</figcaption>
        </figure>

        <blockquote className="context__quote">
          <p>“We are called to be architects of the future, not its victims.”</p>
          <footer>— R. Buckminster Fuller</footer>
        </blockquote>
      </div>

      <ol className="context__practices" aria-label="Five crew practices">
        {CREW_PRACTICES.map((practice) => (
          <li className="context__practice" key={practice.number}>
            <span className="context__practice-number" aria-hidden="true">{practice.number}</span>
            <strong>{practice.label}</strong>
            <span>{practice.description}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}
