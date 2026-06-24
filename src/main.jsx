import { createRoot } from "react-dom/client";
import App from "./App.jsx";

// css file
import "./index.css";

// bootstrap css file
import "bootstrap/dist/css/bootstrap.min.css";

// Toaster Alert
import { Toaster } from "react-hot-toast";

createRoot(document.getElementById("root")).render(
  <>
    <App />
    <Toaster />
  </>,
);
