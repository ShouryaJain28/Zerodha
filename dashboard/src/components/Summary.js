import React, { useEffect, useState } from "react";
import api from "../api";

const Summary = () => {
  const [allHoldings, setAllHoldings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let isActive = true;
    setIsLoading(true);
    setError("");

    api
      .get("/allHoldings")
      .then((res) => {
        if (isActive) {
          setAllHoldings(Array.isArray(res.data) ? res.data : []);
        }
      })
      .catch(() => {
        if (isActive) {
          setError("Unable to load holdings.");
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

  const investment = allHoldings.reduce(
    (total, holding) =>
      total + (Number(holding.avg) || 0) * (Number(holding.qty) || 0),
    0
  );
  const currentValue = allHoldings.reduce(
    (total, holding) =>
      total + (Number(holding.price) || 0) * (Number(holding.qty) || 0),
    0
  );
  const profitLoss = currentValue - investment;
  const profitLossPercent = investment ? (profitLoss / investment) * 100 : 0;
  const formatCurrency = (value) =>
    `₹${value.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const holdingsValue = (value) =>
    isLoading || error ? "--" : formatCurrency(value);

  return (
    <>
      <div className="username">
        <h6>Hi, User!</h6>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Equity</p>
        </span>

        <div className="data">
          <div className="first">
            <h3>3.74k</h3>
            <p>Margin available</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Margins used <span>0</span>{" "}
            </p>
            <p>
              Opening balance <span>3.74k</span>{" "}
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Holdings ({isLoading || error ? "--" : allHoldings.length})</p>
        </span>
        {error && (
          <div className="dashboard-message dashboard-error" role="alert">
            <p>{error}</p>
            <button type="button" onClick={() => setRetryCount((count) => count + 1)}>
              Retry
            </button>
          </div>
        )}

        <div className="data">
          <div className="first">
            <h3 className={profitLoss >= 0 ? "profit" : "loss"}>
              {holdingsValue(profitLoss)}{" "}
              {!isLoading && !error && (
                <small className={profitLoss >= 0 ? "profit" : "loss"}>
                  {profitLossPercent >= 0 ? "+" : ""}
                  {profitLossPercent.toFixed(2)}%
                </small>
              )}
            </h3>
            <p>P&L</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Current Value <span>{holdingsValue(currentValue)}</span>{" "}
            </p>
            <p>
              Investment <span>{holdingsValue(investment)}</span>{" "}
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>
    </>
  );
};

export default Summary;
