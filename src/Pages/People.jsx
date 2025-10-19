import React from 'react';
import YouTubeCustomPlayer from '../components/YouTubeCustomPlayer';

const People = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-800 via-amber-700 to-amber-900">
      <section className="px-6 md:px-12 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div className="md:col-span-2 shadow-lg hover:shadow-xl transition-transform duration-300 hover:scale-[1.02]">
              <YouTubeCustomPlayer 
                videoId="k61gB963hHk" 
                watchUrl="https://www.youtube.com/watch?v=k61gB963hHk&t=1s"
                className="w-full h-[220px] md:h-[420px]" 
              />
            </div>

            <div className="md:col-span-1 bg-amber-100 rounded-3xl shadow-lg p-6 md:p-6 text-amber-800 hover:shadow-xl transition-transform duration-300 hover:scale-[1.02]">
              <h2 className="text-3xl md:text-4xl font-serif font-semibold mb-3">About</h2>
              <p className="text-base md:text-lg leading-relaxed">
                Aurélie Dariel is an experimental and behavioral economist currently an Adjunct Associate Professor in the Division of Social Science at NYU Abu Dhabi. She holds a PhD from Maastricht University and works on labor and gender topics using controlled experiments in the lab, online and in the field. Her recent research examines how men and women differ in willingness to compete, how risk attitudes matter, and how selection into lab studies can bias what researchers conclude about gender gaps.
              </p>
            </div>
          </div>
          <div className="mt-6 md:mt-8">
            <div className="bg-amber-100 rounded-3xl shadow-lg p-6 md:p-8 text-amber-800 hover:shadow-xl transition-transform duration-300 hover:scale-[1.02] min-h-[220px] md:min-h-[260px] max-h-[520px] overflow-y-auto">
              <h2 className="text-3xl md:text-4xl font-serif font-semibold mb-4">Dialog</h2>

              <h3 className="text-xl md:text-2xl font-serif font-semibold mt-4 mb-4">Personal and work related questions</h3>
              <div className="space-y-3 md:space-y-4 text-base md:text-lg leading-relaxed">
                <p><span className="font-semibold">Safar:</span> “Your path into behavioral economics seems unique. Was there a moment, or a person, that first sparked your curiosity about how psychology meets economics?”</p>
                <p><span className="font-semibold">Professor Dariel:</span> “Actually, I got interested in the field when I was a 15 year old teenager in high school. So, I really liked this topic at the university, and I was lucky enough to have very good teachers, and to find interest in it as well. So it goes both ways: you have to find an interest in the public and then to have a good teacher that is going to trigger some more interest. You know, I really wanted to study economics, so basically I've studied only economics in my life, and then you're talking about psychology and really I've always been interested in psychology and I've really added psychology in my topics in my work alongside. So yeah, I'm really purely an economist when it comes to my degree. I would say, I would read a lot of magazines and newspapers and that, I think is very important when you're young, not only to do what your parents and what teachers are telling you to do and what they are teaching you, but also to to go on your own and to have to be an independent learner. So I really loved it when we didn't have any, you know social media or anything, and the only thing you could learn is from books and newspapers. So back then, I remember I was reading a lot of “The Economist” and I learned a lot from all these newspapers. So yes, people, but also everything I was reading and doing on my own, quite the same by us. ”</p>

                <p><span className="font-semibold">Safar:</span> “ If you could go back to the times when you were just entering the field of economics,  what advice would you give to yourself or maybe what would you do differently?”</p>
                <p><span className="font-semibold">Professor Dariel:</span> “So it's an interesting question as well that I have not thought too much about and as I told you I was really into economics from an early age. I would do something more in my fields - study and gender. Because I'm teaching economics of gender, when I teach, when I talk about economics with my students, it's, you know, some fields are male dominated and other fields are female dominated. And actually, the field of economics is male dominated. I didn't feel that I was a minority within my field of study, but I noticed that later on when I started working teaching research and sometimes it's not easy to feel that you are part of a minority, you know. To say that I have great colleagues male and female. So yeah, sometimes, I was wondering if I had known that before when I was entering this if I had made the same choice or different choice or if I had acted differently, but I'm very happy I knew nothing, but sometimes that's what I reflect on, as well as to say that the field of economics is a very good field for anyone and it opens doors. That's why I also wanted to stay in this field because I knew that thanks to that I would have job opportunities. So you see, I studied economics and then I did some communication. So it really opened up doors and it teaches us how to think in a rigorous way within an empirical way. So I'm very grateful  I studied this field. And I really would encourage a lot of female and male students  into it and it's very wide you know if you want like macro you can like micro if you want sometimes you can also go to fields that are less math intense.Even though we all have to do good at math, but it's very very diverse, and you can end up doing many many things. So that's why I would say, like to be positive about this field”</p>
              </div>

              <h3 className="text-xl md:text-2xl font-serif font-semibold mt-4 mb-4">Discussion of: "Competitiveness, selection bias and gender differences among economics majors"</h3>
              <div className="space-y-3 md:space-y-4 text-base md:text-lg leading-relaxed">
                <p><span className="font-semibold">Safar:</span> “What first motivated you to investigate competitiveness and gender differences specifically among economics majors?”</p>
                <p><span className="font-semibold">Professor Dariel:</span> “It’s twofold. So, first there was an opportunity: our colleague was working in the Netherlands and he was teaching a course on economics for all the students. So it was an opportunity to study this population and we were interested in looking at … whether economists were different… Economics is a male dominated field, and a very competitive field. It is true that women have a tendency to [compete] less than men… Our first research question was selection bias. We had economic students all in the classroom…, mandatory…, they didn’t have to sign up…, they didn’t know they were involved in an experiment. 1,500 students in different rooms. We told them: “now you are here and there’s going to be an experiment”… And we wanted to see these people after—who would go to a lab experiment later on and whether those were the ones who had decided to compete in the past…It was driven by interest It’s both a methodological paper and a paper on economics students and their behavior.”</p>

                <p><span className="font-semibold">Safar:</span> “If a university economics department wanted to encourage more women to participate and thrive, what practical, low-cost interventions would you suggest — in course design, advising, or assessment?”</p>
                <p><span className="font-semibold">Professor Dariel:</span> “Yeah, I mean that’s a research question. …  First, you can have women teaching more… It also goes back to the role of motors… I was reading an article from England: to have more [economics] courses in high school and to start economics a bit earlier for everyone—girls and boys—and that may help women to study economics more… Also, sometimes people may be afraid of math… you can remove some constraints and some fears by teaching early on. Offering more diverse courses that will talk more maybe to female students and foster networking as well would be great.… Women have a tendency to network less than men. So networking sessions for women, conferences, maybe some groups would help. Though that’s a debate, you divide men and women which is not that good, many things could be done. We could try to have more balance.”</p>
              </div>

              <h3 className="text-xl md:text-2xl font-serif font-semibold mt-4 mb-4">Discussion of: "Conditional Cooperation and Framing Effects"</h3>
              <div className="space-y-3 md:space-y-4 text-base md:text-lg leading-relaxed">
                <p><span className="font-semibold">Abror:</span> “In this study, you showed that even when the framing changes, people’s responses still help predict their behavior. Could you walk us through how that works in simple terms?”</p>
                <p><span className="font-semibold">Professor Dariel:</span> “Framing is something that is done a lot in psychology… You just change something tiny in a way things are presented, and behaviors are going to change… From an economist point of view, if the incentives don’t change, we will behave the same way. But in my experiments, actually, the incentives are exactly the same… The only thing that changes is the way things are presented… You will have maybe more [free] riders contribute less because things are presented in a different way… , someone that is free-riding in one context, in another context may be not… Nevertheless, that can also predict behavior. It’s very difficult to know what people's preferences are if they are changing like that… We are much more dependent on the context, that’s called bounded rationality. A few things here and there can affect our brains in ways we don’t perceive.”</p>

                <p><span className="font-semibold">Abror:</span> “How does this research change the way you personally look at cooperation in everyday life?”</p>
                <p><span className="font-semibold">Professor Dariel:</span> “It was nice to see, so here it's really this topic of you know the hypothesis that economists have. It's like people are selfish so you just want to maximize your own wellbeing, your own profits, your own utility function if you are an individual and it was nice to see through this paper even though you see that we are it's easy to influence people and people are not going to be that stable maybe their preferences, but people are not riders, you know, if I have someone else that is nice in front of me I'm also going to be nice and so it really shows us, and what we learn, and what I've learned in this research is that: You know,  what I was taught when I was 15, 16 and all these hypotheses, you know,  economic that, you know, people are are selfish. Well, actually, no. They have social preferences. Individuals exhibit social preferences and that's what I see and I show in this paper even though you know the way we test that may be sensitive as well. So it's sometimes not too easy to measure to what extent people are selfish or not. That's also a take away from this paper. It's very difficult to measure what is selfishness. How can you say that someone is selfish? So that's a way to measure it through this game etc. But it's very nice for human researchers to see that people are not that selfish. You're going to be selfish if maybe everyone around you is selfish because you don't have the choice. So you see that's why you're a conditional cooperator. So if you are selfish around you, you will be selfish. But if everyone is very good, you're going to also be good. So that's how you maximize your utility function by adding people in your function. You're not the only one. So it's very nice to work on this field of research on social preferences to see that people are not generously selfish. And not right just because they want to influence because maybe something is behind it.”</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default People;
