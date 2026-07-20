import { SITUATION_INVENTORY } from '../content/principles'
import { InventoryIcon } from './ManualIcons'

export function SituationSection() {
  return (
    <section className="situation manual-section" id="situation" aria-labelledby="situation-title">
      <header className="situation__header manual-section__header">
        <div className="manual-section__folio" aria-hidden="true">
          <span className="manual-section__folio-label">Chapter</span>
          <span className="manual-section__folio-number">02</span>
        </div>
        <div className="situation__heading-block">
          <p className="manual-section__label">Situation report</p>
          <h2 className="situation__title" id="situation-title">
            We arrived without a manual.
          </h2>
        </div>
        <div className="situation__signal" aria-hidden="true">
          <span className="situation__signal-orbit" />
          <span className="situation__signal-core" />
        </div>
      </header>

      <div className="situation__body manual-section__body">
        <div className="situation__statement">
          <p className="situation__lead">
            Earth is a closed system in materials, open to the energy of the sun.
          </p>
          <span className="situation__rule" aria-hidden="true" />
          <p className="situation__follow-up">
            Its resources are finite.
            <br />
            Our capacity to learn is not.
          </p>
        </div>

        <div
          className="situation__vessel"
          role="img"
          aria-label="A diagram of one finite vessel shared by an interconnected crew"
        >
          <div className="situation__vessel-sphere" aria-hidden="true">
            <span className="situation__vessel-line situation__vessel-line--one" />
            <span className="situation__vessel-line situation__vessel-line--two" />
            <span className="situation__vessel-line situation__vessel-line--three" />
            <span className="situation__vessel-capsule" />
          </div>
          <p className="situation__vessel-caption">One vessel. No resupply. All crew.</p>
        </div>

        <dl className="situation__inventory" aria-label="Spaceship Earth system inventory">
          {SITUATION_INVENTORY.map((item) => (
            <div className="situation__inventory-item" key={item.id}>
              <dt className="situation__inventory-label">
                <span className="situation__inventory-icon-wrap" aria-hidden="true">
                  <InventoryIcon className="situation__inventory-icon" kind={item.id} />
                </span>
                <span>{item.label}</span>
              </dt>
              <dd className="situation__inventory-status">/ {item.status}</dd>
              <dd className="situation__inventory-detail">{item.detail}</dd>
            </div>
          ))}
        </dl>
      </div>

      <footer className="situation__footer manual-section__footer">
        <span>Read the whole system</span>
        <span aria-hidden="true">SE–002</span>
        <span>Spaceship Earth / Operating Manual</span>
      </footer>
    </section>
  )
}
