import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import api from "../api";

import GeneralContext from "./GeneralContext";
import "./BuyActionWindow.css";

const SellActionWindow = ({ uid }) => {
  const { closeSellWindow, notifyOrderSaved } = useContext(GeneralContext);

  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(0.0);

  const handleSellClick = async () => {
    if (Number(stockQuantity) < 1 || Number(stockPrice) <= 0) {
      alert("Enter a quantity of at least 1 and a price greater than 0.");
      return;
    }

    try {
      await api.post("/newOrder", {
        name: uid,
        qty: Number(stockQuantity),
        price: Number(stockPrice),
        mode: "SELL",
      });

      alert("Order saved successfully!");
      notifyOrderSaved();
      closeSellWindow();
    } catch (error) {
      alert(error.response?.data?.error || "Unable to save order.");
    }
  };

  const handleCancelClick = () => {
    closeSellWindow();
  };

  return (
    <div className="container" id="sell-window" draggable="true">
      <div className="regular-order">
        <div className="inputs">
          <fieldset>
            <legend>Qty.</legend>
            <input
              type="number"
              name="sell-qty"
              id="sell-qty"
              min="1"
              onChange={(e) => setStockQuantity(e.target.value)}
              value={stockQuantity}
            />
          </fieldset>

          <fieldset>
            <legend>Price</legend>
            <input
              type="number"
              name="sell-price"
              id="sell-price"
              min="0"
              step="0.05"
              onChange={(e) => setStockPrice(e.target.value)}
              value={stockPrice}
            />
          </fieldset>
        </div>
      </div>

      <div className="buttons">
        <span>Margin required ₹140.65</span>

        <div>
          <Link
            to="#"
            className="btn btn-red"
            onClick={(e) => {
              e.preventDefault();
              handleSellClick();
            }}
          >
            Sell
          </Link>

          <Link
            to="#"
            className="btn btn-grey"
            onClick={(e) => {
              e.preventDefault();
              handleCancelClick();
            }}
          >
            Cancel
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SellActionWindow;
