import React, { useEffect, useRef, useState } from 'react';

const TRACK_BG = '#fef3c7';
const FILL_BG = '#b2520a';

const ScrollIndicator = () => {
  const trackRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [trackH, setTrackH] = useState(0);
  const [isScrollable, setIsScrollable] = useState(true);

  const measure = () => {
    const h = trackRef.current?.clientHeight || 0;
    setTrackH(h);
  };

  const updateProgress = () => {
    const root = document.scrollingElement || document.documentElement;
    const max = Math.max(0, root.scrollHeight - root.clientHeight);
    const p = max > 0 ? root.scrollTop / max : 0;
    setProgress(p);
    setIsScrollable(max > 2);
    measure();
  };

  useEffect(() => {
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  const handleTrackClick = (e) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect) return;
    const ratio = (e.clientY - rect.top) / rect.height;
    const t = Math.max(0, Math.min(1, ratio));
    const el = document.documentElement;
    const max = Math.max(0, el.scrollHeight - el.clientHeight);
    window.scrollTo({ top: t * max, behavior: 'smooth' });
  };

  const fillHeight = Math.max(0, trackH * progress);

  if (!isScrollable) return null;

  return (
    <div className="fixed right-[24px] top-1/2 -translate-y-1/2 z-[200]" aria-hidden="true">
      <div
        ref={trackRef}
        onClick={handleTrackClick}
        className="relative w-1.5 md:w-2 h-[40vh] md:h-[50vh] rounded-full shadow-md cursor-pointer overflow-hidden"
        style={{ backgroundColor: TRACK_BG }}
      >
        <div
          className="absolute left-0 right-0 bottom-0 rounded-t-full"
          style={{
            height: `${fillHeight}px`,
            backgroundColor: FILL_BG,
            transition: 'height 120ms linear',
          }}
        ></div>
      </div>
    </div>
  );
};

export default ScrollIndicator;
