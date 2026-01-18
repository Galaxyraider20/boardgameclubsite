"use client";

import { useEffect, useMemo, useState } from "react";

const imageForGame = (seed: number, tag: string) =>
  `https://loremflickr.com/640/480/boardgame,${encodeURIComponent(tag)}?lock=${seed}`;

const clubGames = [
  {
    name: "Pandemic",
    genre: "Co-op",
    minPlayers: 2,
    maxPlayers: 4,
    timeMinutes: 45,
    image: imageForGame(1, "pandemic"),
  },
  {
    name: "Spirit Island",
    genre: "Co-op strategy",
    minPlayers: 1,
    maxPlayers: 6,
    timeMinutes: 120,
    image: imageForGame(2, "spirit-island"),
  },
  {
    name: "Betrayal at House on the Hill",
    genre: "Co-op / Party",
    minPlayers: 3,
    maxPlayers: 6,
    timeMinutes: 60,
    image: imageForGame(3, "betrayal"),
  },
  {
    name: "Deception: Murder in Hong Kong",
    genre: "Social deduction",
    minPlayers: 4,
    maxPlayers: 12,
    timeMinutes: 20,
    image: imageForGame(4, "social-deduction"),
  },
  {
    name: "Catan",
    genre: "Strategy",
    minPlayers: 2,
    maxPlayers: 4,
    timeMinutes: 60,
    image: imageForGame(5, "catan"),
  },
  {
    name: "Two Rooms and a Boom",
    genre: "Social deduction / Party",
    minPlayers: 6,
    maxPlayers: 20,
    timeMinutes: 20,
    image: imageForGame(6, "party-game"),
  },
  {
    name: "Exploding Kittens (Expansions)",
    genre: "Party card game",
    minPlayers: 2,
    maxPlayers: 10,
    timeMinutes: 15,
    image: imageForGame(7, "card-game"),
  },
  {
    name: "UNO Show 'Em No Mercy",
    genre: "Party card game",
    minPlayers: 2,
    maxPlayers: 6,
    timeMinutes: 20,
    image: imageForGame(8, "uno"),
  },
  {
    name: "Axis & Allies",
    genre: "Strategy",
    minPlayers: 2,
    maxPlayers: 5,
    timeMinutes: 180,
    image: imageForGame(9, "war-game"),
  },
  {
    name: "Castle Risk",
    genre: "Strategy",
    minPlayers: 2,
    maxPlayers: 4,
    timeMinutes: 90,
    image: imageForGame(10, "risk"),
  },
  {
    name: "King of Tokyo",
    genre: "Dice",
    minPlayers: 2,
    maxPlayers: 6,
    timeMinutes: 30,
    image: imageForGame(11, "dice-game"),
  },
  {
    name: "Snake and Ladder / Ludo",
    genre: "Chance",
    minPlayers: 2,
    maxPlayers: 4,
    timeMinutes: 30,
    image: imageForGame(12, "classic-game"),
  },
  {
    name: "Flamecraft",
    genre: "Card / City building",
    minPlayers: 2,
    maxPlayers: 5,
    timeMinutes: 60,
    image: imageForGame(13, "fantasy-boardgame"),
  },
  {
    name: "Clank!",
    genre: "Deckbuilding",
    minPlayers: 2,
    maxPlayers: 4,
    timeMinutes: 60,
    image: imageForGame(14, "deckbuilding"),
  },
  {
    name: "Happy Little Dinosaur",
    genre: "Party",
    minPlayers: 2,
    maxPlayers: 4,
    timeMinutes: 30,
    image: imageForGame(15, "party-game"),
  },
  {
    name: "Machi Koro",
    genre: "City building",
    minPlayers: 2,
    maxPlayers: 4,
    timeMinutes: 30,
    image: imageForGame(16, "city-building"),
  },
  {
    name: "Monikers",
    genre: "Party",
    minPlayers: 2,
    maxPlayers: 4,
    timeMinutes: 30,
    image: imageForGame(17, "word-game"),
  },
  {
    name: "Wavelength",
    genre: "Party",
    minPlayers: 2,
    maxPlayers: 12,
    timeMinutes: 30,
    image: imageForGame(18, "team-game"),
  },
  {
    name: "Terraforming Mars",
    genre: "Strategy",
    minPlayers: 2,
    maxPlayers: 5,
    timeMinutes: 120,
    image: imageForGame(19, "terraforming-mars"),
  },
  {
    name: "Century",
    genre: "Strategy",
    minPlayers: 2,
    maxPlayers: 5,
    timeMinutes: 45,
    image: imageForGame(20, "century"),
  },
  {
    name: "Sagrada",
    genre: "Dice",
    minPlayers: 2,
    maxPlayers: 4,
    timeMinutes: 45,
    image: imageForGame(21, "sagrada"),
  },
];

const formatPlayers = (minPlayers: number, maxPlayers: number) =>
  `${minPlayers}-${maxPlayers} players`;

const formatTime = (minutes: number) => `${minutes} min`;

