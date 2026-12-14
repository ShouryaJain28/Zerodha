import React, { useState } from "react";

import BuyActionWindow from "./BuyActionWindow";
import SellActionWindow from "./SellActionWindow";

const GeneralContext = React.createContext({
  openBuyWindow: (uid) => {},
  closeBuyWindow: () => {},
  openSellWindow: (uid) => {},
  closeSellWindow: () => {},
  notifyOrderSaved: () => {},
  orderVersion: 0,
});

export const GeneralContextProvider = (props) => {
  const [actionWindow, setActionWindow] = useState(null);
  const [selectedStockUID, setSelectedStockUID] = useState("");
  const [orderVersion, setOrderVersion] = useState(0);

  const handleOpenBuyWindow = (uid) => {
    setActionWindow("buy");
    setSelectedStockUID(uid);
  };

  const handleOpenSellWindow = (uid) => {
    setActionWindow("sell");
    setSelectedStockUID(uid);
  };

  const handleCloseWindow = () => {
    setActionWindow(null);
    setSelectedStockUID("");
  };

  const handleOrderSaved = () => {
    setOrderVersion((version) => version + 1);
  };

  return (
    <GeneralContext.Provider
      value={{
        openBuyWindow: handleOpenBuyWindow,
        closeBuyWindow: handleCloseWindow,
        openSellWindow: handleOpenSellWindow,
        closeSellWindow: handleCloseWindow,
        notifyOrderSaved: handleOrderSaved,
        orderVersion,
      }}
    >
      {props.children}
      {actionWindow === "buy" && <BuyActionWindow uid={selectedStockUID} />}
      {actionWindow === "sell" && <SellActionWindow uid={selectedStockUID} />}
    </GeneralContext.Provider>
  );
};

export default GeneralContext;
