import React from 'react';
 

import ytIcon from '../assets/icons/youtube.png';
import igIcon from '../assets/icons/instagram.png';
import liIcon from '../assets/icons/linkedin.png';
import telegramIcon from '../assets/icons/telegram.png';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-[#8B4C23] via-[#7a3f1c] to-[#6b3618] text-amber-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="space-y-5">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-4xl sm:text-5xl font-serif font-bold text-amber-50">Silk Road Revival</h2>
            <div className="flex items-center gap-5">
              <a href="https://t.me/silk_road_revival" target="_blank" rel="noopener noreferrer" aria-label="Telegram" className="inline-flex items-center justify-center rounded-full hover:scale-110 transition-transform focus:outline-none focus:ring-2 focus:ring-amber-300">
                <span
                  className="block h-9 w-9 sm:h-10 sm:w-10 bg-[#f5e2b4]"
                  style={{ WebkitMaskImage: `url(${telegramIcon})`, maskImage: `url(${telegramIcon})`, WebkitMaskSize: 'contain', maskSize: 'contain', WebkitMaskRepeat: 'no-repeat', maskRepeat: 'no-repeat', WebkitMaskPosition: 'center', maskPosition: 'center' }}
                />
              </a>
              <a href="https://www.instagram.com/silk_road_revival" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="inline-flex items-center justify-center rounded-full hover:scale-110 transition-transform focus:outline-none focus:ring-2 focus:ring-amber-300">
                <span
                  className="block h-9 w-9 sm:h-10 sm:w-10 bg-[#f5e2b4]"
                  style={{ WebkitMaskImage: `url(${igIcon})`, maskImage: `url(${igIcon})`, WebkitMaskSize: 'contain', maskSize: 'contain', WebkitMaskRepeat: 'no-repeat', maskRepeat: 'no-repeat', WebkitMaskPosition: 'center', maskPosition: 'center' }}
                />
              </a>
              <a href="https://www.youtube.com/@Silk_Road_Revival" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="inline-flex items-center justify-center rounded-full hover:scale-110 transition-transform focus:outline-none focus:ring-2 focus:ring-amber-300">
                <span
                  className="block h-9 w-9 sm:h-10 sm:w-10 bg-[#f5e2b4]"
                  style={{ WebkitMaskImage: `url(${ytIcon})`, maskImage: `url(${ytIcon})`, WebkitMaskSize: 'contain', maskSize: 'contain', WebkitMaskRepeat: 'no-repeat', maskRepeat: 'no-repeat', WebkitMaskPosition: 'center', maskPosition: 'center' }}
                />
              </a>
              <a href="https://www.linkedin.com/company/silk-road-revival/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="inline-flex items-center justify-center rounded-full hover:scale-110 transition-transform focus:outline-none focus:ring-2 focus:ring-amber-300">
                <span
                  className="block h-9 w-9 sm:h-10 sm:w-10 bg-[#f5e2b4]"
                  style={{ WebkitMaskImage: `url(${liIcon})`, maskImage: `url(${liIcon})`, WebkitMaskSize: 'contain', maskSize: 'contain', WebkitMaskRepeat: 'no-repeat', maskRepeat: 'no-repeat', WebkitMaskPosition: 'center', maskPosition: 'center' }}
                />
              </a>
            </div>
          </div>
          <p className="text-amber-200 text-base sm:text-lg leading-relaxed">
            Reviving the Silk Road spirit through open exchange of economic ideas and knowledge across borders.
          </p>
        </div>
      </div>
    </footer>
  );
}
