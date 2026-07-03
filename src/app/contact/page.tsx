export default function Contact() {
  return (
    <main id="main-content" className="container">

      <div className="subPageHeader">
        <h1>📬 Contact Developer</h1>
        <p>Have a question, suggestion, or feedback? Feel free to reach out.</p>
      </div>

      <section className="card" aria-label="Contact information">
        <div className="contactGrid">

          <a className="contactCard" href="mailto:zeeshanbhatti767676@gmail.com" aria-label="Send email">
            <span className="contactIcon emailIcon">✉️</span>
            <div>
              <span className="contactLabel">Email</span>
              <span className="contactValue">zeeshanbhatti767676@gmail.com</span>
            </div>
          </a>

          <a className="contactCard" href="https://wa.me/923000000000" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
            <span className="contactIcon waIcon">💬</span>
            <div>
              <span className="contactLabel">WhatsApp</span>
              <span className="contactValue">0300-0000000</span>
            </div>
          </a>

          <a className="contactCard" href="https://github.com/ZeeshanBhatti" target="_blank" rel="noopener noreferrer" aria-label="View GitHub profile">
            <span className="contactIcon githubIcon">🐙</span>
            <div>
              <span className="contactLabel">GitHub</span>
              <span className="contactValue">github.com/ZeeshanBhatti</span>
            </div>
          </a>

        </div>
      </section>

    </main>
  )
}
