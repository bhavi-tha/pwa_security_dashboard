import React from "react";

const AlertLog = ({ history }) => {
  return (
    <div className="w-full max-w-md bg-gray-800 p-4 rounded-lg mt-4">
      <h2 className="text-xl font-semibold mb-2">Alert History</h2>
      <ul className="space-y-2 max-h-64 overflow-y-auto">
        {history.map((entry, index) => (
          <li key={index} className="px-3 py-1 rounded bg-gray-700">
            [{entry.timestamp}] {entry.type} Attack
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AlertLog;
