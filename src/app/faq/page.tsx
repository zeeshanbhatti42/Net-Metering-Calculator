const faqs = [
  {
    q: 'What is net metering?',
    a: 'Net metering is a billing arrangement where solar panel owners can feed excess electricity back to the grid. The exported units offset your import charges, reducing what you owe each month.',
  },
  {
    q: 'What is the difference between IMP and EXP units?',
    a: 'IMP (Import) units are the electricity you consume from the grid. EXP (Export) units are the excess solar electricity you feed back to the grid.',
  },
  {
    q: 'What is the difference between OP and PK?',
    a: 'OP stands for Off-Peak hours — the lower tariff period. PK stands for Peak hours — the higher tariff period, typically 6 PM to 10 PM.',
  },
  {
    q: 'How is the final bill calculated?',
    a: 'The calculator offsets your export credits (EXP units × Export Rate) against your peak import charges (PK units × Peak Rate), then adds fixed charges and arrears to arrive at the Final Bill.',
  },
  {
    q: 'What if my final bill is negative?',
    a: 'A negative final bill means you have a credit balance that carries forward to next month. You do not pay anything — the credit accumulates.',
  },
  {
    q: 'What are fixed charges?',
    a: 'Fixed charges are monthly service fees levied by the DISCO regardless of how many units you consume or export.',
  },
  {
    q: 'What are arrears?',
    a: 'Arrears are outstanding dues from a previous bill (+) or advance payments (−) carried forward to the current bill cycle.',
  },
  {
    q: 'Does the calculator save my data?',
    a: 'Bill history is saved in your browser session. It resets if you refresh the page. We recommend using the Save Bill feature to note your records manually, or printing a PDF copy.',
  },
]

export default function FAQ() {
  return (
    <main id="main-content" className="container">

      <div className="subPageHeader">
        <h1>❓ Frequently Asked Questions</h1>
        <p>Answers to common questions about net metering and this calculator.</p>
      </div>

      <section className="card" aria-label="Frequently asked questions">
        <div className="faqList">
          {faqs.map(({ q, a }, i) => (
            <div key={i} className="faqItem">
              <p className="faqQ">
                <span className="faqNum">{i + 1}</span>
                {q}
              </p>
              <p className="faqA">{a}</p>
            </div>
          ))}
        </div>
      </section>

    </main>
  )
}
