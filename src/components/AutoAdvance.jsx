import React, { useCallback, useEffect, useRef, useState } from "react";

/*
 * Passage automatique d'un élément à l'autre. La barre de progression sert de minuteur :
 * quand son animation CSS se termine, on passe au suivant. Elle attend quand la section
 * n'est pas à l'écran, et un clic de l'utilisateur arrête définitivement le passage.
 */
export function useAutoAdvance(onNext) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [stopped, setStopped] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.35 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const stop = useCallback(() => setStopped(true), []);
  return { ref, visible, stopped, stop, onNext };
}

export function AutoProgress({ auto }) {
  if (auto.stopped) return null;
  return <i className="auto-progress" aria-hidden="true" style={{ animationPlayState: auto.visible ? "running" : "paused" }} onAnimationEnd={auto.onNext} />;
}
