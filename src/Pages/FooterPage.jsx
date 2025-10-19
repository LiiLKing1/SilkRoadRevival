import React from 'react';
import Footer from '../components/Footer';

export default function FooterPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-800 via-amber-700 to-amber-900 font-serif">
      <main className="px-3 sm:px-4 md:px-8 py-8 sm:py-12">
        <Footer />
      </main>
    </div>
  );
}
