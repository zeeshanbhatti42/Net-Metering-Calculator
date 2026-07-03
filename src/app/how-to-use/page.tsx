const steps = [
  { n: 1, text: 'Enter your Previous Balance (OP/PK), electricity rates, fixed charges, and arrears (if any).' },
  { n: 2, text: 'Enter the Previous and Present meter readings for Import (IMP) and Export (EXP).' },
  { n: 3, text: 'Click the "Calculate Bill" button to generate your net metering bill instantly.' },
  { n: 4, text: 'Review the calculated results and verify all values.' },
  { n: 5, text: 'Select the Month/Year and click "Save Bill" to store your monthly record for future reference.' },
]

export default function HowToUse() {
  return (
    <main id="main-content" className="container">

      <div className="subPageHeader">
        <h1>📖 How to Use</h1>
        <p>Follow these simple steps to calculate your net metering bill.</p>
      </div>

      <section className="card" aria-label="Step by step guide">
        <div className="howtoGrid">
          {steps.map(({ n, text }) => (
            <div key={n} className={`howtoStep${n === 5 ? ' howtoStepLast' : ''}`}>
              <span className="howtoNum" aria-hidden="true">{n}</span>
              <div>
                <strong>Step {n}</strong>
                <p>{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </main>
  )
}
