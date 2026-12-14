
import React from "react";

function Hero({ searchTerm, onSearchChange }) {
  const popularSearches = [
    "Account opening",
    "F&O activation",
    "Add funds",
    "Trading on Kite",
  ];

  return (
    <section className="support-hero">
      <div className="support-hero__inner">
        <div className="support-hero__topline">
          <span className="support-eyebrow">ZERODHA SUPPORT</span>
          <a className="support-track-link" href="#supportTopics">
            Browse help topics <span aria-hidden="true">↓</span>
          </a>
        </div>

        <div className="support-hero__content">
          <div className="support-hero__copy">
            <p className="support-kicker">How can we help?</p>
            <h1>Find answers. Get back to what matters.</h1>
            <p className="support-hero__description">
              Search our help centre or explore topics to find the support you
              need.
            </p>

            <form
              className="support-search"
              role="search"
              onSubmit={(event) => event.preventDefault()}
            >
              <i className="fa fa-search" aria-hidden="true"></i>
              <input
                id="supportSearch"
                type="search"
                value={searchTerm}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder="Try “How do I activate F&O?”"
                aria-label="Search help topics"
              />
              {searchTerm && (
                <button
                  type="button"
                  className="support-search__clear"
                  onClick={() => onSearchChange("")}
                  aria-label="Clear search"
                >
                  Clear
                </button>
              )}
            </form>

            <div className="support-popular">
              <span>Popular:</span>
              {popularSearches.map((search) => (
                <button
                  type="button"
                  key={search}
                  onClick={() => onSearchChange(search)}
                >
                  {search}
                </button>
              ))}
            </div>
          </div>

          <aside className="support-featured" aria-label="Featured help">
            <div className="support-featured__label">
              <i className="fa fa-bullhorn" aria-hidden="true"></i>
              <span>IN THE SPOTLIGHT</span>
            </div>
            <h2>Need a hand with your account?</h2>
            <p>
              Find guidance on account opening, segment activation, and getting
              started with Zerodha.
            </p>
            <a href="#supportTopics">
              Explore account help <span aria-hidden="true">→</span>
            </a>
            <div className="support-featured__note">
              <span className="support-status-dot" aria-hidden="true"></span>
              Support is here when you need us
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default Hero;
