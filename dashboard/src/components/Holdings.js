import React, { useState, useEffect } from "react";
import api from "../api";
import { VerticalGraph } from "./VerticalGraph";

// import { holdings } from "../data/data";

const Holdings = () => {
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
          setError("Unable to load holdings. Please try again.");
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

  const labels = allHoldings.map((holding) => holding.name);
  const totals = allHoldings.reduce(
    (result, holding) => {
      const quantity = Number(holding.qty) || 0;
      result.investment += (Number(holding.avg) || 0) * quantity;
      result.currentValue += (Number(holding.price) || 0) * quantity;
      return result;
    },
    { investment: 0, currentValue: 0 }
  );
  const profitLoss = totals.currentValue - totals.investment;
  const profitLossPercent = totals.investment
    ? (profitLoss / totals.investment) * 100
    : 0;
  const formatCurrency = (value) =>
    `₹${value.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const holdingsValue = (value) =>
    isLoading || error ? "--" : formatCurrency(value);

  const data = {
    labels,
    datasets: [
      {
        label: "Stock Price",
        data: allHoldings.map((stock) => Number(stock.price) || 0),
        backgroundColor: "rgba(255, 99, 132, 0.5)",
      },
    ],
  };

  // export const data = {
  //   labels,
  //   datasets: [
  // {
  //   label: 'Dataset 1',
  //   data: labels.map(() => faker.datatype.number({ min: 0, max: 1000 })),
  //   backgroundColor: 'rgba(255, 99, 132, 0.5)',
  // },
  //     {
  //       label: 'Dataset 2',
  //       data: labels.map(() => faker.datatype.number({ min: 0, max: 1000 })),
  //       backgroundColor: 'rgba(53, 162, 235, 0.5)',
  //     },
  //   ],
  // };

  return (
    <>
      <h3 className="title">
        Holdings ({isLoading || error ? "--" : allHoldings.length})
      </h3>

      {isLoading ? (
        <p className="dashboard-message" role="status">Loading holdings...</p>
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
              <th>Instrument</th>
              <th>Qty.</th>
              <th>Avg. cost</th>
              <th>LTP</th>
              <th>Cur. val</th>
              <th>P&L</th>
              <th>Net chg.</th>
              <th>Day chg.</th>
            </tr>
          </thead>
          <tbody>
            {allHoldings.length === 0 ? (
              <tr>
                <td colSpan="8" className="table-empty">No holdings to show.</td>
              </tr>
            ) : allHoldings.map((stock, index) => {
            const quantity = Number(stock.qty) || 0;
            const average = Number(stock.avg) || 0;
            const price = Number(stock.price) || 0;
            const curValue = price * quantity;
            const isProfit = curValue - average * quantity >= 0.0;
            const profClass = isProfit ? "profit" : "loss";
            const dayClass = String(stock.day || "").trim().startsWith("-") ? "loss" : "profit";

            return (
              <tr key={stock._id || index}>
                <td>{stock.name}</td>
                <td>{quantity}</td>
                <td>{average.toFixed(2)}</td>
                <td>{price.toFixed(2)}</td>
                <td>{curValue.toFixed(2)}</td>
                <td className={profClass}>
                  {(curValue - average * quantity).toFixed(2)}
                </td>
                <td className={String(stock.net || "").trim().startsWith("-") ? "loss" : "profit"}>{stock.net}</td>
                <td className={dayClass}>{stock.day}</td>
              </tr>
            );
            })}
          </tbody>
        </table>
      </div>
      )}

      <div className="row">
        <div className="col">
          <h5>{holdingsValue(totals.investment)}</h5>
          <p>Total investment</p>
        </div>
        <div className="col">
          <h5>{holdingsValue(totals.currentValue)}</h5>
          <p>Current value</p>
        </div>
        <div className="col">
          <h5 className={profitLoss >= 0 ? "profit" : "loss"}>
            {isLoading || error
              ? "--"
              : `${formatCurrency(profitLoss)} (${profitLossPercent.toFixed(2)}%)`}
          </h5>
          <p>P&L</p>
        </div>
      </div>
      {!isLoading && !error && allHoldings.length > 0 && (
        <VerticalGraph data={data} />
      )}
    </>
  );
};

export default Holdings;
