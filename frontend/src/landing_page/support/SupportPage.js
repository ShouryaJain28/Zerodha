import React from "react";

import Hero from "./Hero";
import CreateTicket from "./CreateTicket";
import "./SupportPage.css";

function SupportPage() {
  const [searchTerm, setSearchTerm] = React.useState("");

  return (
    <main className="support-page">
      <Hero searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      <CreateTicket searchTerm={searchTerm} />
    </main>
  );
}

export default SupportPage;
