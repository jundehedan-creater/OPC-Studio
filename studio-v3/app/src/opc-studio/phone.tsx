import "./styles.css";
import "./v30.css";
import { createRoot } from "react-dom/client";
import { Relay } from "./Relay";
createRoot(document.getElementById("root")!).render(
  <div className="opc-studio">
    <main className="opc-main">
      <Relay phone />
    </main>
  </div>,
);
