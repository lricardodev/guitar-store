import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.js";
import { Analytics } from "@vercel/analytics/react";
import "./index.css";
// ? assertion operation ( ! )
// ? es para indicar que el compilador no es null o undefined
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
    <Analytics />
  </React.StrictMode>
);
