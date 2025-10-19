import React, { useEffect, useRef, useState } from 'react';

export default function CommentsSection() {
  const comments = [
    { name: 'John Duffy', comment: `I think that the questions were all pretty well posed. I spent some time thinking about them before the talk today. I thought it was a good reading of what I've done and made me reflect a little bit on myself, on what I'm doing, and the motivations for that work. So I was impressed with your podcast questions.` },
    { name: 'Simon Essig Aberg', comment: `This was great. And I really appreciate you both taking the time to look through my works and asking some really insightful questions. I thought the questions you asked were really getting to the core of the economics of these two papers which I really appreciated. I thought they were really insightful.` },
    { name: 'Jan Schymik', comment: `I think you did a terrific job and it's a fantastic format and so I can just applaud you for doing that and you're very well prepared and asking very sharp questions. I really enjoyed my time.` },
    { name: 'Stephen J. Terry', comment: `This sounds like an interesting series of interviews that you have here. Good luck with the podcast.` },
    { name: 'Johannes Haushofer', comment: `Thanks for having me. It is great what you are doing here. I love this project.` },
    { name: 'Mark Montgomery', comment: `I've got an hour to spend with young people. That's my job. That has been my life, educating young people. So yeah, thank you so much for having me.` },
    { name: 'Aurélie Dariel', comment: `It's very nice what you're doing and it's very nice and very insightful to ask I think questions about our personal journey for us as well. It's nice to go back in time and I think it's also nice for a young generation. Thank you so much for the initiative. It's very good. Congratulations on what you're doing. It's very nice for the field. Good luck with everything.` },
    { name: 'Madhav S Aney', comment: `I enjoy talking to you guys so I don't have any negative feedback. It's nice to see that someone is curious about economic research, and that's something that makes me hopeful for the next generation.` },
    { name: 'Tyler Ransom', comment: `That's great. I'm impressed with your initiative. I recently launched a YouTube channel trying to do similar things with spreading my knowledge of how to think about these different economic models. So I teach a doctorate level class here at Oklahoma University that is about advanced econometrics and I wanted to bring that idea to other people across the world as well.` },
    { name: 'Todd Pugatch', comment: `I think it is fantastic that you've taken the initiative to put this together. I saw on your page you've already interviewed a number of economists and I'm honored to be one of them. It's just great to see this kind of enthusiasm and initiative particularly from people halfway around the world. You came very prepared. Just keep doing what you're doing.` },
    { name: 'Bruce Sacerdote', comment: `I thought it was excellent and your questions were clearly prepared very well. I think you asked the perfect questions. I really enjoyed being on the podcast a lot. If you want to ask some other people I can give you some recommendations and I'll recommend them to you. But, overall, I had a really great time.` },
    { name: 'Timothy Guinnane', comment: `I think this is very good. You guys are very organized and I was impressed with your summaries of my papers.` },
    { name: 'Patrick Francois', comment: `I listen to a lot of podcasts that have more of an argumentative tone and that's fine too, but you know not so much for academics. Academics generally want to just say what they know and the reason is that we are generally reluctant to talk about things that we don't know much about. So when we get pushed into areas that we don't understand, we likely just say, "I don't know." I don't mind the style that you have and it's probably the right one for academics, but I also like that argumentative style, too.` },
  ];

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const wrap = (n) => (n + comments.length) % comments.length;
  const startXRef = useRef(0);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setIndex((i) => wrap(i + 1)), 4500);
    return () => clearInterval(id);
  }, [paused]);

  const goPrev = () => setIndex((i) => wrap(i - 1));
  const goNext = () => setIndex((i) => wrap(i + 1));

  const onTouchStart = (e) => {
    if (!e.touches || e.touches.length === 0) return;
    setPaused(true);
    setDragging(true);
    startXRef.current = e.touches[0].clientX;
    setDragX(0);
  };

  const onTouchMove = (e) => {
    if (!dragging || !e.touches || e.touches.length === 0) return;
    const x = e.touches[0].clientX;
    setDragX(x - startXRef.current);
  };

  const onTouchEnd = () => {
    const threshold = 50;
    if (Math.abs(dragX) > threshold) {
      if (dragX > 0) goPrev(); else goNext();
    }
    setDragging(false);
    setDragX(0);
    setPaused(false);
  };

  return (
    <section id="reviews" className="w-full bg-[#ae500a] py-6">
      <div className="max-w-5xl mx-auto px-4">
        <div 
          className="relative overflow-hidden rounded-2xl border border-amber-200/60 bg-[#fef3c7] shadow-lg"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          <div 
            className={`flex ${dragging ? 'transition-none' : 'transition-transform'} duration-700 ease-out`}
            style={{ transform: dragging ? `translateX(calc(-${index * 100}% + ${dragX}px))` : `translateX(-${index * 100}%)` }}
          >
            {comments.map((c, i) => (
              <div key={i} className="w-full shrink-0 px-6 py-6 md:px-8 md:py-8 flex items-center justify-center">
                <div className="max-w-3xl text-center">
                  <p className="text-amber-900 text-lg md:text-xl leading-relaxed">{c.comment}</p>
                  <div className="mt-4 text-amber-700 font-semibold text-xl md:text-2xl">{c.name}</div>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            aria-label="Previous comment"
            onClick={goPrev}
            className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 bg-amber-800/80 hover:bg-amber-800 text-amber-100 rounded-full w-9 h-9 items-center justify-center shadow-md"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
              <path fillRule="evenodd" d="M15.78 3.22a.75.75 0 0 1 0 1.06L9.06 11l6.72 6.72a.75.75 0 1 1-1.06 1.06l-7.25-7.25a.75.75 0 0 1 0-1.06l7.25-7.25a.75.75 0 0 1 1.06 0z" clipRule="evenodd" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Next comment"
            onClick={goNext}
            className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 bg-amber-800/80 hover:bg-amber-800 text-amber-100 rounded-full w-9 h-9 items-center justify-center shadow-md"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
              <path fillRule="evenodd" d="M8.22 20.78a.75.75 0 0 1 0-1.06L14.94 13 8.22 6.28a.75.75 0 1 1 1.06-1.06l7.25 7.25a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0z" clipRule="evenodd" />
            </svg>
          </button>

          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
            {comments.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`h-2.5 rounded-full transition-all ${i === index ? 'w-6 bg-amber-800' : 'w-2.5 bg-amber-700/50'}`}
                aria-label={`Go to comment ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
