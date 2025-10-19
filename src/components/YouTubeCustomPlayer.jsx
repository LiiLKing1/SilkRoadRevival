import React, { useEffect, useRef, useState } from 'react';
import settingsPng from '../assets/settings.png';
import youtubePng from '../assets/youtube.png';

const COLORS = {
  primary: '#b2520a',
  light: '#fef3c7',
  track: '#7a3508',
  videoBg: '#0e0e0e',
};

let ytApiPromise;
function loadYouTubeAPI() {
  if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
  if (ytApiPromise) return ytApiPromise;
  ytApiPromise = new Promise((resolve) => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prev && prev();
      resolve(window.YT);
    };
    const s = document.createElement('script');
    s.src = 'https://www.youtube.com/iframe_api';
    s.async = true;
    document.head.appendChild(s);
  });
  return ytApiPromise;
}

function formatTime(sec) {
  if (!sec || isNaN(sec)) return '00:00';
  const total = Math.floor(sec);
  const m = Math.floor(total / 60).toString().padStart(2, '0');
  const s = Math.floor(total % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

const RES_TO_YT = {
  '360p': 'medium',
  '480p': 'large',
  '720p': 'hd720',
  '1080p': 'hd1080',
};
const ORDERED_RES = ['1080p', '720p', '480p', '360p'];
const SPEEDS = [0.5, 1, 1.5, 2];

const YouTubeCustomPlayer = ({ videoId, watchUrl, className = '' }) => {
  const containerRef = useRef(null);
  const playerHostRef = useRef(null);
  const playerRef = useRef(null);
  const progressBarRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [showSpeed, setShowSpeed] = useState(false);
  const [showRes, setShowRes] = useState(false);
  const [availableRates, setAvailableRates] = useState(SPEEDS);
  const [availableQualities, setAvailableQualities] = useState([]);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [quality, setQuality] = useState(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isUiVisible, setIsUiVisible] = useState(true);
  const uiHideTimerRef = useRef(null);

  const refreshCapabilities = () => {
    try {
      const p = playerRef.current;
      if (!p) return;
      const rates = p.getAvailablePlaybackRates?.() || SPEEDS;
      const quals = p.getAvailableQualityLevels?.() || [];
      setAvailableRates(rates);
      setAvailableQualities(quals);
    } catch {}
  };

  useEffect(() => {
    let timeInterval;
    let destroyed = false;

    loadYouTubeAPI().then((YT) => {
      if (destroyed) return;
      playerRef.current = new YT.Player(playerHostRef.current, {
        width: '100%',
        height: '100%',
        videoId,
        playerVars: {
          controls: 0,
          modestbranding: 1,
          rel: 0,
          playsinline: 1,
          iv_load_policy: 3,
        },
        events: {
          onReady: (e) => {
            try {
              setDuration(e.target.getDuration?.() || 0);
              setAvailableRates(e.target.getAvailablePlaybackRates?.() || SPEEDS);
              setAvailableQualities(e.target.getAvailableQualityLevels?.() || []);
              setPlaybackRate(e.target.getPlaybackRate?.() || 1);
              setQuality(e.target.getPlaybackQuality?.() || null);
            } catch {}
            timeInterval = setInterval(() => {
              try {
                setCurrentTime(playerRef.current?.getCurrentTime?.() || 0);
                setDuration(playerRef.current?.getDuration?.() || 0);
              } catch {}
            }, 200);
            let tries = 0;
            const poll = setInterval(() => {
              tries++;
              refreshCapabilities();
              if (tries > 20) clearInterval(poll);
            }, 300);
          },
          onStateChange: (e) => {
            const st = e?.data;
            setIsPlaying(st === YT.PlayerState.PLAYING);
            if (st === YT.PlayerState.PLAYING || st === YT.PlayerState.BUFFERING) {
              refreshCapabilities();
            }
          },
          onPlaybackQualityChange: (e) => setQuality(e?.data || null),
          onPlaybackRateChange: (e) => setPlaybackRate(e?.data || 1),
        },
      });
    });

    const fsChange = () => {
      const el = document.fullscreenElement || document.webkitFullscreenElement;
      setIsFullscreen(!!el);
    };
    document.addEventListener('fullscreenchange', fsChange);
    document.addEventListener('webkitfullscreenchange', fsChange);

    const handleMove = (clientX, clientY) => {
      const el = containerRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const inside = clientX >= r.left && clientX <= r.right && clientY >= r.top && clientY <= r.bottom;
      if (!inside) return;
      setIsUiVisible(true);
      if (playerRef.current?.getPlayerState?.() === window.YT?.PlayerState?.PLAYING && !isSettingsOpen) {
        clearTimeout(uiHideTimerRef.current);
        uiHideTimerRef.current = setTimeout(() => setIsUiVisible(false), 3500);
      }
    };
    const onMouseMove = (e) => handleMove(e.clientX, e.clientY);
    const onTouchStart = (e) => {
      const t = e.touches?.[0];
      if (t) handleMove(t.clientX, t.clientY);
    };
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('touchstart', onTouchStart, { passive: true });

    return () => {
      destroyed = true;
      clearInterval(timeInterval);
      clearTimeout(uiHideTimerRef.current);
      document.removeEventListener('fullscreenchange', fsChange);
      document.removeEventListener('webkitfullscreenchange', fsChange);
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('touchstart', onTouchStart);
      try {
        playerRef.current?.destroy?.();
      } catch {}
    };
  }, [videoId]);

  useEffect(() => {
    clearTimeout(uiHideTimerRef.current);
    if (isPlaying && !isSettingsOpen) {
      uiHideTimerRef.current = setTimeout(() => setIsUiVisible(false), 3500);
    } else {
      setIsUiVisible(true);
    }
    return () => clearTimeout(uiHideTimerRef.current);
  }, [isPlaying, isSettingsOpen]);

  const togglePlay = () => {
    const p = playerRef.current;
    if (!p) return;
    const state = p.getPlayerState?.();
    if (state === window.YT?.PlayerState?.PLAYING) p.pauseVideo?.();
    else p.playVideo?.();
  };

  const onSeek = (e) => {
    const track = progressBarRef.current;
    if (!track || !duration) return;
    const rect = track.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const ratio = Math.max(0, Math.min(1, x / rect.width));
    const t = ratio * duration;
    playerRef.current?.seekTo?.(t, true);
  };

  const changeSpeed = (rate) => {
    if (!availableRates.includes(rate)) return;
    playerRef.current?.setPlaybackRate?.(rate);
    setPlaybackRate(rate);
    setShowSpeed(false); setIsSettingsOpen(false);
  };

  const changeResolution = (label) => {
    const p = playerRef.current;
    const q = RES_TO_YT[label];
    if (!p || !q) return;
    if (!availableQualities.includes(q)) return;

    const trySet = (attempt = 0) => {
      try { p.setPlaybackQuality?.(q); } catch {}
      const cur = p.getPlaybackQuality?.();
      if (cur === q || attempt >= 4) return;
      setTimeout(() => trySet(attempt + 1), 200);
    };
    trySet(0);
    setQuality(q);
    setShowRes(false); setIsSettingsOpen(false);

    setTimeout(() => {
      try {
        const cur = p.getPlaybackQuality?.();
        if (cur === q) return;
        const t = p.getCurrentTime?.() || 0;
        const data = p.getVideoData?.();
        const wasPlaying = p.getPlayerState?.() === window.YT?.PlayerState?.PLAYING;
        if (data?.video_id) {
          p.loadVideoById({ videoId: data.video_id, startSeconds: t, suggestedQuality: q });
          if (!wasPlaying) p.pauseVideo?.();
          setTimeout(() => { try { p.setPlaybackQuality?.(q); } catch {} }, 300);
        }
      } catch {}
    }, 800);
  };

  const toggleFullscreen = () => {
    const el = containerRef.current;
    if (!el) return;
    const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
    if (fsEl) {
      (document.exitFullscreen || document.webkitExitFullscreen)?.call(document);
    } else {
      (el.requestFullscreen || el.webkitRequestFullscreen)?.call(el);
    }
  };

  const progress = duration ? (currentTime / duration) * 100 : 0;

  const availableRes = ORDERED_RES.filter((r) => availableQualities.includes(RES_TO_YT[r]));
  const watchUrlFinal = watchUrl || `https://www.youtube.com/watch?v=${videoId}`;
  const showUI = !isPlaying || isUiVisible;
  const uiClass = `transition-opacity duration-200 ${showUI ? 'opacity-100' : 'opacity-0 pointer-events-none'}`;

  return (
    <div
      ref={containerRef}
      className={`relative w-full rounded-3xl overflow-hidden ${className}`}
      style={{ backgroundColor: COLORS.primary }}
    >
      <div className={`absolute top-10 right-6 z-30 ${uiClass}`}>
        <a
          href={watchUrlFinal}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 shadow-md font-serif text-xs sm:text-sm"
          style={{ backgroundColor: COLORS.light, color: COLORS.primary }}
        >
          <span
            className="inline-block w-6 h-6"
            style={{
              backgroundColor: COLORS.primary,
              WebkitMaskImage: `url(${youtubePng})`,
              maskImage: `url(${youtubePng})`,
              WebkitMaskSize: 'contain',
              maskSize: 'contain',
              WebkitMaskRepeat: 'no-repeat',
              maskRepeat: 'no-repeat',
              WebkitMaskPosition: 'center',
              maskPosition: 'center',
            }}
          />
          <span>View in YouTube</span>
        </a>
      </div>
      <div className="absolute inset-3 rounded-2xl overflow-hidden z-0" style={{ backgroundColor: COLORS.videoBg }}>
        <div ref={playerHostRef} className="w-full h-full" />
      </div>

      <button
        onClick={togglePlay}
        className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 md:w-20 md:h-20 rounded-full shadow-md flex items-center justify-center z-20 ${uiClass}`}
        style={{ backgroundColor: COLORS.primary }}
        aria-label={isPlaying ? 'Pause' : 'Play'}
      >
        {isPlaying ? (
          <svg width="26" height="26" viewBox="0 0 24 24" fill={COLORS.light} aria-hidden="true">
            <rect x="5" y="4" width="5" height="16" rx="1"></rect>
            <rect x="14" y="4" width="5" height="16" rx="1"></rect>
          </svg>
        ) : (
          <svg width="28" height="28" viewBox="0 0 24 24" fill={COLORS.light} aria-hidden="true">
            <path d="M8 5v14l11-7-11-7z"></path>
          </svg>
        )}
      </button>

      <div className={`absolute left-0 right-0 bottom-0 px-6 pb-4 pt-6 z-20 ${uiClass}`}>
        <div
          ref={progressBarRef}
          className="w-full h-2 rounded-full cursor-pointer"
          onClick={onSeek}
          style={{ backgroundColor: COLORS.track }}
        >
          <div
            className="h-full rounded-full"
            style={{ width: `${progress}%`, backgroundColor: COLORS.light }}
          />
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div className="text-sm md:text-base font-serif" style={{ color: COLORS.light }}>
            {formatTime(currentTime)} / {formatTime(duration)}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleFullscreen}
              className="rounded-full p-2 shadow-sm"
              style={{ backgroundColor: COLORS.light, color: COLORS.primary }}
              aria-label={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M4 9V4h5v2H6v3H4zm10-5h6v6h-2V6h-4V4zM4 14h2v4h4v2H4v-6zm16 6h-6v-2h4v-4h2v6z"/>
              </svg>
            </button>

            <div className="relative z-30">
              <button
                onClick={() => {
                  setIsSettingsOpen((v) => !v);
                  setShowSpeed(false);
                  setShowRes(false);
                }}
                className="flex items-center gap-2 rounded-full px-4 py-2 font-serif text-sm md:text-base shadow-sm"
                style={{ backgroundColor: COLORS.light, color: COLORS.primary }}
                aria-expanded={isSettingsOpen}
                aria-haspopup="true"
              >
                <span
                  className="inline-block w-4 h-4"
                  style={{
                    backgroundColor: COLORS.primary,
                    WebkitMaskImage: `url(${settingsPng})`,
                    maskImage: `url(${settingsPng})`,
                    WebkitMaskSize: 'contain',
                    maskSize: 'contain',
                    WebkitMaskRepeat: 'no-repeat',
                    maskRepeat: 'no-repeat',
                    WebkitMaskPosition: 'center',
                    maskPosition: 'center',
                  }}
                />
                <span>Settings</span>
              </button>

              {isSettingsOpen && (
                <div className="absolute right-0 bottom-12 flex flex-col gap-2 z-30">
                  <div className="relative">
                    <button
                      onClick={() => { setShowSpeed((v) => !v); setShowRes(false); }}
                      className="flex items-center justify-between w-40 rounded-2xl px-4 py-2 font-serif shadow-md"
                      style={{ backgroundColor: COLORS.light, color: COLORS.primary }}
                    >
                      <span>Speed</span>
                      <span>›</span>
                    </button>
                    {showSpeed && (
                      <div className="absolute right-full mr-2 top-0 flex flex-col gap-2 z-30">
                        {SPEEDS.map((r) => (
                          <button
                            key={r}
                            disabled={!availableRates.includes(r)}
                            onClick={() => changeSpeed(r)}
                            className={`w-28 rounded-2xl px-3 py-2 text-sm font-serif shadow-md text-left ${availableRates.includes(r) ? '' : 'opacity-50 cursor-not-allowed'}`}
                            style={{ backgroundColor: COLORS.light, color: COLORS.primary }}
                          >
                            {r}x {playbackRate === r ? '•' : ''}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="relative">
                    <button
                      onClick={() => { setShowRes((v) => !v); setShowSpeed(false); }}
                      className="flex items-center justify-between w-40 rounded-2xl px-4 py-2 font-serif shadow-md"
                      style={{ backgroundColor: COLORS.light, color: COLORS.primary }}
                    >
                      <span>Resolution</span>
                      <span>›</span>
                    </button>
                    {showRes && (
                      <div className="absolute right-full mr-2 top-0 flex flex-col gap-2 z-30">
                        {ORDERED_RES.map((label) => {
                          const q = RES_TO_YT[label];
                          const available = availableQualities.includes(q);
                          return (
                            <button
                              key={label}
                              disabled={!available}
                              onClick={() => changeResolution(label)}
                              className={`w-28 rounded-2xl px-3 py-2 text-sm font-serif shadow-md text-left ${available ? '' : 'opacity-50 cursor-not-allowed'}`}
                              style={{ backgroundColor: COLORS.light, color: COLORS.primary }}
                            >
                              {label} {quality === q ? '•' : ''}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default YouTubeCustomPlayer;
