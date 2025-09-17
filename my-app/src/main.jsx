import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx"; // ⚠️ bien vérifier l'extension .jsx

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
