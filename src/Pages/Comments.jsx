import React from 'react';
import CommentsSection from '../components/CommentsSection';

export default function Comments() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-800 via-amber-700 to-amber-900 font-serif">
      <main className="px-3 sm:px-4 md:px-8 py-8 sm:py-12">
        <CommentsSection />
      </main>
    </div>
  );
}
