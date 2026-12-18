import "./styles.css";
import "./space.css";
import "./v30.css";
import { createRoot } from "react-dom/client";
import { Review } from "./Review";
import { TeamSpace } from "./TeamSpace";
import { useState } from "react";
function Showcase() {
  const [team, set] = useState(false);
  return team ? (
    <TeamSpace offline onUse={() => set(false)} connection={null} />
  ) : (
    <Review offline onTeam={() => set(true)} />
  );
}
createRoot(document.getElementById("root")!).render(
  <div className="opc-studio">
    <main className="opc-main">
      <Showcase />
    </main>
  </div>,
);
