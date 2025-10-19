import React, { useEffect, useRef, useState } from 'react';
import yale from '../assets/images/carousel/yale.png';
import harvard from '../assets/images/carousel/harvard.png';
import cornell from '../assets/images/carousel/cornell.png';
import columbia from '../assets/images/carousel/columbia.png';
import ubc from '../assets/images/carousel/ubc.png';
import hku from '../assets/images/carousel/hku.png';
import nyu from '../assets/images/carousel/nyu.png';
import grinnell from '../assets/images/carousel/grinnell.png';
import parisSchool from '../assets/images/carousel/paris school.png';
import williams from '../assets/images/carousel/williams.png';
import dartmouth from '../assets/images/carousel/dartmouth.png';
import rice from '../assets/images/carousel/rice.png';

const logos = [
  { src: yale, name: 'Yale' },
  { src: harvard, name: 'Harvard' },
  { src: cornell, name: 'Cornell' },
  { src: columbia, name: 'Columbia' },
  { src: ubc, name: 'UBC' },
  { src: hku, name: 'HKU' },
  { src: nyu, name: 'NYU' },
  { src: grinnell, name: 'Grinnell' },
  { src: parisSchool, name: 'Paris School' },
  { src: williams, name: 'Williams' },
  { src: dartmouth, name: 'Dartmouth' },
  { src: rice, name: 'Rice' },
];

export default function LogoCarousel({ speed = 60, gap = 48, height = 80, mobileScale = 0.7 }) {
  const trackRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const [offset, setOffset] = useState(0);
  const [halfWidth, setHalfWidth] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 640px)');
    const handler = (e) => setIsMobile(e.matches);
    handler(mq);
    if (mq.addEventListener) {
      mq.addEventListener('change', handler);
    } else {
      mq.addListener(handler);
    }
    return () => {
      if (mq.removeEventListener) {
        mq.removeEventListener('change', handler);
      } else {
        mq.removeListener(handler);
      }
    };
  }, []);

  const effectiveHeight = isMobile ? Math.max(40, Math.round(height * mobileScale)) : height;
  const itemH = Math.max(effectiveHeight - 20, 50);

  useEffect(() => {
    const compute = () => {
      if (trackRef.current) {
        const full = trackRef.current.scrollWidth;
        if (full > 0) setHalfWidth(full / 2);
      }
    };
    compute();

    let ro;
    if (typeof ResizeObserver !== 'undefined' && trackRef.current) {
      ro = new ResizeObserver(compute);
      ro.observe(trackRef.current);
    }
    window.addEventListener('resize', compute);
    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener('resize', compute);
    };
  }, []);

  useEffect(() => {
    let rafId;
    let last = performance.now();
    const step = (now) => {
      const dt = (now - last) / 1000;
      last = now;
      if (!paused && halfWidth > 0) {
        setOffset((prev) => {
          const next = prev + speed * dt;
          return next >= halfWidth ? next - halfWidth : next;
        });
      }
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [paused, halfWidth, speed]);

  const all = [...logos, ...logos];

  return (
    <div className="w-full bg-[#fef3c7] py-2 px-0">
      <div className="relative overflow-hidden w-full max-w-[2000px] mx-auto">
        <div 
          className="absolute inset-0 bg-gradient-to-r from-amber-900/5 to-transparent w-32 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(90deg, rgba(120, 53, 15, 0.1) 0%, rgba(0,0,0,0) 100%)' }}
        />
        <div
          ref={trackRef}
          className="flex items-center py-3 px-4"
          style={{ transform: `translateX(${-offset}px)`, height: `${effectiveHeight}px` }}
        >
          {all.map((logo, idx, array) => (
            <div key={idx} className="flex items-center">
              <div
                className="flex-shrink-0 opacity-90 hover:opacity-100 transition-all duration-200 hover:scale-105"
                style={{ 
                  margin: '0',
                  padding: '0.25rem 0',
                  backgroundColor: 'transparent',
                  display: 'flex',
                  alignItems: 'center',
                  height: '100%',
                  transform: 'scale(1.1)'
                }}
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
              >
                <div className="flex items-center justify-center" style={{ 
                  width: logo.name === 'Williams' ? `${Math.round(itemH * 1.6)}px` : `${Math.round(itemH * 1.4)}px`,
                  height: `${itemH}px`,
                  padding: '0 0.75rem'
                }}>
                  <img 
                    src={logo.src} 
                    alt={logo.name} 
                    className="object-contain h-full" 
                    draggable="false"
                    style={{ 
                      opacity: 0.9,
                      width: 'auto',
                      maxWidth: '100%',
                      maxHeight: '100%'
                    }}
                  />
                </div>
              </div>
              {idx < array.length - 1 && (
                <span 
                  className="text-[#a94d0a] text-2xl sm:text-3xl font-bold mx-1"
                  style={{ 
                    display: 'inline-block',
                    transform: 'translateY(-2px)'
                  }}
                >
                  •
                </span>
              )}
            </div>
          ))}
        </div>
        <div 
          className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-amber-900/10 to-transparent pointer-events-none"
          style={{ background: 'linear-gradient(270deg, rgba(120, 53, 15, 0.2) 0%, rgba(0,0,0,0) 100%)' }}
        />
      </div>
    </div>
  );
}
