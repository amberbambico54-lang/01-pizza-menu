import React from "react";
import ReactDom from "react-dom/client";
import App from "./App.js";
import "./index.css";
import "./styles.css";
import Challenge from "./Challenge.js";

const root = ReactDom.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
    {/* <Challenge /> */}
  </React.StrictMode>
);

export default App;
