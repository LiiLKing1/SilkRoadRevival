import React from 'react';
import YouTubeCustomPlayer from './YouTubeCustomPlayer';
import defaultAvatar from '../assets/images/photo_2025-10-10_17-11-16.jpg';

const PeopleTemplate = ({ content }) => {
  // Normalize section titles that are meant to be paper discussions.
  // If a title starts with "Discussion of" (any variant like with/without colon or quotes),
  // render it as: Discussion of: “<original title content>”. Other titles remain unchanged.
  const formatSectionTitle = (title) => {
    if (!title) return '';
    const lower = title.toLowerCase();
    if (lower.startsWith('discussion of')) {
      // Strip the leading label and optional colon/whitespace
      let rest = title.slice(lower.indexOf('discussion of') + 'discussion of'.length);
      rest = rest.replace(/^[\s:]+/, '');
      // Remove surrounding quotes (straight or curly) if present
      rest = rest.replace(/^["'\u201c\u201d]+/, '').replace(/["'\u201c\u201d]+$/, '');
      // Remove the redundant prefix inside the paper title if present
      rest = rest.replace(/^Professor[’']s\s+Research\s+Paper\s*:?\s*/i, '');
      return `Discussion of: “${rest}”`;
    }
    // If not a discussion title, still drop the redundant prefix if it appears at the start
    return title.replace(/^Professor[’']s\s+Research\s+Paper\s*:?\s*/i, '');
  };
  const defaultContent = {
    videoId: 'k61gB963hHk',
    watchUrl: 'https://www.youtube.com/watch?v=k61gB963hHk&t=1s',
    aboutTitle: 'Aurélie Dariel',
    aboutText: `Aurélie Dariel is an experimental and behavioral economist currently an Adjunct Associate Professor in the Division of Social Science at NYU Abu Dhabi. She holds a PhD from Maastricht University and works on labor and gender topics using controlled experiments in the lab, online and in the field. Her recent research examines how men and women differ in willingness to compete, how risk attitudes matter, and how selection into lab studies can bias what researchers conclude about gender gaps.`,
    avatar: defaultAvatar,
    sections: [
      {
        title: 'Personal and work related questions',
        entries: [
          {
            speaker: 'Safar',
            text: 'Your path into behavioral economics seems unique. Was there a moment, or a person, that first sparked your curiosity about how psychology meets economics?'
          },
          {
            speaker: 'Professor Dariel',
            text: 'Actually, I got interested in the field when I was a 15 year old teenager in high school. So, I really liked this topic at the university, and I was lucky enough to have very good teachers, and to find interest in it as well. So it goes both ways: you have to find an interest in the public and then to have a good teacher that is going to trigger some more interest. You know, I really wanted to study economics, so basically I\'ve studied only economics in my life, and then you\'re talking about psychology and really I\'ve always been interested in psychology and I\'ve really added psychology in my topics in my work alongside. So yeah, I\'m really purely an economist when it comes to my degree. I would say, I would read a lot of magazines and newspapers and that, I think is very important when you\'re young, not only to do what your parents and what teachers are telling you to do and what they are teaching you, but also to to go on your own and to have to be an independent learner. So I really loved it when we didn\'t have any, you know social media or anything, and the only thing you could learn is from books and newspapers. So back then, I remember I was reading a lot of “The Economist” and I learned a lot from all these newspapers. So yes, people, but also everything I was reading and doing on my own, quite the same by us. '
          },
          {
            speaker: 'Safar',
            text: ' If you could go back to the times when you were just entering the field of economics,  what advice would you give to yourself or maybe what would you do differently?'
          },
          {
            speaker: 'Professor Dariel',
            text: 'So it\'s an interesting question as well that I have not thought too much about and as I told you I was really into economics from an early age. I would do something more in my fields - study and gender. Because I\'m teaching economics of gender, when I teach, when I talk about economics with my students, it\'s, you know, some fields are male dominated and other fields are female dominated. And actually, the field of economics is male dominated. I didn\'t feel that I was a minority within my field of study, but I noticed that later on when I started working teaching research and sometimes it\'s not easy to feel that you are part of a minority, you know. To say that I have great colleagues male and female. So yeah, sometimes, I was wondering if I had known that before when I was entering this if I had made the same choice or different choice or if I had acted differently, but I\'m very happy I knew nothing, but sometimes that\'s what I reflect on, as well as to say that the field of economics is a very good field for anyone and it opens doors. That\'s why I also wanted to stay in this field because I knew that thanks to that I would have job opportunities. So you see, I studied economics and then I did some communication. So it really opened up doors and it teaches us how to think in a rigorous way within an empirical way. So I\'m very grateful  I studied this field. And I really would encourage a lot of female and male students  into it and it\'s very wide you know if you want like macro you can like micro if you want sometimes you can also go to fields that are less math intense.Even though we all have to do good at math, but it\'s very very diverse, and you can end up doing many many things. So that\'s why I would say, like to be positive about this field'
          },
        ],
      },
      {
        title: 'Discussion of “Competitiveness, selection bias and gender differences among economics majors”',
        entries: [
          {
            speaker: 'Safar',
            text: 'What first motivated you to investigate competitiveness and gender differences specifically among economics majors?'
          },
          {
            speaker: 'Professor Dariel',
            text: 'It’s twofold. So, first there was an opportunity: our colleague was working in the Netherlands and he was teaching a course on economics for all the students. So it was an opportunity to study this population and we were interested in looking at … whether economists were different… Economics is a male dominated field, and a very competitive field. It is true that women have a tendency to [compete] less than men… Our first research question was selection bias. We had economic students all in the classroom…, mandatory…, they didn’t have to sign up…, they didn’t know they were involved in an experiment. 1,500 students in different rooms. We told them: “now you are here and there’s going to be an experiment”… And we wanted to see these people after—who would go to a lab experiment later on and whether those were the ones who had decided to compete in the past…It was driven by interest It’s both a methodological paper and a paper on economics students and their behavior.'
          },
        ],
      },
      {
        title: 'Discussion of: “Conditional Cooperation and Framing Effects”',
        entries: [
          {
            speaker: 'Abror',
            text: 'In this study, you showed that even when the framing changes, people’s responses still help predict their behavior. Could you walk us through how that works in simple terms?'
          },
          {
            speaker: 'Professor Dariel',
            text: 'Framing is something that is done a lot in psychology… You just change something tiny in a way things are presented, and behaviors are going to change… From an economist point of view, if the incentives don’t change, we will behave the same way. But in my experiments, actually, the incentives are exactly the same… The only thing that changes is the way things are presented… You will have maybe more [free] riders contribute less because things are presented in a different way… , someone that is free-riding in one context, in another context may be not… Nevertheless, that can also predict behavior. It’s very difficult to know what people\'s preferences are if they are changing like that… We are much more dependent on the context, that’s called bounded rationality. A few things here and there can affect our brains in ways we don’t perceive.'
          },
        ],
      },
    ],
  };
  const c = content || defaultContent;
  const hasVideo = !!c.videoId;
  const layout = c.layout || 'side';
  const gridClass = hasVideo
    ? (layout === 'below'
        ? 'grid grid-cols-1 gap-6 md:grid-cols-1 md:gap-8'
        : 'grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8')
    : 'grid grid-cols-1 gap-6';
  const videoColClass = hasVideo ? (layout === 'below' ? '' : 'md:col-span-2') : '';
  const aboutColClass = hasVideo ? (layout === 'below' ? '' : 'md:col-span-1') : '';
  const aboutHeightClass = hasVideo ? (layout === 'below' ? '' : 'h-[220px] md:h-[420px]') : '';
  const videoPosition = c.videoPosition || 'left';
  const videoOrderClass = hasVideo && layout !== 'below' ? (videoPosition === 'right' ? 'md:order-2' : 'md:order-1') : '';
  const aboutOrderClass = hasVideo && layout !== 'below' ? (videoPosition === 'right' ? 'md:order-1' : 'md:order-2') : '';
  return (
    <div className="min-h-full bg-gradient-to-br from-amber-800 via-amber-700 to-amber-900 rounded-2xl">
      <section className="px-6 md:px-12 py-8 md:py-12">
        <div className="max-w-6xl mx-auto">
          <div className={gridClass}>
            {hasVideo && (
              <div className={`${videoColClass} ${videoOrderClass} shadow-lg hover:shadow-xl transition-transform duration-300 hover:scale-[1.02]`}>
                <YouTubeCustomPlayer 
                  videoId={c.videoId} 
                  watchUrl={c.watchUrl}
                  className="w-full min-h-[200px] h-[220px] md:h-[420px]" 
                />
              </div>
            )}

            <div className={`${aboutColClass} ${aboutOrderClass} ${aboutHeightClass} bg-amber-100 rounded-3xl shadow-lg p-6 md:p-6 text-amber-800 hover:shadow-xl transition-transform duration-300 hover:scale-[1.02] flex flex-col min-h-0`}>
              <div className="flex items-center gap-3 md:gap-4 -ml-1 md:-ml-1.5 mb-3 shrink-0">
                {c.avatar && (
                  <img src={c.avatar} alt="avatar" className="w-9 h-9 md:w-11 md:h-11 rounded-full object-cover border border-amber-300" />
                )}
                <h2 className="text-3xl md:text-4xl font-serif font-semibold">{c.aboutTitle || 'About'}</h2>
              </div>
              {c.websiteUrl && (
                <a
                  href={c.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="self-start -mt-1 mb-2 inline-block bg-amber-700 hover:bg-amber-800 text-amber-100 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300"
                >
                  Website
                </a>
              )}
              <div className="flex-1 min-h-0 overflow-y-auto pr-1">
                <p className="text-base md:text-lg leading-relaxed">{c.aboutText}</p>
              </div>
            </div>
          </div>
          <div className="mt-6 md:mt-8">
            <div className="bg-amber-100 rounded-3xl shadow-lg p-6 md:p-8 text-amber-800 hover:shadow-xl transition-transform duration-300 hover:scale-[1.02] min-h-[220px] md:min-h-[260px] max-h-[520px] overflow-y-auto">
              <h2 className="text-3xl md:text-4xl font-serif font-semibold mb-4">Dialogue</h2>
              {c.sections.map((section, sIdx) => (
                <div key={sIdx}>
                  <h3 className="text-xl md:text-2xl font-serif font-semibold mt-4 mb-4 first:mt-0">{formatSectionTitle(section.title)}</h3>
                  <div className="space-y-3 md:space-y-4 text-base md:text-lg leading-relaxed">
                    {section.entries.map((entry, i) => (
                      <p key={i}>
                        {entry.speaker ? (
                          <>
                            <span className="font-semibold">{entry.speaker}:</span> {entry.text}
                          </>
                        ) : (
                          entry.text
                        )}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PeopleTemplate;