export default function GamesPage() {
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [genreFilter, setGenreFilter] = useState("all");
  const [timeFilter, setTimeFilter] = useState("any");
  const [playerFilter, setPlayerFilter] = useState("any");
  const pageSize = 9;

  const filteredGames = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();
    let result = clubGames.filter((game) => {
      const matchesSearch =
        normalizedSearch.length === 0 ||
        game.name.toLowerCase().includes(normalizedSearch) ||
        game.genre.toLowerCase().includes(normalizedSearch);
      const matchesGenre =
        genreFilter === "all" ||
        game.genre.toLowerCase().includes(genreFilter);
      const matchesTime =
        timeFilter === "any" ||
        (timeFilter === "under-30" && game.timeMinutes < 30) ||
        (timeFilter === "30-60" &&
          game.timeMinutes >= 30 &&
          game.timeMinutes <= 60) ||
        (timeFilter === "60-plus" && game.timeMinutes > 60);
      const matchesPlayers =
        playerFilter === "any" ||
        (playerFilter === "1-2" &&
          game.minPlayers <= 2 &&
          game.maxPlayers >= 1) ||
        (playerFilter === "3-4" &&
          game.minPlayers <= 4 &&
          game.maxPlayers >= 3) ||
        (playerFilter === "5-plus" && game.maxPlayers >= 5);
      return matchesSearch && matchesGenre && matchesTime && matchesPlayers;
    });

    result = [...result].sort((a, b) => {
      switch (sortBy) {
        case "time":
          return a.timeMinutes - b.timeMinutes;
        case "players":
          return a.maxPlayers - b.maxPlayers;
        case "newest":
          return clubGames.indexOf(b) - clubGames.indexOf(a);
        default:
          return a.name.localeCompare(b.name);
      }
    });

    return result;
  }, [searchTerm, sortBy, genreFilter, timeFilter, playerFilter]);

  const pageCount = Math.max(1, Math.ceil(filteredGames.length / pageSize));
  const pagedGames = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredGames.slice(start, start + pageSize);
  }, [page, filteredGames]);

  useEffect(() => {
    setPage(1);
  }, [searchTerm, sortBy, genreFilter, timeFilter, playerFilter]);

  return (
    <div className="container">
      <section className="hero">
        <div className="hero-card fade-up">
          <p className="eyebrow">Games Library</p>
          <h1>Explore the club shelf.</h1>
          <p>
            Our library is a mix of quick table favorites and deep strategy
            campaigns. We label each game with the mood and the expected time so
            you can jump into the right table fast.
          </p>
          <button className="button primary" type="button">
            Request a game
          </button>
        </div>
        <div className="hero-card fade-up delay-2">
          <p className="eyebrow">Library highlights</p>
          <h2>What we are playing this month</h2>
          <div className="grid">
            <div className="card">
              <span className="tag">New arrival</span>
              <h3>Arcs</h3>
              <p className="muted">
                Space opera with a bold trick-taking twist and dramatic turns.
              </p>
            </div>
            <div className="card">
              <span className="tag">Staff pick</span>
              <h3>Heat: Pedal to the Metal</h3>
              <p className="muted">
                High-speed racing that feels tactical and easy to teach.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="list-head">
          <div>
            <p className="eyebrow">Full list</p>
            <h2>All board games</h2>
          </div>
          <span className="tag">{filteredGames.length} titles</span>
        </div>
        <div className="games-layout">
          <aside className="games-filter card">
            <h3>Filter &amp; sort</h3>
            <div className="filter-group">
              <label htmlFor="sort">Sort by</label>
              <select
                id="sort"
                className="input"
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
              >
                <option value="name">Name (A-Z)</option>
                <option value="newest">Newest added</option>
                <option value="time">Shortest time</option>
                <option value="players">Player count</option>
              </select>
            </div>
            <div className="filter-group">
              <label htmlFor="genre">Genre</label>
              <select
                id="genre"
                className="input"
                value={genreFilter}
                onChange={(event) => setGenreFilter(event.target.value)}
              >
                <option value="all">All genres</option>
                <option value="co-op">Co-op</option>
                <option value="strategy">Strategy</option>
                <option value="party">Party</option>
                <option value="social deduction">Social deduction</option>
                <option value="dice">Dice</option>
                <option value="deckbuilding">Deckbuilding</option>
                <option value="city building">City building</option>
                <option value="card">Card</option>
                <option value="chance">Chance</option>
              </select>
            </div>
            <div className="filter-group">
              <label htmlFor="time">Time</label>
              <select
                id="time"
                className="input"
                value={timeFilter}
                onChange={(event) => setTimeFilter(event.target.value)}
              >
                <option value="any">Any length</option>
                <option value="under-30">Under 30 min</option>
                <option value="30-60">30-60 min</option>
                <option value="60-plus">60+ min</option>
              </select>
            </div>
            <div className="filter-group">
              <label htmlFor="players">Players</label>
              <select
                id="players"
                className="input"
                value={playerFilter}
                onChange={(event) => setPlayerFilter(event.target.value)}
              >
                <option value="any">Any count</option>
                <option value="1-2">1-2</option>
                <option value="3-4">3-4</option>
                <option value="5-plus">5+</option>
              </select>
            </div>
          </aside>
          <div className="games-board">
            <div className="games-search">
              <input
                className="input"
                type="search"
                placeholder="Search the library..."
                aria-label="Search the library"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
              />
            </div>
            <div className="games-grid">
              {pagedGames.map((game) => (
                <article className="card game-card" key={game.name}>
                  <div
                    className="game-image"
                    style={{ backgroundImage: `url(${game.image})` }}
                    role="img"
                    aria-label={`${game.name} cover`}
                  />
                  <div className="game-content">
                    <h3>{game.name}</h3>
                    <p className="tag">{game.genre}</p>
                    <div className="game-meta">
                      <span>{formatPlayers(game.minPlayers, game.maxPlayers)}</span>
                      <span>{formatTime(game.timeMinutes)}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <div className="pagination">
              <span className="pagination-info">
                Page {page} of {pageCount}
              </span>
              <div className="pagination-buttons">
                <button
                  className="button secondary"
                  type="button"
                  onClick={() => setPage((current) => Math.max(1, current - 1))}
                  disabled={page === 1}
                >
                  Previous
                </button>
                <button
                  className="button secondary"
                  type="button"
                  onClick={() =>
                    setPage((current) => Math.min(pageCount, current + 1))
                  }
                  disabled={page === pageCount}
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
