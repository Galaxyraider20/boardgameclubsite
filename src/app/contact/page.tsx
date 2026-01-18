export default function ContactPage() {
  return (
    <div className="container">
      <section className="hero">
        <div className="hero-card fade-up">
          <p className="eyebrow">Contact Us</p>
          <h1>Let us know what you want to play.</h1>
          <p>
            The Board Games Club is run by students and alumni volunteers. Reach
            out for accessibility requests, event collaborations, or game
            recommendations.
          </p>
          <div className="section">
            <h3>Club details</h3>
            <div className="feature-list">
              <p className="muted">Email: boardgamesclub@asu.edu</p>
              <p className="muted">Discord: discord.gg/boardgames-asu</p>
              <p className="muted">Meetings: Mondays at 6:30 PM</p>
              <p className="muted">Location: Social Sciences Building, Room XXX</p>
            </div>
          </div>
        </div>
        <div className="hero-card fade-up delay-2">
          <p className="eyebrow">Send a note</p>
          <h2>We reply within two days.</h2>
          <form className="form">
            <input
              className="input"
              type="text"
              name="name"
              placeholder="Your name"
              aria-label="Your name"
            />
            <input
              className="input"
              type="email"
              name="email"
              placeholder="Email address"
              aria-label="Email address"
            />
            <textarea
              className="textarea"
              name="message"
              placeholder="Tell us what you are looking for..."
              aria-label="Message"
            />
            <button className="button primary" type="submit">
              Send message
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
