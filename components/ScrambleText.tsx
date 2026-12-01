"use client";

import { ElementType, HTMLAttributes, useRef, useState } from "react";

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!<>-_\\/[]{}=+*^?#";

type ScrambleTextProps = HTMLAttributes<HTMLElement> & {
  as?: ElementType;
  children: string;
};

export default function ScrambleText({
  as: Component = "span",
  children,
  className = "",
  ...props
}: ScrambleTextProps) {
  const text = String(children);
  const [display, setDisplay] = useState(text);
  const frameRef = useRef<number | null>(null);

  function scramble() {
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    const start = performance.now();
    const duration = 420;

    function tick(now: number) {
      const progress = Math.min((now - start) / duration, 1);
      const resolved = Math.floor(progress * text.length);
      const next = text
        .split("")
        .map((char, index) => {
          if (char === " " || index < resolved) return char;
          return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        })
        .join("");

      setDisplay(progress === 1 ? text : next);

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(tick);
      }
    }

    frameRef.current = requestAnimationFrame(tick);
  }

  return (
    <Component className={className} onMouseEnter={scramble} onFocus={scramble} {...props}>
      {display}
    </Component>
  );
}
