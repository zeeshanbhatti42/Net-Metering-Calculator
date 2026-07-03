export default function About() {
  return (
    <main id="main-content" className="container">

      <div className="subPageHeader">
        <h1>ℹ️ About</h1>
        <p>Learn what Net Metering Calculator Pro does and how it can help you.</p>
      </div>

      <section className="card" aria-label="About the calculator">
        <p className="aboutDesc">
          <strong>Net Metering Calculator Pro</strong> is a smart, free tool for solar energy users
          to calculate monthly net metering bills based on import and export meter readings.
          Designed for personal use — fast, accurate, and easy to understand.
        </p>

        <div className="aboutFeatures">
          <div className="aboutFeature">
            <span className="aboutIcon">⚡</span>
            <div>
              <strong>Import / Export Tracking</strong>
              <p>Tracks Off-Peak and Peak units separately for both grid import (IMP) and solar export (EXP), matching the dual-register net metering format used by DISCOs.</p>
            </div>
          </div>
          <div className="aboutFeature">
            <span className="aboutIcon">🧮</span>
            <div>
              <strong>Accurate Net Bill Calculation</strong>
              <p>Computes Net Electricity Charges and Final Bill by offsetting export credits against import charges, fixed costs, and arrears.</p>
            </div>
          </div>
          <div className="aboutFeature">
            <span className="aboutIcon">📚</span>
            <div>
              <strong>Monthly Bill History</strong>
              <p>Save and review monthly records in one place to track your solar performance and savings over time.</p>
            </div>
          </div>
          <div className="aboutFeature">
            <span className="aboutIcon">🖨️</span>
            <div>
              <strong>Print &amp; Share</strong>
              <p>Export your bill as a PDF or share it instantly via WhatsApp and SMS with a single tap.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="card infoCard" aria-label="Version information">
        <h2>ℹ️ Calculator Information</h2>
        <div className="infoGrid">
          <div className="infoItem">
            <span className="infoIcon">🏷️</span>
            <span className="infoLabel">Version</span>
            <span className="infoValue">v1.0</span>
          </div>
          <div className="infoItem">
            <span className="infoIcon">📅</span>
            <span className="infoLabel">Last Updated</span>
            <span className="infoValue">July 2026</span>
          </div>
        </div>
      </section>

    </main>
  )
}
