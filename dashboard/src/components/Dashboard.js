import React, { useState } from "react";
import { Route, Routes } from "react-router-dom";

import Apps from "./Apps";
import Funds from "./Funds";
import Holdings from "./Holdings";

import Orders from "./Orders";
import Positions from "./Positions";
import Summary from "./Summary";
import WatchList from "./WatchList";
import { GeneralContextProvider } from "./GeneralContext";

const Dashboard = () => {
  const [isWatchlistOpen, setIsWatchlistOpen] = useState(false);

  return (
    <div className={`dashboard-container${isWatchlistOpen ? " watchlist-open" : ""}`}>
      <button
        className="watchlist-toggle"
        type="button"
        aria-expanded={isWatchlistOpen}
        onClick={() => setIsWatchlistOpen((isOpen) => !isOpen)}
      >
        {isWatchlistOpen ? "Hide watchlist" : "Show watchlist"}
      </button>
      <GeneralContextProvider>
        <WatchList />
        <div className="content">
          <Routes>
            <Route exact path="/" element={<Summary />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/holdings" element={<Holdings />} />
            <Route path="/positions" element={<Positions />} />
            <Route path="/funds" element={<Funds />} />
            <Route path="/apps" element={<Apps />} />
          </Routes>
        </div>
      </GeneralContextProvider>
    </div>
  );
};

export default Dashboard;
