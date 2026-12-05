import React, { useEffect, useRef, useState } from "react";

// Loads and plays a muted preview only while it is on screen, so the page
// does not download every demo video up front.
const LazyVideo = ({ src, poster, className }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
        const v = ref.current;
        if (v && v.src) {
          if (entry.isIntersecting) v.play().catch(() => {});
          else v.pause();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const reduceMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <video
      ref={ref}
      src={visible ? src : undefined}
      poster={poster}
      className={className}
      autoPlay={!reduceMotion}
      loop
      muted
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
    />
  );
};

export default LazyVideo;
