import "./styles.css";
import { createRoot } from "react-dom/client";
import { Studio } from "./Studio";

try {
  const saved = localStorage.getItem("opc-studio:theme");
  document.documentElement.classList.toggle("dark", saved !== "light");
} catch {}
const root = document.getElementById("root");
if (!root) throw new Error("Missing root");
createRoot(root).render(<Studio />);
