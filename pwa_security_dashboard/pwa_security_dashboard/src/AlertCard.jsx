import React, { useEffect } from "react";

const AlertCard = ({ type, timestamp, color, onRemove }) => {
  // Auto-remove alert after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => onRemove(), 5000);
    return () => clearTimeout(timer);
  }, [onRemove]);

  return (
    <div className={`px-4 py-2 rounded-lg shadow-md text-white ${color} animate-slide-in`}>
      <p className="font-semibold">{type} Attack Detected!</p>
      <p className="text-sm">{timestamp}</p>
    </div>
  );
};

export default AlertCard;
