import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import Dashboard from "./components/Dashboard";
import { getAllAlerts } from "./utils/idb";

function App() {
  const [history, setHistory] = useState([]);

  // Load alerts from IndexedDB on app startup
  useEffect(() => {
    async function loadAlerts() {
      const alerts = await getAllAlerts();
      // Sort by newest first
      setHistory(alerts.reverse());
    }
    loadAlerts();
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center p-6">
      <Header />
      <Dashboard initialHistory={history} />
    </div>
  );
}

export default App;
