import { useEffect, useRef, useState } from "react";
import GhostFibers from "@/components/GhostFibers";
import { initSubaxisSite } from "./site.js";
import { shellMarkup } from "./shell.js";

export default function App() {
  const [isScrolling, setIsScrolling] = useState(false);
  const scrollingRef = useRef(false);
  const scrollTimerRef = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      if (!scrollingRef.current) {
        scrollingRef.current = true;
        setIsScrolling(true);
      }
      window.clearTimeout(scrollTimerRef.current);
      scrollTimerRef.current = window.setTimeout(() => {
        scrollingRef.current = false;
        setIsScrolling(false);
      }, 160);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(scrollTimerRef.current);
    };
  }, []);

  useEffect(() => initSubaxisSite(), []);

  return (
    <>
      <div className="ghost-fibers-backdrop" aria-hidden="true">
        <GhostFibers
          glowColor="#d8d8d8"
          lineColor="#ffffff"
          secondaryColor="#969696"
          speed={isScrolling ? 0.52 : 0.16}
          threads={36}
          density={0.56}
          particles={0.12}
          sparkle={0.2}
          depthOfField={0.4}
          grain={0.012}
          dpr={1}
        />
      </div>
      <div className="subaxis-app-shell" dangerouslySetInnerHTML={{ __html: shellMarkup }} />
    </>
  );
}
