import React from 'react'
import { Link } from 'react-router-dom'
import logoImage from '../assets/logo.jpg'
import safarImage from '../assets/Safar Choriev.jpg'
import abrorImage from '../assets/Abror Abduazizov.jpg'

const AboutUs = ({ embedded = false }) => {
  const Content = () => (
    <div className="max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-start">
        <div className="bg-amber-100/90 rounded-2xl shadow-xl p-5 sm:p-6 h-full">
          <h2 className="text-amber-900 text-3xl sm:text-4xl font-serif font-bold mb-3">About Us</h2>
          <div className="space-y-3 text-amber-900/90 text-base sm:text-lg leading-normal">
            <p>We started Silk Road Revival because many people are curious about economics but rarely get clear access to the ideas behind it.</p>
            <p>We invite top economists, discuss key academic papers from different fields, and explain the main insights in simple, practical language for everyone. We have a proper agenda and discuss their research papers that have valuable insights for the masses, but are rarely read.</p>
            <p>Our goal is to revive the Silk Road spirit—open exchange of ideas and knowledge across borders.</p>
            <p>Having done 20+ podcasts, with leading professors from Yale, Harvard, HKU, UBC and others, we are continuing to make that "highly academic" knowledge available to the masses.</p>
            <p>By Abror and Safar</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-y-3 md:gap-y-4 gap-x-6 md:gap-x-8 h-full">
          <div className="flex flex-col gap-2">
            <img src={safarImage} alt="Safar Choriev" className="w-full h-auto rounded-2xl object-cover shadow-lg border border-amber-200 flex-1" />
            <div className="bg-[#fef3c7] rounded-2xl shadow-lg px-4 py-3">
              <p className="text-[#a94e0a] text-sm font-semibold mb-1">Founder</p>
              <p className="text-[#a94e0a] text-2xl font-bold">Safar Choriev</p>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <img src={abrorImage} alt="Abror Abduazizov" className="w-full h-auto rounded-2xl object-cover shadow-lg border border-amber-200 flex-1" />
            <div className="bg-[#fef3c7] rounded-2xl shadow-lg px-4 py-3">
              <p className="text-[#a94e0a] text-sm font-semibold mb-1">Founder</p>
              <p className="text-[#a94e0a] text-2xl font-bold">Abror Abduazizov</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  if (embedded) {
    return (
      <section id="about" className="px-4 sm:px-6 md:px-12 py-10 sm:py-14">
        <Content />
      </section>
    )
  }
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-800 via-amber-700 to-amber-900">
      <header className="sticky top-0 z-50 mx-2 sm:mx-4 md:mx-6 pt-2 sm:pt-3">
        <div className="relative max-w-4xl mx-auto bg-amber-100 bg-opacity-100 backdrop-blur-sm rounded-2xl px-3 sm:px-4 md:px-6 py-2 sm:py-3 flex justify-between items-center shadow-lg">
          <div className="flex items-center space-x-2 sm:space-x-4">
            <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 rounded-xl overflow-hidden shadow-md">
              <img src={logoImage} alt="Silk Road Revival Logo" className="w-full h-full object-cover" />
            </div>
          </div>
          <div className="absolute left-1/2 transform -translate-x-1/2">
            <h1 className="text-amber-800 text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-serif font-semibold tracking-wide">
              SilkRoadRevival
            </h1>
          </div>
          <nav className="flex items-center gap-2 sm:gap-3">
            <Link to="/" className="bg-amber-700 hover:bg-amber-800 text-amber-100 px-3 sm:px-4 py-2 rounded-xl text-sm sm:text-base font-serif transition-all duration-300">
              Home
            </Link>
            <Link to="/about" className="bg-amber-600 hover:bg-amber-700 text-amber-100 px-3 sm:px-4 py-2 rounded-xl text-sm sm:text-base font-serif transition-all duration-300">
              About
            </Link>
          </nav>
        </div>
      </header>

      <main className="px-4 sm:px-6 md:px-12 py-10 sm:py-14">
        <Content />
      </main>
    </div>
  )
}

export default AboutUs
