
import { createRoot } from "react-dom/client";
  import App from "./App.tsx";
  import "./index.css";
  import iconPng from "./assets/21c4dfff5160bd859f9d9506b5869d36aff4cfaf.png";

  createRoot(document.getElementById("root")!).render(<App />);
  
  // Establecer favicon y apple-touch-icon dinámicamente
  (function setFavicon() {
    const ensureLink = (rel: string): HTMLLinkElement => {
      let link = document.querySelector(`link[rel='${rel}']`) as HTMLLinkElement | null;
      if (!link) {
        link = document.createElement("link");
        link.rel = rel;
        document.head.appendChild(link);
      }
      return link!;
    };
  
    const favicon = ensureLink("icon");
    favicon.type = "image/png";
    favicon.href = iconPng;
  
    const appleIcon = ensureLink("apple-touch-icon");
    appleIcon.href = iconPng;
  })();
  