import React, { useState, useEffect } from "react";
import AlertCard from "./AlertCard";
import AlertLog from "./AlertLog";

const attacksList = [
  { type: "Virus", color: "bg-red-600" },
  { type: "Ransomware", color: "bg-yellow-500" },
  { type: "DDoS", color: "bg-blue-500" }
];

const Dashboard = () => {
  const [alerts, setAlerts] = useState([]);
  const [history, setHistory] = useState(
    JSON.parse(localStorage.getItem("alertHistory")) || []
  );

  useEffect(() => {
    localStorage.setItem("alertHistory", JSON.stringify(history));
  }, [history]);

  const simulateAttack = () => {
    const attack = attacksList[Math.floor(Math.random() * attacksList.length)];
    const timestamp = new Date().toLocaleTimeString();
    const newAlert = { ...attack, timestamp };

    setAlerts(prev => [newAlert, ...prev]);
    setHistory(prev => [newAlert, ...prev].slice(0, 50));

    // Push Notification
    if (Notification.permission === "granted") {
      new Notification(`${attack.type} Attack Detected!`, {
        body: `A new ${attack.type} threat was detected.`,
        icon: "/icon-192.png"
      });
    } else if (Notification.permission !== "denied") {
      Notification.requestPermission();
    }
  };

  const removeAlert = alertToRemove => {
    setAlerts(prev => prev.filter(alert => alert !== alertToRemove));
  };

  return (
    <div className="flex flex-col items-center">
      <button
        onClick={simulateAttack}
        className="bg-red-600 hover:bg-red-700 px-6 py-2 rounded-lg font-semibold mb-6"
      >
        Simulate Attack
      </button>

      <div className="w-full max-w-md flex flex-col space-y-3 mb-6">
        {alerts.map((alert, index) => (
          <AlertCard
            key={index}
            type={alert.type}
            timestamp={alert.timestamp}
            color={alert.color}
            onRemove={() => removeAlert(alert)}
          />
        ))}
      </div>

      <AlertLog history={history} />
    </div>
  );
};

export default Dashboard;
