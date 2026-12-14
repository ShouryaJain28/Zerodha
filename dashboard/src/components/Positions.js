
import React, { useState, useEffect } from "react";
import api from "../api";

const Positions = () => {
  const [allPositions, setAllPositions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let isActive = true;
    setIsLoading(true);
    setError("");
    api
      .get("/allPositions")
      .then((res) => {
        if (isActive) {
          setAllPositions(Array.isArray(res.data) ? res.data : []);
        }
      })
      .catch(() => {
        if (isActive) {
          setError("Unable to load positions. Please try again.");
        }
      })
      .finally(() => {
        if (isActive) {
          setIsLoading(false);
        }
      });

    return () => {
      isActive = false;
    };
  }, [retryCount]);

  return (
    <>
      <h3 className="title">
        Positions ({isLoading || error ? "--" : allPositions.length})
      </h3>

      {isLoading ? (
        <p className="dashboard-message" role="status">Loading positions...</p>
      ) : error ? (
        <div className="dashboard-message dashboard-error" role="alert">
          <p>{error}</p>
          <button type="button" onClick={() => setRetryCount((count) => count + 1)}>
            Retry
          </button>
        </div>
      ) : (
      <div className="order-table">
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>Avg.</th>
              <th>LTP</th>
              <th>P&L</th>
              <th>Chg.</th>
            </tr>
          </thead>

          <tbody>
            {allPositions.length === 0 ? (
              <tr>
                <td colSpan="7" className="table-empty">No open positions.</td>
              </tr>
            ) : allPositions.map((stock, index) => {
              const qty = Number(stock.qty) || 0;
              const avg = Number(stock.avg) || 0;
              const price = Number(stock.price) || 0;

              const curValue = price * qty;
              const pnl = curValue - avg * qty;

              const profClass = pnl >= 0 ? "profit" : "loss";
              const dayClass = String(stock.day || "").trim().startsWith("-") ? "loss" : "profit";

              return (
                <tr key={stock._id || index}>
                  <td>{stock.product}</td>
                  <td>{stock.name}</td>
                  <td>{qty}</td>
                  <td>{avg.toFixed(2)}</td>
                  <td>{price.toFixed(2)}</td>
                  <td className={profClass}>
                    {pnl.toFixed(2)}
                  </td>
                  <td className={dayClass}>{stock.day}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      )}
    </>
  );
};

export default Positions;
