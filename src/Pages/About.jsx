import React from 'react';

const placeholderItems = Array.from({ length: 20 }).map((_, idx) => ({
  id: idx + 1,
  title: 'Lorem Ipsum',
  description: 'Lorem ipsum dolor sit amet, consectetur',
  tag: 'lorem ipsum dolor sit amet consectetur',
}));

const About = () => {
  return (
    <div className="min-h-screen bg-[#8B4C23] font-serif">
      <main className="px-6 md:px-12 py-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-12 gap-y-16 md:gap-x-20 md:gap-y-24 lg:gap-x-28 lg:gap-y-36">
          {placeholderItems.map((item) => (
            <div key={item.id} className="flex flex-col items-center text-center">
              <div className="w-28 h-28 md:w-32 md:h-32 rounded-full bg-amber-100 shadow-md border border-amber-200"></div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default About;
