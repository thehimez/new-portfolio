"use client";

import { animate, stagger } from "motion/react";
import { useEffect } from "react";

export default function PortfolioTextMotion() {
  useEffect(() => {
    const portfolio = document.getElementById("portfolio");
    if (!portfolio || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const heroText = portfolio.querySelectorAll(".hero .eyebrow, .hero h1, .hero .lead, .hero p, .hero .meta");
    const reveal = animate(heroText, { opacity: [0, 1], y: [9, 0], filter: ["blur(3px)", "blur(0px)"] }, {
      delay: stagger(0.055),
      duration: 0.36,
      ease: [0.22, 1, 0.36, 1],
    });

    const titles = [...portfolio.querySelectorAll(".project > summary h3")];
    for (const title of titles) {
      const label = title.textContent;
      title.setAttribute("aria-label", label);
      const text = document.createDocumentFragment();
      let offset = 0;
      for (const word of label.split(/(\s+)/)) {
        if (!word.trim()) {
          text.append(word);
          continue;
        }
        const group = document.createElement("span");
        group.className = "rolling-word";
        group.setAttribute("aria-hidden", "true");
        for (const character of word) {
          const mask = document.createElement("span");
          mask.className = "rolling-character";
          const track = document.createElement("span");
          track.className = "rolling-track";
          track.style.setProperty("--roll-delay", `${offset++ * 13}ms`);
          for (let copy = 0; copy < 2; copy++) {
            const glyph = document.createElement("span");
            glyph.textContent = character;
            track.append(glyph);
          }
          mask.append(track);
          group.append(mask);
        }
        text.append(group);
      }
      title.replaceChildren(text);
    }

    return () => {
      reveal.stop();
      for (const title of titles) {
        title.textContent = title.getAttribute("aria-label");
        title.removeAttribute("aria-label");
      }
    };
  }, []);

  return null;
}
