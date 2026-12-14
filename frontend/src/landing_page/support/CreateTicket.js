import React from "react";

const categories = [
  {
    title: "Account opening",
    icon: "fa-user-plus",
    description: "Open an account and get started",
    topics: [
      "Open an account online",
      "Track account opening",
      "Activate a segment",
      "F&O activation (Futures and Options)",
      "NRI account opening",
      "Account opening documents",
    ],
  },
  {
    title: "Your Zerodha account",
    icon: "fa-id-card-o",
    description: "Profile, security, and account settings",
    topics: [
      "Update your profile",
      "Reset your password",
      "Enable two-factor authentication",
      "Close or transfer your account",
      "Change your registered details",
    ],
  },
  {
    title: "Kite",
    icon: "fa-line-chart",
    description: "Trading, orders, and the Kite platform",
    topics: [
      "Kite user manual",
      "Place an order on Kite",
      "Understand order types",
      "Intraday margins",
      "Kite login and access issues",
    ],
  },
  {
    title: "Funds",
    icon: "fa-inr",
    description: "Add, withdraw, and manage funds",
    topics: [
      "Add funds to your account",
      "Withdraw funds",
      "Understand fund settlement",
      "Supported payment methods",
      "View your ledger",
    ],
  },
  {
    title: "Console",
    icon: "fa-bar-chart",
    description: "Reports, statements, and portfolio",
    topics: [
      "View reports on Console",
      "Download a tax profit and loss report",
      "Understand holdings",
      "Track corporate actions",
      "View your account statements",
    ],
  },
  {
    title: "Coin",
    icon: "fa-pie-chart",
    description: "Invest in direct mutual funds",
    topics: [
      "Get started with Coin",
      "Place a mutual fund order",
      "Set up a SIP",
      "Track mutual fund investments",
      "Withdraw from a mutual fund",
    ],
  },
];

function CreateTicket({ searchTerm }) {
  const normalizedSearch = searchTerm.trim().toLocaleLowerCase();
  const visibleCategories = normalizedSearch
    ? categories
        .map((category) => ({
          ...category,
          topics:
            category.title.toLocaleLowerCase().includes(normalizedSearch) ||
            category.description.toLocaleLowerCase().includes(normalizedSearch)
              ? category.topics
              : category.topics.filter((topic) =>
                  topic.toLocaleLowerCase().includes(normalizedSearch)
                ),
        }))
        .filter((category) => category.topics.length > 0)
    : categories;

  return (
    <section className="support-topics" id="supportTopics">
      <div className="support-topics__inner">
        <div className="support-section-heading">
          <div>
            <p className="support-section-eyebrow">HELP CENTRE</p>
            <h2>{normalizedSearch ? "Search results" : "Browse by topic"}</h2>
            <p>
              {normalizedSearch
                ? `Showing help topics matching “${searchTerm.trim()}”.`
                : "Explore step-by-step guides for the products and services you use."}
            </p>
          </div>
          {!normalizedSearch && (
            <span className="support-topic-count">6 help categories</span>
          )}
        </div>

        {visibleCategories.length > 0 ? (
          <div className="support-category-grid">
            {visibleCategories.map((category) => (
              <article className="support-category" key={category.title}>
                <div className="support-category__heading">
                  <span className="support-category__icon" aria-hidden="true">
                    <i className={`fa ${category.icon}`}></i>
                  </span>
                  <div>
                    <h3>{category.title}</h3>
                    <p>{category.description}</p>
                  </div>
                </div>
                <ul>
                  {category.topics.map((topic) => (
                    <li key={topic}>
                      <a href="#supportSearch">{topic}</a>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        ) : (
          <div className="support-empty-state">
            <span className="support-empty-state__icon" aria-hidden="true">
              <i className="fa fa-search"></i>
            </span>
            <h3>No matching topics yet</h3>
            <p>
              Try a different keyword, or browse all six help categories by
              clearing your search.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default CreateTicket;
