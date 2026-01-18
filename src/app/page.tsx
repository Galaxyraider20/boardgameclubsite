import Link from "next/link";

export default function Home() {
  return (
    <div className="container">
      <section className="hero">
        <div className="hero-card fade-up">
          <p className="eyebrow">Mondays, Weekly</p>
          <h1>Pick a game, find a table, play together.</h1>
          <p>
            The Board Games Club is a drop-in night where you can grab any game
            and meet others who want to play. From quick party hits to longer
            strategy sessions, there is always a table forming.
          </p>
          <div className="cta-row">
            <Link className="button primary" href="/games">
              Explore the library
            </Link>
            <a
              className="button discord"
              href="https://discord.gg/boardgames-asu"
              target="_blank"
              rel="noreferrer"
            >
              Join the Discord
            </a>
            <Link className="button secondary" href="/contact">
              Contact the organizers
            </Link>
          </div>
        </div>
        <div className="hero-card float fade-up delay-2">
          <p className="eyebrow">Where to find us</p>
          <h2>Social Sciences Building, Room XXX</h2>
          <p>
            Mondays at 6:30 PM. Show up, browse the shelves, and join any open
            table. Hosts help with rules and matchmaking.
          </p>
          <div className="grid">
            <div className="card">
              <span className="tag">Start here</span>
              <h3>Pick a game</h3>
              <p className="muted">
                Choose from every genre: party, co-op, strategy, and quick
                fillers.
              </p>
            </div>
            <div className="card">
              <span className="tag">Find a group</span>
              <h3>Join a table</h3>
              <p className="muted">
                There are always players looking for a fourth or a fifth.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="list-head">
          <div>
            <p className="eyebrow">The vibe</p>
            <h2>Choose your pace, your people, your genre.</h2>
          </div>
          <Link className="button secondary" href="/games">
            View full game list
          </Link>
        </div>
        <div className="grid">
          <div className="card fade-up delay-1">
            <h3>Every type of game</h3>
            <p>
              Party games, cozy co-ops, head-to-head strategy, and longer
              adventures all live on the shelf.
            </p>
          </div>
          <div className="card fade-up delay-2">
            <h3>Table matchmaking</h3>
            <p>
              Hosts help you find a group, teach rules, and keep tables moving.
            </p>
          </div>
          <div className="card fade-up delay-3">
            <h3>Drop in any time</h3>
            <p>
              Come for one quick round or stay for a full-length game night.
            </p>
          </div>
        </div>
      </section>

      <section className="section hero-card">
        <p className="eyebrow">How it works</p>
        <div className="feature-list">
          <div>
            <h3>Browse the shelves</h3>
            <p>
              Pick something that fits your mood, or ask for a recommendation.
            </p>
          </div>
          <div>
            <h3>Find players fast</h3>
            <p>
              Add your name to an open table list or join a table in progress.
            </p>
          </div>
          <div>
            <h3>Keep the night going</h3>
            <p>
              Switch games as you like and meet new groups throughout the night.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
