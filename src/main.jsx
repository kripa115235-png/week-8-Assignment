import React from "react";
import ReactDOM from "react-dom/client";

// Import the main application component.
import App from "./App";

// Import the application's styling.
import "./index.css";

// Render the React application inside the HTML root element.
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);