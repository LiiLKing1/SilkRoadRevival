import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import homeCamelImage from '../assets/home-camel.png';
import logoImage from '../assets/logo.jpg';
import Modal from '../components/Modal';
import PeopleTemplate from '../components/PeopleTemplate';
import LogoCarousel from '../components/LogoCarousel';
import AboutUs from './AboutUs';
import firstAvatar from '../assets/images/photo_2025-10-10_17-11-16.jpg';
import timothyGuinnane from '../assets/images/Timothy Guinnane.jpg';
import CommentsSection from '../components/CommentsSection';
import markMontgomeryImage from '../assets/images/Mark Montgomery.jpg';
import janSchymikImage from '../assets/images/Jan Schymik.jpg';
import johannesHaushoferImage from '../assets/images/Johannes Haushofer.jpg';
import madhavAneyImage from '../assets/images/Madhav Aney.jpg';
import haonanZhouImage from '../assets/images/Haonan Zhou.jpg';
import anastasiyaZavyalovaImage from '../assets/images/Anastasiya Zavyalova.jpg';
import tylerRansomImage from '../assets/images/Tyler Ransom.jpg';
import toddPugatchImage from '../assets/images/Todd Pugatch.jpg';
import evanTaylorImage from '../assets/images/Evan J. Taylor.jpg';
import bruceSacerdoteImage from '../assets/images/Bruce Sacerdote.jpg';
import jeanImbsImage from '../assets/images/Jean Imbs.jpg';
import simonEssigAbergImage from '../assets/images/Simon Essig Aberg.jpg';
import karenMacoursImage from '../assets/images/Karen Macours.jpg';
import johnDuffyImage from '../assets/images/John Duffy.jpg';
import stephenTerryImage from '../assets/images/Stephen Terry.jpg';
import patrickFrancoisImage from '../assets/images/Patrick Francois.jpg';
import sarahJacobsonImage from '../assets/images/Sarah A. Jacobson.jpg';
import stevenMelloImage from '../assets/images/Steven M. Mello.jpg';
import eliasPapaioannouImage from '../assets/images/Elias Papaioannou.jpg';
import robertWillardImage from '../assets/images/Robert Willard.jpg';
import markWhitmeyerImage from '../assets/images/Mark Whitmeyer.jpg';
import Footer from '../components/Footer';

const Home = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentCommentIndex, setCurrentCommentIndex] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  // Auto-play carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentCommentIndex((prev) => (prev >= 4 ? 0 : prev + 1));
    }, 4000); // Change every 4 seconds

    return () => clearInterval(interval);
  }, [currentCommentIndex]);

  // Shrink/expand navbar on scroll
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(null);
  const [activeContent, setActiveContent] = useState(null);
  const onCircleClick = (idx) => {
    if (idx === 0) {
      const content = {
        videoId: 'wG-46q0XaKw',
        watchUrl: 'https://youtu.be/wG-46q0XaKw?si=un-2nbgYrbxEPSUM',
        aboutTitle: 'Mark Montgomery',
        aboutText: `Mark Montgomery is a professor Emeriti of economics at Grinnell College in Iowa. Before joining Grinnell in 1989, he earned his Ph.D in economics from the University of Wisconsin-Madison in 1982. He teaches courses in fields such as mathematical economics, the economics of education, and environmental economics. Over his career, Prof. Montgomery has published widely. His research has appeared in top journals (for example, Review of Economics and Statistics, Journal of Urban Economics, Journal of Environmental Economics and Management, etc.)`,
        avatar: markMontgomeryImage,
        sections: [
          {
            title: 'Personal and work-related questions',
            entries: [
              { speaker: 'Safar', text: `What first attracted you to economics as a field, and who were your mentors or role models?` },
              { speaker: 'Professor Montgomery', text: `That's an interesting question. Many years ago when I was in college which I started in 1971 more than 50 years ago, I took it in political science. I majored in political science. And I wasn't very satisfied with political science. It was all this boring reading, you know, it drove me kind of crazy. But I took an economics course because I was interested in looking at the difference between capitalism and socialism. And I just got fascinated by what seemed to me to be the rigor of the discipline. A lot of graphs, a lot of equations, you know, what seemed to be more precise and more logical and less speculative in analyzing social phenomena. So I kind of got seduced by that and I ended up minoring in economics.` },
              { speaker: 'Safar', text: `You have worked on topics ranging from education, entrepreneurship and environmental economics to international adoption. How do you choose research topics, and how do these diverse areas connect?` },
              { speaker: 'Professor Montgomery', text: `The truth is not very glamorous. I’m an empiricist, as most economists are. I crunch numbers for a living. I run regression models predicting things. And if I got my hands on a good data set, a data set that other scholars had not drained of all of its juice, so to speak, then I would write something in that area. I’m basically a scavenger, like a scavenger wandering through the forest and when it comes across a corpse of any animal, if it’s still edible, it eats that animal, whatever is available. I don’t think that’s the way most people do [science], but it has been great for me and I’ve learned a lot of things in a lot of different areas. I also had a lot of fun manipulating data on a wide range of topics.` },
            ],
          },
          {
            title: 'Discussion of Professor’s Research Paper: What kind of capital do you need to start a business, Financial or Human?',
            entries: [
              { speaker: 'Safar', text: `What inspired you and your co-authors to study the roles of human vs. financial capital in new businesses?` },
              { speaker: 'Professor Montgomery', text: `It goes back to what I told you. I worked on this project when I was in a consulting firm in Washington for a year and it provided an extraordinary data set that nobody else had. Nobody else had anything like it. It was an idea by the Department of Labor, which frankly I do not think was a very good idea, but it encouraged people, when they got unemployed, rather than take a monthly stipend, to take all of their six months of benefits in a lump sum and try to start a business. So they surveyed something like 700 people who were allowed to do that and other people who were not. So, you had a classic experiment: you had a treatment and a control group and these people were trying to start businesses and you could observe them. As I said in the paper, it was like a horse race, everybody starts at the starting line, at the same time, in a few geographic areas, so you are really controlling for what’s happening in the local economy, and then you follow them for a couple of years and see what happened. That was an extraordinary thing to me. I didn’t know anybody doing that. So we looked at it that way. These people have some skills, some education, and they also have a little bit of money from the lump sum. We also knew something about their private assets. So, who succeeded? The other thing is nobody anywhere that I know of was able to look at people who tried to start a business and failed. If you find a data set and it's very interesting and you start thinking what could I learn from this data set? What study could I create? And this is an example of that. That's very interesting.` },
              { speaker: 'Safar', text: `You measured success in a few ways (survival after 21 months, having revenue, etc.). How did you decide on these measures, and do you think different definitions might yield different insights?` },
              { speaker: 'Professor Montgomery', text: `Sure. I mean, we did the best we could. These people you could not follow these people for 10 years. The government spent millions of dollars on this study, but it didn't spend tens of millions of dollars. And it was a, you know, a goodsized sample, okay, but not thousands of people. And so you had to in any empirical study, anything you do that you study with data will have limitations. The data will never be what you want them to be. Often they will be infuriatingly close to what you want them to be, but they are not quite there. So what you do as opposed to the science of doing econometric analysis is figuring out how to squeeze whatever you can out of the data while dealing with its limitations. And that is an example here. We've had this demonstration, followed them for a certain period of time and that is all we had to work with. We do not know if some of those businesses went on to make people incredibly wealthy, or if they failed and they gave up but you know you don't, you don't observe them for that long. So it's a limitation of the study and all empirical studies have limitations.` },
            ],
          },
          {
            title: 'Discussion of Professor’s Research Paper: Back to School: An Application of Human Capital Theory for Mature Workers',
            entries: [
              { speaker: 'Abror', text: `This may be a broader question, but your work made me think—should we as a society rethink the idea that education is something you only do in your 20s? Do we need a cultural shift where returning to school at 40 or 50 is viewed as normal, or even encouraged?` },
              { speaker: 'Professor Montgomery', text: `Well the idea is that more and more, in America, for example, there are lots of prestigious universities. You could name them as well as I could. Harvard, Princeton, Yale, okay? And there are a lot of these little so-called community colleges which have absolutely no prestige whatsoever. They are two-year schools. They'll take pretty much anybody who shows up. So, you don't go there to get a degree so you can then brag about your community college degree and get a job on Wall Street. That doesn't work. Okay? But what those places do is they give a lot of training on working skills. You can start learning to be a nurse, for instance, okay.  You can learn some carpentry or electrician training. A lot of that stuff. And I think it's going to be in some ways more and more important in creating new skills for people who are displaced by technology. The Economist magazine said that in some ways the community colleges are the jewels of the American education system. You say what are the jewels of education? Well, Harvard, Princeton, Yale, those are jewels of the research part of that. But the community colleges, they know what people locally need to learn and they teach it to them. And I think these will become more important as people, you know, as they get more wealthy and they are able to take some time and there is a lot of incentive to train as you get older. It is harder for older people to go to school, but it may become more and more necessary as technology advances. We don't know. It's a hypothesis.` },
            ],
          },
          {
            title: 'Professional Advice for youngsters',
            entries: [
              { speaker: 'Safar', text: `For students like us who are exploring careers in economics, finance and policy. So what skill or perspectives do you think are especially important to develop right now at this moment? What should we do? Any advice?` },
              { speaker: 'Professor Montgonery', text: ` I think, the earlier you start learning statistics the better off you will be because 95% or more of economists are numbers crunchers. We take data sets and we analyze them. If you can take advanced courses in statistics or what do they call them? AP courses - advanced placement. Yeah. If you have anything like that, do it. Learn math, learn statistics. When I was your age, I was afraid of math. I had to get over that to become an economist. And I now teach mathematical economics. It would never have occurred to me when I was your age that I could even consider teaching mathematical economics. I had to get over that hurdle. So, math and statistics, you are going to need them. Take them seriously. Study them. If you want to do economics, you must have it.` },
            ],
          },
        ],
      };
      setActiveIndex(idx);
      setActiveContent(content);
      setIsModalOpen(true);
    } else if (idx === 1) {
      const content = {
        videoId: 'hids20oN1U8',
        watchUrl: 'https://youtu.be/hids20oN1U8?si=-0porQF1ond4fF7H',
        aboutTitle: 'Jan Schymik',
        aboutText: `Professor Jan Schymik is a Professor of Economics at the University of Mannheim. He studies international trade, macroeconomics, and how firms organize—often looking at globalization, supply chains, and productivity. He earned his PhD at LMU Munich and was a Fulbright Visiting Scholar at Harvard Business School. Recent work includes industrial policy in rare-earth supply chains and evidence on the benefits of working from home during the pandemic.`,
        avatar: janSchymikImage,
        sections: [
          {
            title: 'Personal and early interest',
            entries: [
              { speaker: 'Q', text: 'Professor Schymik, what first drew you to the field of economics?' },
              { speaker: 'Professor Schymik', text: `When I finished high school, I wanted to study something about how people make decisions, and I was also interested in languages. With that in mind, I wasn’t initially drawn to economics; I thought working in a firm or a bank—something in business—was what I wanted, so that’s what I signed up for. But within a couple of weeks, I realized economics was what interested me more. At that time, I wasn’t as informed as you seem to be now—I didn’t really know what the field of economics was or what it involved. I went in with an uninformed decision and then quickly overturned it: in those first weeks I discovered my interest, took more economics courses, and switched. Within economics, I was pretty early on drawn to international economics—both trade and international microeconomics more broadly. These are big-picture phenomena, but they’re driven by microeconomic agents making daily decisions that then aggregate up to macroeconomic responses. That interaction between individual choices and large-scale outcomes is what I found very compelling from the start.` },
            ],
          },
          {
            title: 'How branches intersect (industrial policy)',
            entries: [
              { speaker: 'Q', text: 'Your research works at the intersection of economics, international economics, and industrial organization. So how do you see all those branches of economics intersect?' },
              { speaker: 'Professor Schymik', text: `One part where we see them intersect quite clearly is industrial policy. Industrial policy is, broadly, when governments support specific firms or industries in sectors they deem strategically important, in order to help them grow. There are good textbook arguments for doing so. For example, the infant-industry idea: a sector can become very productive once it grows above a certain size threshold, but negative externalities, coordination problems, or financing frictions hold it back. If the government intervenes, it can push the economy toward a better, more efficient equilibrium. This clearly connects the macro and international parts because it affects the aggregate economy. Some of these sectors are very large, and we have input–output linkages. In particular, when a sector is seen as strategically important, it often supplies inputs to other industries that are themselves critical. It’s also related to international trade because some of the policies are implemented through trade instruments—think tariffs or certain export restrictions—and because industries in specific countries compete with those in other countries. Through this competition channel, you get the international component. A couple of decades ago, industrial policy was often seen as a kind of zero-sum or “beggar-thy-neighbor” approach. That view seems to be changing, and it has become more popular—both in research and among policymakers—to rethink this negative paradigm around industrial policy. This is one clear example of a field where you see interactions between international trade, macro, and industrial organization.` },
            ],
          },
          {
            title: 'Training and environments: LMU, Mannheim, Harvard',
            entries: [
              { speaker: 'Q', text: 'You have moved between LMU Munich and a Fulbright year at Harvard. What did each place add to your toolkit?' },
              { speaker: 'Professor Schymik', text: `These inputs are often not tangible day-to-day. From LMU Munich: think hard about why questions matter and how to explain work beyond a narrow subfield; strong emphasis on natural experiments and causal identification. From University of Mannheim: more structural and model-driven work; pair identification with mechanism and counterfactuals. From Harvard: access to people and ideas with low hierarchy; be generous with time for discussions, seek feedback early, and keep doors open across fields.` },
            ],
          },
          {
            title: 'Skills for emerging market researchers',
            entries: [
              { speaker: 'Q', text: 'Many from emerging markets want a roadmap for research. What skills should they develop and any resources?' },
              { speaker: 'Professor Schymik', text: `Get proximate to research: internships, RA work, study abroad, office hours. Most economics careers require a PhD—focus on entering a strong program and mastering fundamentals before specializing. Build bridges first through internships or RA roles at institutes or international organizations to create references and join active networks. Avoid cold-emailing to “enter a PhD program”—admissions are centralized. Focus on genuine connections and strong, formal applications.` },
            ],
          },
          {
            title: 'Discussion: Home Office During COVID-19 (Germany)',
            entries: [
              { speaker: 'Q', text: 'What first motivated you to study the costs and benefits of home office during COVID? Looking for a reason beyond "the pandemic happened".' },
              { speaker: 'Professor Schymik', text: `Two things: a clear policy need to quantify GDP losses of confinement and identify levers, and a combination of data/tools to deliver quick estimates. Use Dingel–Neiman’s WFH feasibility with Eurostat sectoral employment, merge with input–output multipliers to map confinement into GDP effects and bottlenecks.` },
              { speaker: 'Q', text: 'If another shock hits tomorrow, what rule should governments use to keep infections low while minimizing GDP loss?' },
              { speaker: 'Professor Schymik', text: `Prioritize sectors that are both central (high multipliers) and able to keep activity via WFH (small labor drop). If sector targeting isn’t feasible, apply the same logic regionally. Protect critical infrastructure but focus on multipliers and WFH capability.` },
            ],
          },
          {
            title: 'Discussion: Trading Tasks and the Organization of Firms',
            entries: [
              { speaker: 'Q', text: 'Give the main idea in simple terms.' },
              { speaker: 'Professor Schymik', text: `Trade increasingly involves tasks (intermediate inputs). Offshoring tasks changes firm organization and feeds back to aggregate outcomes; the core idea is that “trade in tasks” shapes how firms delegate and coordinate.` },
              { speaker: 'Q', text: 'In daily life, what does a more decentralized firm look like?' },
              { speaker: 'Professor Schymik', text: `Measured via survey on who makes decisions (prices, hiring, strategy). Higher scores indicate decisions at local levels. A more decentralized firm delegates many decisions to middle/local management.` },
              { speaker: 'Q', text: 'Which offshored tasks most strongly shift decision power away from HQ?' },
              { speaker: 'Professor Schymik', text: `Offshoring production tasks reduces variable costs and consistently pushes toward more delegation. Offshoring managerial tasks reduces fixed costs and can change market structure, making effects on decentralization ambiguous.` },
            ],
          },
        ],
      };
      setActiveIndex(idx);
      setActiveContent(content);
      setIsModalOpen(true);
    } else if (idx === 2) {
      const content = {
        layout: 'side',
        videoPosition: 'left',
        videoId: 'HH5nUf__cpE',
        watchUrl: 'https://youtu.be/HH5nUf__cpE?si=mN2j_P6RI3c5wMuX',
        aboutTitle: 'Johannes Haushofer',
        aboutText: `Johannes Haushofer is a Cornell economist who blends development economics with behavioral science. He's best known for large field experiments on cash transfers in East Africa, showing how unconditional cash affects consumption, assets, stress, and even community spillovers. His broader theme: how poverty and psychological pressure shape everyday decisions—and which policies actually change them. He founded the Busara Center in Nairobi to run world-class experiments in real markets, and co-founded Malengo to help talented students access affordable universities abroad. He also sparked the "CV of Failures" movement, making academia more honest about rejection. With training in both neurobiology and economics, Haushofer brings lab-level rigor to questions that matter for governments, NGOs, and families.`,
        avatar: johannesHaushoferImage,
        sections: [
          {
            title: 'Part 1 — Origins and motivation',
            entries: [
              { speaker: 'Q', text: 'Professor Haushofer, what first led you to the field of economics—was there a moment when you realized this is what you want to do for the rest of your life?' },
              { speaker: 'Professor Haushofer', text: 'I remember it clearly. I was a neuroscience PhD student in Boston, talking to my adviser about what I wanted to do with my life, and I realized that the neuroscience I was doing wasn’t “saving the world” enough for my taste. I was interested in conflict and thought about international relations or political science. My adviser asked, “Don’t many conflicts have economic roots?” I agreed, and that nudged me toward economics as a useful lens for understanding conflict. At the same time, I was thinking about poverty, which to me has always been the world’s biggest problem—and one that also underlies issues like conflict and even climate change. This was right when the Poverty Action Lab (J-PAL) at MIT was getting started, running randomized experiments in low-income settings to test what works and how. Discovering that you could combine scientific rigor with real impact on people’s lives was fascinating. Those two threads together convinced me I needed to study economics. I started taking math and economics classes and eventually did a PhD.' },
              { speaker: 'Q', text: 'Do you do research for social good, for your own intellectual curiosity, or something else?' },
              { speaker: 'Professor Haushofer', text: 'There’s a deep philosophical question about whether working for the social good is ultimately self-serving. I do enjoy that this work can have impact, but I like to think a significant part of my motivation is genuinely about social good. I grew up seeing poverty as an enormous problem we must address. Economics offered an amazing toolbox to do that. The driving motivation is that this approach can durably improve people’s well-being.' },
            ],
          },
          {
            title: 'Busara Center (Nairobi)',
            entries: [
              { speaker: 'Q', text: 'You helped build the Busara Center in Nairobi so researchers could run high-quality studies with real participants in real markets. What problem were you trying to help solve?' },
              { speaker: 'Professor Haushofer', text: 'Much behavioral science was being done in WEIRD settings (Western, Educated, Industrialized, Rich, Democratic). Busara broadened the horizon to typical world populations and created a tighter lab–field loop in development research: test ideas locally in the lab, take them to the field, then clarify mechanisms afterward.' },
            ],
          },
          {
            title: 'Teaching vs Research',
            entries: [
              { speaker: 'Q', text: 'How do you balance the responsibility of teaching while writing high-quality research? Which is more important: teaching the known or exploring the unknown?' },
              { speaker: 'Professor Haushofer', text: 'I balance it badly, like many academics. They’re twin goals that inform each other. I learn a lot from students, especially PhDs; active research makes teaching richer. I wouldn’t want to do one without the other.' },
            ],
          },
          {
            title: 'NGO: Malengo',
            entries: [
              { speaker: 'Intro', text: 'Malengo opens affordable international university paths for talented students from low-income countries, with end-to-end support and first-year mentoring.' },
              { speaker: 'Q', text: 'You co-founded Malengo, betting on international education as a path to big life returns. What evidence persuaded you this pathway delivers durable gains? How do you address “brain drain” concerns?' },
              { speaker: 'Professor Haushofer', text: 'We built an RCT into Malengo. The flagship sends students from Uganda to Germany for bachelor’s degrees. Students can work part‑time while studying; incomes rise several‑fold already and likely more after graduation. Remittances, role‑model effects, and human-capital responses suggest brain‑gain benefits outweigh losses; ethically, restricting movement is problematic.' },
              { speaker: 'Q', text: 'Why Germany and what successes so far?' },
              { speaker: 'Professor Haushofer', text: 'Germany has tuition‑free universities, many English‑taught programs, and a strong labor market. Uganda’s high‑school degree qualifies for entry. We have ~250 university students and ~250 in TVET tracks. Early successes include our first bachelor’s graduate starting a master’s and a student entering medical school after German proficiency.' },
            ],
          },
          {
            title: 'Research: Unconditional Cash Transfers (Kenya)',
            entries: [
              { speaker: 'Q', text: 'What first motivated you to study unconditional cash transfers in rural Kenya?' },
              { speaker: 'Professor Haushofer', text: 'To study the relationship between income and psychological well‑being credibly, we needed an exogenous, randomized change in income. Unconditional cash via GiveDirectly provided an ideal setting and a compelling intervention.' },
              { speaker: 'Q', text: 'You tested two transfer sizes (~$400 PPP and ~$1,500 PPP). How did you decide amounts and the stream vs lump-sum trade-off?' },
              { speaker: 'Professor Haushofer', text: 'Amounts were informed guesses initially. Doubling amounts roughly doubled effects with some concavity; streams raise consumption, lump sums raise assets. There’s no single “right” amount—coverage vs depth trade‑off matters.' },
            ],
          },
        ],
      };
      setActiveIndex(idx);
      setActiveContent(content);
      setIsModalOpen(true);
    } else if (idx === 3) {
      const content = {
        layout: 'side',
        videoPosition: 'left',
        videoId: 'rDIr62l-sT4',
        watchUrl: 'https://youtu.be/rDIr62l-sT4?si=IFNeK7kkwaBwoeqw',
        aboutTitle: 'Madhav S Aney',
        aboutText: `Today's guest is Madhav S. Aney, an Associate Professor of Economics at Singapore Management University's School of Economics. Madhav is an applied microeconomist whose work sits at the intersection of political economy and law and economics—including studies on decree powers in parliamentary systems and how political connections affect the resolution of financial distress. He earned his PhD in Economics from the London School of Economics. At SMU, he teaches Development Economics and Economic Development in Asia. In today's program we slightly change the agenda and go over the works taught in his course, but before that we ask some personal and work-related questions.`,
        avatar: madhavAneyImage,
        sections: [
          {
            title: 'Personal and work related questions',
            entries: [
              { speaker: 'Safar', text: 'What first drew you to economics—was there a moment when it “clicked”? A person or moment that made you pursue this field?' },
              { speaker: 'Professor Aney', text: 'There was no single person. My first degree was in law, and I expected to practice. My father, also a lawyer, encouraged me to study something else first. I did a master’s in economics and enjoyed it. Many friends were applying to PhD programs, so I tried as well and drifted into academia. By the time you are in a PhD, academia becomes a natural path. There was never a detailed plan.' },
              { speaker: 'Abror', text: 'What is the problem in the world that your work quietly keeps trying to solve?' },
              { speaker: 'Professor Aney', text: 'I don’t think of it as “solving” problems in that ambitious sense. I’m curious about certain phenomena and try to understand them better with tools I value as an economist. You identify underexplored questions, look at data or models, and aim to add understanding. That’s my approach.' },
            ],
          },
          {
            title: 'Discussion of: “The colonial origins of comparative development”',
            entries: [
              { speaker: 'Safar', text: 'Why is this paper a core work in your MSc course?' },
              { speaker: 'Professor Aney', text: 'It was formative when I was in graduate school. It was among the first papers to identify causal effects of institutions on economic outcomes and to show how to think about causality and extract it from data. Correlations between property-rights protection and GDP are easy to show; the hard part is separating causality from confounders like geography. This paper took that challenge seriously and proposed credible ways to identify the causal link.' },
              { speaker: 'Safar', text: 'In one clear story, how did safer places for European settlers lead to different rules, behavior, and incomes today?' },
              { speaker: 'Professor Aney', text: 'The idea is to find variation in institutions that is plausibly exogenous. The paper argues settler mortality created such variation: where mortality was high, Europeans set up extractive institutions and left; where it was low (e.g., US, Canada, Australia, New Zealand), they settled and established institutions protecting property rights. If you buy this story, mortality affects institutional type, which affects long-run outcomes—helping identify the causal effect of institutions on income.' },
            ],
          },
          {
            title: 'Discussion of: “Reversal of Fortune: Geography and Institutions in the Making of the Modern World Income Distribution”',
            entries: [
              { speaker: 'Abror', text: 'Why argue institutions—not geography—explain why some countries are rich and others poor?' },
              { speaker: 'Professor Aney', text: 'The point is not that geography doesn’t matter, but that geography cannot explain the observed reversal: places prosperous centuries ago are poorer today, and vice versa. Geography is largely constant—latitudes don’t change—so it cannot generate that reversal. Something that changed must explain it; the argument is that colonial-era institutions were the game changer.' },
              { speaker: 'Abror', text: 'What are “extractive institutions,” in simple terms, and why are they damaging for long-run growth?' },
              { speaker: 'Professor Aney', text: 'Extractive institutions allow elites to take surplus from others—e.g., unchecked executive power that can expropriate assets. Poor property-rights protection reduces incentives to invest, start firms, and work hard. In the empirics, institutional quality is often measured by indices of property-rights protection rather than a detailed list of specific rules, but the core idea is weak constraints and appropriation undermine growth.' },
            ],
          },
        ],
      };
      setActiveIndex(idx);
      setActiveContent(content);
      setIsModalOpen(true);
    } else if (idx === 4) {
      const content = {
        videoId: 'j5jHBkuK43g',
        watchUrl: 'https://youtu.be/j5jHBkuK43g?si=-8vZMHFNgdSAiQxk',
        aboutTitle: 'Haonan Zhou',
        aboutText: `Haonan Zhou is an Assistant Professor of Finance at Hong Kong University's Business School (HKU). He studies international finance and macro—how exchange rates, global risk, and dollar funding shape real economies. Before HKU, he earned a PhD in Economics at Princeton and worked with institutions like the IMF and BIS; prior work includes covered interest parity deviations and dollar funding stress.`,
        avatar: haonanZhouImage,
        sections: [
          {
            title: 'Research journey and approach',
            entries: [
              { speaker: 'Q', text: 'What changed most in how you do research, and how do you approach questions from college to professor?' },
              { speaker: 'Professor Zhou', text: 'Undergrad was trial-and-error and replication. In the PhD you focus deeply on one or two questions for years and find the topic that truly interests you. As faculty, you balance interest with publishing and time management across multiple projects—multitasking becomes essential. The constant: pick questions you genuinely care about.' },
            ],
          },
          {
            title: 'Impact through students and advising style',
            entries: [
              { speaker: 'Q', text: 'Any students whose path surprised you? What advising style do you follow?' },
              { speaker: 'Professor Zhou', text: 'Still early in the PhD cycle, but students are strong and aspirational. We aim to increase their visibility via seminars and visits. Two lessons from my advisor: keep it simple—ask and answer the right question; and stay constructive—give positive feedback to keep momentum while calibrating direction.' },
            ],
          },
          {
            title: 'Balancing teaching and research',
            entries: [
              { speaker: 'Q', text: 'How do you balance producing research with teaching? Which is more important?' },
              { speaker: 'Professor Zhou', text: 'There is a trade-off, but I see synergy. Teaching Financial Markets and Institutions keeps me current and provides feedback loops to research; research enriches teaching with real-world relevance. Courses are partly standardized, and I add current materials, especially on FX and the international system.' },
            ],
          },
          {
            title: 'Discussion: Global Dollar Cycle',
            entries: [
              { speaker: 'Q', text: 'What should emerging markets learn when the dollar jumps?' },
              { speaker: 'Professor Zhou', text: 'Use the dollar index as a practical forecasting tool—global dollar strength predicts EM business cycles. Transmission works through broad dollarization: borrowing in USD and USD-invoiced trade/payment systems. Dollar appreciation raises real debt burdens and borrowing costs, creating contractionary pressure. Watch balance sheets and exposure to USD. Stablecoins may reinforce dollarization in weak-currency environments, making these lessons even more relevant.' },
            ],
          },
        ],
      };
      setActiveIndex(idx);
      setActiveContent(content);
      setIsModalOpen(true);
    } else if (idx === 5) {
      const content = {
        videoId: 'kguey5ftPRw',
        watchUrl: 'https://youtu.be/kguey5ftPRw?si=Ae9STCSq7_PvqCL-',
        aboutTitle: 'Anastasiya Zavyalova',
        aboutText: `Anastasiya Zavyalova is an Associate Dean for Degree Programs and Associate Professor of Strategic Management at Rice University's Jones Graduate School of Business. She studies how organizations earn, lose, and repair social approval—reputation, stigma, and celebrity—especially during scandals and crises. Her work includes how firms should respond after wrongdoing, industry spillovers to innocent companies, when reputation cushions or attracts scrutiny after crises, and how governments manufacture stigma. She is also an International Research Fellow at Oxford's Centre for Corporate Reputation and an Associate Editor at Academy of Management Review. At Rice she teaches Reputation & Crisis Management and ESG Issues in Strategy.`,
        avatar: anastasiyaZavyalovaImage,
        sections: [
          {
            title: 'Origins: Why reputation and crises?',
            entries: [
              { speaker: 'Safar', text: 'Your work focuses on how firms earn, lose, and repair reputation. What first led you to choose reputation and crises as your focus?' },
              { speaker: 'Professor Zavyalova', text: 'I was long interested in the “dark side” of business, influenced by growing up in the Soviet Union and seeing my family lose savings. Over time this evolved from business ethics to organizational reputation and celebrity—intangible assets and what stakeholders think about companies, especially visible during bubbles and crises.' },
            ],
          },
          {
            title: 'Balancing research and teaching',
            entries: [
              { speaker: 'Abror', text: 'How do you balance producing research with teaching? Which matters more: teaching the known or exploring the unknown?' },
              { speaker: 'Professor Zavyalova', text: 'In R1 institutions, careers hinge on novel, impactful research, but good teaching matters and both can reinforce each other. I bring current and even unpublished research into class to get practitioner feedback, and teaching plus conferences often inspire new ideas.' },
            ],
          },
          {
            title: 'Reputation as a Benefit and a Burden?',
            entries: [
              { speaker: 'Safar', text: 'Outside universities, what are practical proxies for high vs. low identification?' },
              { speaker: 'Professor Zavyalova', text: 'Look at engagement and behavior: e.g., regular church attendance vs. occasional (religion); strong brand communities like Apple or Harley‑Davidson (for‑profit); social media advocacy. Also consider disidentification—vocal opponents define themselves against a firm.' },
              { speaker: 'Safar', text: 'How would social media amplification change insider rally vs. outsider backlash? Will effects last longer?' },
              { speaker: 'Professor Zavyalova', text: 'We find amplification and polarization via algorithms that feed preferences; stakeholder views solidify. Durability depends on crisis type, but today’s fast news cycle can shorten attention, although some crises can still spiral quickly and persist.' },
            ],
          },
          {
            title: 'Managing the Message after Wrongdoing',
            entries: [
              { speaker: 'Abror', text: 'When an industry scandal splashes onto a clean firm, what actions help signal “we are safe and different” without sounding defensive?' },
              { speaker: 'Professor Zavyalova', text: 'Distinguish technical/substantive vs. symbolic/ceremonial actions. If you are culpable, prioritize technical actions that address root causes (investigate, fix, communicate). With spillovers, understand “safety in numbers” vs. “guilt by association.” Choose actions that credibly differentiate while addressing stakeholder concerns.' },
            ],
          },
        ],
      };
      setActiveIndex(idx);
      setActiveContent(content);
      setIsModalOpen(true);
    } else if (idx === 6) {
      const content = {
        videoId: 'Y4xSQctjB4A',
        watchUrl: 'https://youtu.be/Y4xSQctjB4A?si=cYwLj9MnaCSHDzY7',
        aboutTitle: 'Tyler Ransom',
        aboutText: `Tyler Ransom is an Associate Professor of Economics at the University of Oklahoma. He works in labor economics, economics of education, and urban economics—often combining structural/applied micro with modern machine-learning tools. Recent work spans college admissions (e.g., legacy and athlete preferences at elite universities, such as Harvard) and how moving costs shape worker mobility in U.S. labor markets. He is also a Fellow of the Global Labor Organization.`,
        avatar: tylerRansomImage,
        sections: [
          {
            title: 'Origins — Interest in Economics',
            entries: [
              { speaker: 'Safar', text: 'What first sparked your interest in Economics?' },
              { speaker: 'Professor Ransom', text: `My father was an economics professor, so I grew up around academia. I enjoyed intro economics, did well, and a professor encouraged me to consider a PhD. In grad school I discovered I really liked programming and research—and that set my path.` },
            ],
          },
          {
            title: 'Connecting Labor, Education, and Urban Economics',
            entries: [
              { speaker: 'Abror', text: 'Your research spans Labor, Education, and Urban. How do these connect in your work?' },
              { speaker: 'Professor Ransom', text: 'Human capital is the unifying idea. Education is a major form, but not the only one. People have different skills and comparative advantages. I study how skills translate into life outcomes—both monetary and non‑monetary—and how choices about schooling, jobs, and where to live shape well‑being.' },
            ],
          },
          {
            title: 'Selective migration, occupational choice, and wage returns to majors',
            entries: [
              { speaker: 'Abror', text: 'Is it especially important now to apply ML/econometrics/models to basic social issues?' },
              { speaker: 'Professor Ransom', text: 'Data are larger and richer; new sources keep appearing. That pushes toward better tooling—some of it coming from industry (e.g., e‑commerce) and spilling over to academia. With big data sets, you need ML and scalable econometrics to do credible policy analysis.' },
            ],
          },
          {
            title: 'Rule of Thumb: Major × Occupation × Location',
            entries: [
              { speaker: 'Safar', text: 'How should youngsters think about the bundle Major × Occupation × Location when comparing pay?' },
              { speaker: 'Professor Ransom', text: 'Start from your ideal life and work backward. Preferences over location, job, and pay differ—there are trade‑offs. Make a long‑term plan, revisit it, and choose paths that move you toward the mix you value. Tech makes success possible in many places, but temporary moves to build skills can help you return to your preferred location.' },
            ],
          },
          {
            title: 'Changes across cohorts: schooling and early work',
            entries: [
              { speaker: 'Abror', text: 'What advice for a student choosing between one more semester and a serious full‑time offer?' },
              { speaker: 'Professor Ransom', text: 'Case‑dependent, but taking the full‑time offer often makes sense if we take our results seriously. Early work builds skills and career capital; there can be academic costs to working while in school, so weigh the trade‑offs for your field.' },
            ],
          },
          {
            title: 'Why did returns to schooling fall for younger cohorts?',
            entries: [
              { speaker: 'Abror', text: 'After accounting for selection, younger cohorts see smaller returns to an extra year of school. What changed?' },
              { speaker: 'Professor Ransom', text: 'We focus on correcting selection, not mechanisms, but possible drivers include reduced demand in some fields, over‑education (credential oversupply), and credential inflation (needing a master’s to stand out). Standard supply–demand logic implies wages fall if supply outpaces demand.' },
            ],
          },
        ],
      };
      setActiveIndex(idx);
      setActiveContent(content);
      setIsModalOpen(true);
    } else if (idx === 7) {
      const content = {
        videoId: 'RPvUTrlBC4M',
        watchUrl: 'https://youtu.be/RPvUTrlBC4M?si=yyd3WHGG73aL8HiD',
        aboutTitle: 'Todd Pugatch',
        aboutText: `Todd Pugatch is an Associate Professor of Economics at the University at Buffalo (SUNY). His work spans development economics, labor economics, and the economics of education. He studies how to make education work better, in both U.S. colleges and low‑ and middle‑income countries, using randomized experiments and careful data to see what actually helps students learn and succeed.`,
        avatar: toddPugatchImage,
        sections: [
          {
            title: 'Origins — Why Economics',
            entries: [
              { speaker: 'Safar', text: 'What first drew you to the field of Economics? Was there an “open‑eyes” moment?' },
              { speaker: 'Professor Pugatch', text: 'A high‑school economics course and noticing stark income/wealth disparities across Massachusetts grabbed my attention. Economics offered a compelling lens on how resources are allocated and decisions made. I explored other fields in college, but consistently returned to economics, which later led me to development and education as key drivers of opportunity.' },
            ],
          },
          {
            title: 'Connecting development, labor, and education',
            entries: [
              { speaker: 'Abror', text: 'Your work spans development, labor, and education. How do they connect?' },
              { speaker: 'Professor Pugatch', text: 'Education is central to labor outcomes and often treated as a subset of labor economics. Differences in wages/occupations reflect education and training decisions. I study how people choose levels/types of education and how to make schooling more productive—especially in LMICs where potential returns are high.' },
            ],
          },
          {
            title: 'Entrepreneurship education and teacher training in Rwanda',
            entries: [
              { speaker: 'Safar', text: 'More students tried small businesses and fewer took wage jobs, yet average earnings didn’t rise. Why?' },
              { speaker: 'Professor Pugatch', text: 'Many students were already economically active. Induced entrepreneurship raised entry by ~5 p.p., but new small businesses at that age/skill level did not exceed the earnings of next‑best alternatives, so average income was unchanged in early years.' },
              { speaker: 'Safar', text: 'The entrepreneurship bump faded after a few years. Why, and would longer follow‑up change results?' },
              { speaker: 'Professor Pugatch', text: 'Timing matters: by 2021, the pandemic hurt small, in‑person businesses. Both groups’ entrepreneurship fell and converged. Induced entrants likely had weaker attachment and moved out when times got hard. Longer‑run effects are uncertain; high attrition in 2021 complicates future follow‑ups despite robustness checks.' },
            ],
          },
          {
            title: 'Improving School Management in LMICs — Systematic Review',
            entries: [
              { speaker: 'Abror', text: 'With limited formal power, which routines can principals control that reliably improve classrooms?' },
              { speaker: 'Professor Pugatch', text: 'Be present in classrooms: regularly observe full lessons, give feedback, set expectations on instruction and support for struggling students. Even with fixed curricula and hiring centralized, leaders can shape day‑to‑day teaching practices.' },
              { speaker: 'Abror', text: 'If you could add one companion reform—coaching, simpler assessments, or small grants—which would you pick?' },
              { speaker: 'Professor Pugatch', text: 'Stronger support from higher administrative levels. Districts/ministries can set priorities around learning, align incentives, and empower principals—amplifying school‑level management reforms.' },
            ],
          },
        ],
      };
      setActiveIndex(idx);
      setActiveContent(content);
      setIsModalOpen(true);
    } else if (idx === 8) {
      const content = {
        videoId: '-ZESZdHYg_Y',
        watchUrl: 'https://youtu.be/-ZESZdHYg_Y?si=NXRJk7VAcswRtSXU',
        aboutTitle: 'Evan J. Taylor',
        aboutText: `Evan J. Taylor is an Associate Professor of Economics at the University of Arizona's Eller College. His work lies at the intersection of labor economics, migration, and applied econometrics—using large historical datasets and careful causal methods to answer policy‑relevant questions. Projects include how migrant networks shape settlement, how schooling improvements show up decades later, and how big internal moves change life paths.`,
        avatar: evanTaylorImage,
        sections: [
          {
            title: 'Teaching vs. Research — What matters more?',
            entries: [
              { speaker: 'Abror', text: 'How do you balance research with teaching? What is more important to you: teaching the already known or exploring the unknown?' },
              { speaker: 'Professor Taylor', text: 'Teaching is one of my favorite parts of the job and probably the larger share of what I do: teaching the “already known.” Research on migration and economic history is exciting, but the longer‑run impact likely comes through students. Time management is demanding, but I typically balance both—there are enough hours in the day.' },
            ],
          },
          {
            title: 'Toolkit across fields',
            entries: [
              { speaker: 'Safar', text: 'Your work blends economic history, labor, health, and causal methods. How did you build a toolkit to move across fields without getting shallow?' },
              { speaker: 'Professor Taylor', text: 'Graduate school training (Michigan) was key—research craft, data management, organization. I’m energized by working across areas, but you shouldn’t spread yourself too thin. Cross‑field work sparks ideas while keeping depth through careful, sustained projects.' },
            ],
          },
          {
            title: 'The Long‑Run Health Consequences of Rural‑Urban Migration',
            entries: [
              { speaker: 'Abror', text: 'How much of the long‑run health effect is tied to occupational shifts? Any industries especially protective or harmful?' },
              { speaker: 'Professor Taylor', text: 'We lacked occupation data in this study, so it remains an open question. Evidence suggests industry matters: factory work can be harmful; women (often in services or not working) saw larger impacts. Higher‑ability men—more likely in professional jobs—showed no negative effects, while lower‑skill men did. This points toward occupation/industry as a plausible channel.' },
              { speaker: 'Abror', text: 'Urban exposure offers ideas and networks but may add stress. How do you weigh health costs against potential gains?' },
              { speaker: 'Professor Taylor', text: 'We don’t do a formal cost‑benefit exercise here—it’s hard to value amenities and heterogeneous preferences. By revealed preference, many movers likely improved overall welfare; most did not move back. Still, tradeoffs are real, and better parallel investments in health could mitigate costs.' },
            ],
          },
          {
            title: 'The Great Migration and Old‑Age Mortality',
            entries: [
              { speaker: 'Safar', text: 'In one sentence, what question were you trying to answer and why does it matter today?' },
              { speaker: 'Professor Taylor', text: 'We study a pivotal historical event to understand its long‑run health impacts—important for history and for today’s migration policy tradeoffs. I expected positive health effects from higher income and better hospitals, but results were negative—a reminder to pair economic opportunity with health investments (e.g., prevention). Whether the same holds today is unclear; smoking and conditions have changed.' },
            ],
          },
        ],
      };
      setActiveIndex(idx);
      setActiveContent(content);
      setIsModalOpen(true);
    } else if (idx === 9) {
      const content = {
        videoId: '5XkbJFHcRwY',
        watchUrl: 'https://youtu.be/5XkbJFHcRwY?si=D10Tc8GkW31EdHHs',
        aboutTitle: 'Bruce Sacerdote',
        aboutText: `Bruce Sacerdote is a Professor of Economics at Dartmouth College. His research centers on peer effects, education, child and youth outcomes, labor markets, and the economics of crime, typically using rich data and natural experiments. He is a Research Associate at the NBER (programs: Economics of Education, Law & Economics, Children & Families, Political Economy).`,
        avatar: bruceSacerdoteImage,
        sections: [
          {
            title: 'Origins — Why Economics',
            entries: [
              { speaker: 'Safar', text: 'What first drew you to Economics? Was there an “open‑eyes” moment?' },
              { speaker: 'Professor Sacerdote', text: 'As an undergrad, I was fascinated that economics ties together interest rates, growth, and labor markets and explains why prices move, why countries grow, and why returns to education differ. In grad school, I entered during a watershed: combining theory with empirics and an empirical revolution (e.g., credible use of emerging large datasets) showed how data can inform better policy.' },
            ],
          },
          {
            title: 'What NBER uniquely enables',
            entries: [
              { speaker: 'Abror', text: 'What does NBER enable in your research process?' },
              { speaker: 'Professor Sacerdote', text: 'It’s a large, active community across subfields, with rich interaction and proximity to Cambridge. It enables exchanges with top researchers—sharing data, techniques, conclusions—leading to co‑authorships and faster scientific progress versus working in isolation.' },
            ],
          },
          {
            title: 'Will the Stork Return to Europe and Japan?',
            entries: [
              { speaker: 'Safar', text: 'For non‑economists, what flips “careers vs kids” to “careers and kids,” and what changes first at home?' },
              { speaker: 'Professor Sacerdote', text: 'Explicitly sharing household duties; better childcare availability and subsidies; higher pay and/or support for childcare; and more flexible work (e.g., remote options). These lower frictions and social spillovers amplify uptake as norms shift.' },
              { speaker: 'Safar', text: 'If big employers want a playbook to raise births and retention without cutting profits, what would you pilot and how prove it works?' },
              { speaker: 'Professor Sacerdote', text: 'Pilot childcare subsidies or on‑site care plus flexible work where feasible. Measure retention and productivity for treated vs. controls. Where employers lose valued staff, these can be win‑wins; otherwise, seek tax deductions or policy support to avoid bearing external costs alone.' },
            ],
          },
          {
            title: 'The Economic Approach to Social Capital',
            entries: [
              { speaker: 'Abror', text: 'What motivated your approach and what has changed since?' },
              { speaker: 'Professor Sacerdote', text: 'Early interest in peer effects plus access to data; interactions across researchers mattered. Since then, data improved markedly and measured effects are often larger than suspected.' },
              { speaker: 'Abror', text: 'Why the mid‑life peak and later decline in social capital? What would isolate mechanisms?' },
              { speaker: 'Professor Sacerdote', text: 'Model: aging lowers net present value of returns to investments. Competing stories include fatigue/time constraints. Separate via natural variation (e.g., early retirees with abundant resources vs. physically active groups) and compare investment patterns holding health/time differentials constant.' },
            ],
          },
        ],
      };
      setActiveIndex(idx);
      setActiveContent(content);
      setIsModalOpen(true);
    } else if (idx === 10) {
      const content = {
        videoId: 'kOzo2fiuJ8s',
        watchUrl: 'https://youtu.be/kOzo2fiuJ8s?si=fSDLSRvJUnp-AWZQ',
        aboutTitle: 'Timothy Guinnane',
        aboutText: `Timothy Guinnane is a Philip Golden Bartlett Professor Emeritus of Economics at Yale and a leading economic historian. He studies how the rules and institutions of finance and business shape real economies—past and present. Trained at Haverford and Stanford, he joined Yale’s faculty in 1993 and has mentored generations of economists. Blending history, economics, and law in his works, he shows how smart institutional design can unlock enterprise and growth.`,
        avatar: timothyGuinnane,
        sections: [
          {
            title: 'Why Yale? What makes it special?',
            entries: [
              { speaker: 'Abror', text: 'You spent most of your career time at Yale (almost 3 decades). Why Yale? And, what is so special about this place?' },
              { speaker: 'Professor Guinnane', text: `They chose me—good academic jobs are rare. Yale stood out for its long tradition in economic history when many top departments didn’t emphasize the field. When the chance came, I jumped because Yale had a deep, genuine commitment to economic history.` }
            ]
          },
          {
            title: 'Why Germany as a laboratory?',
            entries: [
              { speaker: 'Safar', text: 'Much of your work centers on Germany—finance, firms, demographics. Why is Germany such a good laboratory for institutions and growth?' },
              { speaker: 'Professor Guinnane', text: `Germany’s legal and constitutional traditions differ from the Anglo‑Saxon world, giving useful variation for the questions I care about. There’s also a strong tradition of economic history in Germany; when I started, few economists worked on it, so there was room to contribute.` }
            ]
          },
          {
            title: 'Discussion of: “Putting the corporation in its place”',
            entries: [
              { speaker: 'Safar', text: 'Which design feature of PLLCs—exit rules, transfer restrictions, voting flexibility, or creditor protections—explains most of their appeal to smaller firms?' },
              { speaker: 'Professor Guinnane', text: `It’s the combination: limited liability plus capital lock‑in (owners can change but capital stays), which provides continuity versus partnerships. Shares are more easily transferred than in partnerships, making investment more attractive.` },
              { speaker: 'Safar', text: 'Where does the classic corporation clearly beat PLLCs so founders don’t over‑use the “middle form”?' },
              { speaker: 'Professor Guinnane', text: `When you want to go public and list shares. GmbH/PLLC can’t list. Even many private firms still choose the corporation for more liquid shares and other advantages, though it’s a puzzle given they remain private.` }
            ]
          },
          {
            title: 'Discussion of: “The economics of lending with joint liability: theory and practice”',
            entries: [
              { speaker: 'Abror', text: 'Before we go deeper, what is joint liability in simple terms, and how is it different from a normal individual loan?' },
              { speaker: 'Professor Guinnane', text: `A standard loan relies on collateral (e.g., a house). Joint liability uses guarantors: if you don’t repay, someone else does. The innovation in microfinance was reciprocal group guarantees among the poor. So, joint vs individual liability differs in whether peers guarantee one another.` },
              { speaker: 'Abror', text: 'When does individual liability beat joint liability so practitioners don’t over‑use the group model?' },
              { speaker: 'Professor Guinnane', text: `Individual liability works best when banks can identify borrowers and form their own relationships (e.g., credit histories). Joint liability helps when local communities know borrowers better than the bank and can screen/monitor.` },
              { speaker: 'Abror', text: 'What is self‑selection into groups and why does it raise repayment?' },
              { speaker: 'Professor Guinnane', text: `People choose partners they trust: good borrowers prefer other good borrowers to avoid covering others’ defaults. “Birds of a feather” sorting improves repayment by aligning incentives within the group.` },
            ]
          }
        ]
      };
      setActiveIndex(idx);
      setActiveContent(content);
      setIsModalOpen(true);
    } else if (idx === 11) {
      const content = {
        videoId: 'LutIYWtaOqg',
        watchUrl: 'https://youtu.be/LutIYWtaOqg?si=tEWEPxDUS5T_1uxU',
        aboutTitle: 'Jean Imbs',
        aboutText: `Jean Imbs is a Professor of Economics at NYU Abu Dhabi and a Global Network Professor at NYU. He works in international macro/finance and trade, studying how financial integration, specialization, and trade linkages shape business-cycle synchronization and openness. Before NYUAD, he was a Professor at the Paris School of Economics and a Research Director at France’s CNRS; earlier posts include London Business School and HEC Lausanne. He earned his PhD from NYU (after studies at HEC Paris).`,
        avatar: jeanImbsImage,
        sections: [
          {
            title: 'Part 1 — Consulting at ECB vs. Academia',
            entries: [
              { speaker: 'Abror', text: 'According to Gregory Mankiw, there are two career paths for economists. You have done both academia and consulting at the ECB. What did that look like day to day?' },
              { speaker: 'Professor Imbs', text: `There is no strict dichotomy. For academics with original research and policy relevance, central banks and institutions (ECB, IMF, World Bank, EC) naturally seek your expertise. Work there is a continuation of academic research. Private consulting has short horizons and goals I am less interested in; policy institutions are public and aligned with research horizons.` }
            ]
          },
          {
            title: 'Teaching — Intuition over Formalism',
            entries: [
              { speaker: 'Safar', text: 'How do you teach complex economic concepts to students?' },
              { speaker: 'Professor Imbs', text: `Economics offers a rigorous framework for messy real‑world choices. You can teach tools first and let intuition follow, or start from intuition then formalize. I default to intuition first—formalism should serve intuition. The other approach is also powerful; neither is universally superior.` }
            ]
          },
          {
            title: 'Utopia — Frictionless Benchmark and Redistribution',
            entries: [
              { speaker: 'Abror', text: 'What does a “Utopia” look like economically?' },
              { speaker: 'Professor Imbs', text: `Start from a frictionless benchmark: free movement of people and capital; prices adjust; externalities internalized. Market outcomes are first‑best in that model, but redistribution can and should address need without creating unnecessary frictions. Models are benchmarks to think clearly, not the world itself.` }
            ]
          },
          {
            title: 'Discussion of: “The First Global Recession in Decades”',
            entries: [
              { speaker: 'Safar', text: 'Will future recessions be similarly synchronized, or will forces like AI and geopolitics change the pattern?' },
              { speaker: 'Professor Imbs', text: `Typically, fragilities build (inflation, debt, asset prices), then a trigger tips economies over. Interconnectedness via supply chains helps shocks travel. COVID was uniquely global; otherwise, the trend toward “more global” isn’t crystal‑clear in data. The pattern—fragilities + trigger—likely remains.` }
            ]
          },
          {
            title: 'AI and International Trade',
            entries: [
              { speaker: 'Abror', text: 'Could AI in trade/finance prevent the next global crisis by making fully analyzed decisions?' },
              { speaker: 'Professor Imbs', text: `Crises aren’t just avoidable “mistakes.” Many triggers (oil shocks, geopolitical events) wouldn’t be prevented by AI. AI is a powerful tool for productivity, but it shouldn’t autonomously make every decision (e.g., asset trading).` }
            ]
          }
        ]
      };
      setActiveIndex(idx);
      setActiveContent(content);
      setIsModalOpen(true);
    } else if (idx === 12) {
      const content = {
        videoId: 'Hpf8bxqxZYc',
        watchUrl: 'https://youtu.be/Hpf8bxqxZYc?si=a1qDfXmeafvp2WlB',
        aboutTitle: 'Simon Essig Aberg',
        aboutText: `Simon Essig Aberg is a PhD student in Business Economics at Harvard Business School. He works in public economics and industrial organization, focusing on the nonprofit and philanthropic sector, policy design, and empirical methods. Recent work studies how tax rules shape giving by top donors using new data on U.S. family foundations, alongside projects in auctions and market design.`,
        avatar: simonEssigAbergImage,
        sections: [
          {
            title: 'Nonprofit metrics beyond dollars raised',
            entries: [
              { speaker: 'Q', text: 'Many organizations focus on total dollars raised. Which specific metrics should boards and donors track instead to improve real impact?' },
              { speaker: 'Simon', text: `Overhead rates are a poor performance metric—effective nonprofits must pay staff and leadership competitively, which shows up as overhead. RCTs are gold-standard but expensive and not scalable. A middle ground mixes local knowledge and experience with operational metrics (e.g., people served), triangulating impact without relying solely on overhead or only on RCTs.` }
            ]
          },
          {
            title: 'Choosing research ideas and when to drop projects',
            entries: [
              { speaker: 'Q', text: 'How do you decide which ideas to chase and which to drop? Any rule of thumb?' },
              { speaker: 'Simon', text: `Think in two dimensions: credibility/rigor of evidence and the novelty/importance of the question. Aim for the frontier, not the interior (weak methods on unexciting questions). Process: read news and literature to spot gaps, sketch the steps to answer, identify the one or two potential fail points, and focus on those. It’s normal to kill many projects and persist with the few that pass the critical tests.` }
            ]
          },
          {
            title: 'Program for young researchers',
            entries: [
              { speaker: 'Q', text: 'What should high‑school and undergrad students do to start “impactful economics” early?' },
              { speaker: 'Simon', text: `There’s huge learning‑by‑doing: start small projects, hit roadblocks, and learn as you go—complementing coursework. Read economic history and foundational works; modern papers can be technical, so mix in accessible books. The key is to build by doing and iterating.` }
            ]
          },
          {
            title: 'Discussion of: “Pulp Friction: The Value of Quantity Contracts in Decentralized Markets”',
            entries: [
              { speaker: 'Q', text: 'What motivated the study of quantity contracts in the pulp market?' },
              { speaker: 'Simon', text: `A co‑author’s industry contact revealed a puzzle: pulp is homogeneous yet isn’t allocated via centralized auctions—trade is organized with annual quantity contracts. Interviews and data pointed to logistical/search frictions: monthly spot trading would be a nightmare. Annual contracts mitigate these frictions; side spot trades fill residual needs.` }
            ]
          },
          {
            title: 'Discussion of: “Tax Elasticities of Top Donors: Evidence from Family Foundations”',
            entries: [
              { speaker: 'Q', text: 'Why study top donors and family foundations?' },
              { speaker: 'Simon', text: `Top donors account for a large share of giving, and U.S. tax subsidies are generous and regressive—mostly accruing to them. Foundations get immediate tax benefits upon contribution but can delay disbursement (5% minimum rule). We study how subsidies change contributions vs. disbursements to operating nonprofits.` },
              { speaker: 'Q', text: 'Why do contributions rise more than payouts (0.67 vs. 0.37 elasticity)? Policy implications?' },
              { speaker: 'Simon', text: `Higher subsidies raise contributions and also endowment sizes (many foundations aim for perpetuity or face frictions in allocating). Thus only a fraction of extra contributions becomes current disbursements. Policy trade‑off: foregone tax revenue scales with contributions; social benefit scales with disbursements—the gap informs optimal subsidy design.` }
            ]
          },
          {
            title: 'Feedback',
            entries: [
              { speaker: 'Simon', text: `This was great. I appreciated how your questions got to the core of the economics in both papers; they were insightful and well‑prepared.` }
            ]
          }
        ]
      };
      setActiveIndex(idx);
      setActiveContent(content);
      setIsModalOpen(true);
    } else if (idx === 13) {
      const content = {
        videoId: 'ExRc1hLba2c',
        watchUrl: 'https://youtu.be/ExRc1hLba2c?si=UUTYvinIQj1xb5CG',
        aboutTitle: 'Karen Macours',
        aboutText: `Karen Macours is a chaired professor at the Paris School of Economics and a senior researcher at INRAE (France’s National Institute for Agriculture, Food, and Environment). She earned her PhD at UC Berkeley. She works at the intersection of development and agricultural economics, studying how social programs, early‑childhood investments, and rural policies reduce poverty and raise productivity in low‑ and middle‑income countries. Her research is known for rigorous randomized evaluations—famously showing that Nicaragua’s conditional cash transfers improved young children’s cognitive development and health.`,
        avatar: karenMacoursImage,
        sections: [
          {
            title: 'Why development + agriculture? What the combo reveals',
            entries: [
              { speaker: 'Q', text: 'You sit at the intersection of development and agriculture (PSE and INRAE). What drew you to that focus and what can this combo answer that single‑field studies cannot?' },
              { speaker: 'Professor Macours', text: `Most of the poor in low‑income countries live in rural areas where incomes depend on agriculture and related activities. Rural households are exposed to climate and environmental change, macro shocks (e.g., fertilizer prices), and are central to food security. Because of market imperfections, policy design matters. The relevant questions cut across development and agriculture; affiliations reflect that scope rather than doing different types of research.` }
            ]
          },
          {
            title: 'Choosing research questions',
            entries: [
              { speaker: 'Q', text: 'What filters do you apply when picking projects—social good, career, or pure curiosity?' },
              { speaker: 'Professor Macours', text: `Start with “so what?”—will the answer inform a decision/policy/intervention? Many projects arise via partnerships with governments/NGOs; results should be useful whether positive, zero, or negative. Early fieldwork/qualitative work helps understand context and mechanisms (including why things may not work). Complex problems take time; we iterate between data, field insights, and modeling.` }
            ]
          },
          {
            title: 'Cash transfers and early childhood development (Nicaragua)',
            entries: [
              { speaker: 'Q', text: 'What first motivated the study of how cash transfers change parental behavior and children’s early cognitive development?' },
              { speaker: 'Professor Macours', text: `We engaged with Nicaragua’s Ministry of Social Protection after Mexico and Brazil launched CCTs. The question: can design adaptations protect households from shocks and sustain gains after programs end? Field observations of delayed child development pushed us to focus on early childhood—stimulation, nutrition, health, home environment. The evaluations show improvements during the intervention and persistence two years later.` }
            ]
          },
          {
            title: 'Cash vs home visiting vs preschool vs fortification',
            entries: [
              { speaker: 'Q', text: 'Which delivers more impact per dollar?' },
              { speaker: 'Professor Macours', text: `It depends on binding constraints and complementarities (nutrition, hygiene, WASH). Home visiting is powerful but costly; preschools benefit from scale and norm shifts; targeting ages matters (18–36 months vs older). Impacts at scale often attenuate, but smaller effects at scale can still be cost‑effective. Persistence is key and still being studied beyond a few long‑run trials.` }
            ]
          },
          {
            title: 'Seasonal migration and early childhood',
            entries: [
              { speaker: 'Q', text: 'In rural Nicaragua, why were early cognitive scores sometimes higher when mothers migrated seasonally?' },
              { speaker: 'Professor Macours', text: `Contrary to priors, quasi‑experimental evidence suggests two forces: extended families provide substitute care while migration relaxes tight income constraints. The result highlights the need to consider whole households (not only mothers) and context when thinking about early childhood investments.` }
            ]
          }
        ]
      };
      setActiveIndex(idx);
      setActiveContent(content);
      setIsModalOpen(true);
    } else if (idx === 14) {
      const content = {
        videoId: 'Tg5d-XMm_QY',
        watchUrl: 'https://youtu.be/Tg5d-XMm_QY?si=bfbNzJuYILoFQkyt',
        aboutTitle: 'John Duffy',
        aboutText: `John Duffy is a Professor of Economics at the University of California, Irvine. He works at the intersection of behavioral and experimental economics, macroeconomics, and game theory, often running lab experiments to test how people form expectations, coordinate, use money, and respond to policy.`,
        avatar: johnDuffyImage,
        sections: [
          {
            title: 'Part 1 — What is a macro model?',
            entries: [
              { speaker: 'Q', text: 'How would you explain a macroeconomic model to a simple person — what it is, what goes in, and what we hope to get out?' },
              { speaker: 'Professor Duffy', text: `A model is a structured story with actors (households, firms, banks, government) following rules. Their interactions yield an equilibrium. We can introduce shocks (taxes, pandemics) and see how outcomes change; it’s like a flight simulator for the economy.` }
            ]
          },
          {
            title: 'Teaching and engagement',
            entries: [
              { speaker: 'Q', text: 'What is your favorite course and how do you make economics engaging?' },
              { speaker: 'Professor Duffy', text: `Game theory and experimental economics. We play real games (auctions, coordination), then analyze behavior. Fairness and cooperation often emerge where pure money-maximization predicts otherwise—making economics feel concrete and intuitive.` }
            ]
          },
          {
            title: 'When projects stall',
            entries: [
              { speaker: 'Q', text: 'What do you do when a research project stalls?' },
              { speaker: 'Professor Duffy', text: `I don’t change the data or team; I rethink the question. Example: studying vaccine refusers’ risk attitudes found no difference vs acceptors. The focus shifted to a strong result: older adults are much more risk‑averse than younger adults—contrary to common assumptions about stability over the life cycle.` }
            ]
          },
          {
            title: 'Looking ahead',
            entries: [
              { speaker: 'Q', text: 'Which big questions excite you most?' },
              { speaker: 'Professor Duffy', text: `The future of money (CBDCs vs crypto and privacy), AI’s impact on labor (substitute vs complement), and improving economic education on non‑zero‑sum thinking.` }
            ]
          },
          {
            title: 'Cooperation and repeated interaction',
            entries: [
              { speaker: 'Q', text: 'What motivated your work on how the frequency of interaction shapes cooperation?' },
              { speaker: 'Professor Duffy', text: `Theory says repeated play can sustain cooperation. In random rematching with low stakes, cooperation breaks down; with fixed partners and no known end, cooperation emerges over time. Random matching undermines the social punishment needed to sustain cooperation.` }
            ]
          },
          {
            title: 'Why macro needs experiments',
            entries: [
              { speaker: 'Q', text: 'What does a lab experiment look like, and how does it inform policy?' },
              { speaker: 'Professor Duffy', text: `Participants make incentivized choices in controlled “virtual economies.” Control isolates causal effects (e.g., how expectations respond to policy). For anchoring inflation expectations, transparency and promises help little under trade‑offs; credible commitment stabilizes expectations in the lab—hard to implement in practice but policy‑relevant.` }
            ]
          },
          {
            title: 'Heterogeneous expectations',
            entries: [
              { speaker: 'Q', text: 'What key behavior do experiments reveal that models blur?' },
              { speaker: 'Professor Duffy', text: `Heterogeneity: some are forward‑looking, some adaptive, some trend‑chasing. This mix matters for bubbles and policy inertia; assuming uniform rationality leads to elegant but unrealistic models.` }
            ]
          },
          {
            title: 'Expectations and the economy',
            entries: [
              { speaker: 'Q', text: 'How do expectations move prices, wages, and spending?' },
              { speaker: 'Professor Duffy', text: `Expectations are the steering wheel. Positive‑feedback markets (e.g., stocks) can become self‑fulfilling; negative‑feedback markets (e.g., commodities) can reverse quickly via supply responses. Shocks can overwhelm plans; beliefs alone can drive outcomes in experiments.` }
            ]
          },
          {
            title: 'Feedback',
            entries: [
              { speaker: 'Professor Duffy', text: `I thought the questions were well posed and reflective of my work; they made me think about motivations—impressive preparation.` }
            ]
          }
        ]
      };
      setActiveIndex(idx);
      setActiveContent(content);
      setIsModalOpen(true);
    } else if (idx === 15) {
      const content = {
        videoId: 'MrTqbIYU1MU',
        watchUrl: 'https://youtu.be/MrTqbIYU1MU?si=V70ZO_-9czKLVsLx',
        aboutTitle: 'Stephen J. Terry',
        aboutText: `Stephen J. Terry is an Associate Professor of Economics at the University of Michigan and a Research Associate at NBER. He studies how firm-level decisions scale up to shape growth and business cycles—showing, for example, how short‑termism can suppress R&D and slow long‑run growth, how disaster-driven uncertainty dents output, and how credit markets can amplify booms and busts when investors overreact. He is a Co‑Editor of the Review of Economics and Statistics.`,
        avatar: stephenTerryImage,
        sections: [
          {
            title: 'Part 1 — Choosing research topics',
            entries: [
              { speaker: 'Q', text: 'How do you decide which ideas to chase and which to drop? What are your filters?' },
              { speaker: 'Professor Terry', text: `I look for three ingredients: (1) a transparent micro fact from strong firm‑level data, (2) embedding that mechanism in a macro model in a novel, required way, and (3) that embedding changes aggregate dynamics (growth, cycles, policy). It’s a micro‑to‑macro, ground‑up style.` }
            ]
          },
          {
            title: 'Inside the Fed during the Great Recession',
            entries: [
              { speaker: 'Q', text: 'What did you learn at the Kansas City Fed (2007–2009) that changed how you think about recessions?' },
              { speaker: 'Professor Terry', text: `Recessions linked to financial crises are much deeper due to fragile balance sheets. Informed by Bernanke’s work on the Great Depression, the Fed responded aggressively (e.g., QE, balance‑sheet policies), which likely helped avoid an even worse downturn.` }
            ]
          },
          {
            title: 'Really Uncertain Business Cycles — core idea',
            entries: [
              { speaker: 'Q', text: 'What is the main idea of “Really Uncertain Business Cycles”?' },
              { speaker: 'Professor Terry', text: `Using rich U.S. micro data, recessions are not only low‑activity periods; the dispersion/risk of plant‑level outcomes rises (uncertainty is countercyclical). In a model, higher uncertainty causes investment freezes, deepening recessions and muting policy responsiveness.` }
            ]
          },
          {
            title: 'Great Recession — triggers, spread, policy',
            entries: [
              { speaker: 'Q', text: 'In simple terms: what set it off, how did it spread globally, and what helped recovery?' },
              { speaker: 'Professor Terry', text: `Easy credit and subprime exposure were underestimated via complex securities. Failures in exposed institutions propagated fear through credit markets worldwide, combining with elevated uncertainty to create a deep, synchronized downturn. Aggressive policy responses helped prevent worse outcomes.` }
            ]
          },
          {
            title: 'Measuring firm‑level uncertainty',
            entries: [
              { speaker: 'Q', text: 'Which metrics do you use, and how do they move in recessions?' },
              { speaker: 'Professor Terry', text: `Proxy risk using the variance of firm‑level sales growth, stock returns, and establishment‑level TFP (output changes net of input changes). These second‑moment measures rise in recessions—consistent with higher uncertainty at the micro level.` }
            ]
          },
          {
            title: 'Feedback',
            entries: [
              { speaker: 'Professor Terry', text: `This sounds like an interesting interview series—good luck with the podcast.` }
            ]
          }
        ]
      };
      setActiveIndex(idx);
      setActiveContent(content);
      setIsModalOpen(true);
    } else if (idx === 16) {
      const content = {
        videoId: 'd9FIlBOL-pw',
        watchUrl: 'https://youtu.be/d9FIlBOL-pw',
        aboutTitle: 'Patrick Francois',
        aboutText: `Patrick Francois (UBC). His work spans development economics, political economy, norms and institutions, often focusing on mechanisms behind large cross-country differences and on how missions and intrinsic motivation shape public/nonprofit provision.`,
        avatar: patrickFrancoisImage,
        sections: [
          {
            title: 'Personal and work related questions',
            entries: [
              { speaker: 'Abror', text: 'Your research spans Development Economics, Political Economy, Norms and Institutions. How do these connect?' },
              { speaker: 'Professor Francois', text: `I came to political economy via development. When asking why some places are prosperous and others not, it’s hard to ignore institutions, power, and constraints (social, formal, cultural). I’m more interested in mechanisms and big differences than narrowly solving small, local problems—though those are important in their context.` },
              { speaker: 'Safar', text: 'Is it better to learn widely across disciplines or niche down early?' },
              { speaker: 'Professor Francois', text: `Master one discipline deeply, then engage other fields as needed for a specific question. It’s infeasible to fully learn multiple disciplines; it’s practical to learn relevant parts once you have a concrete topic.` }
            ]
          },
          {
            title: "‘Public service motivation’ as an argument for government provision",
            entries: [
              { speaker: 'Safar', text: 'What first sparked the idea that mission—not just money—can justify public or nonprofit provision?' },
              { speaker: 'Professor Francois', text: `A conversation sparked the idea that organizations that credibly don’t extract surplus (government, nonprofits) can harness intrinsic motivation. Residual claimancy can undermine intrinsic effort if workers feel their extra effort is monetized by others; credible commitment not to appropriate can outcompete purely profit‑motivated firms in mission‑driven settings.` }
            ]
          },
          {
            title: 'Selection vs motivation inside organizations',
            entries: [
              { speaker: 'Safar', text: 'Which matters more: selecting mission‑driven people or keeping them motivated once inside?' },
              { speaker: 'Professor Francois', text: `Both matter. Burnout and perceived exploitation can erode intrinsic motivation if effort doesn’t translate into valued outcomes. Good design helps workers see their effort tied directly to mission results while also selecting people whose missions align with the organization.` }
            ]
          },
          {
            title: 'Pro‑social Motivation and the Delivery of Social Services',
            entries: [
              { speaker: 'Abror', text: 'In practice (e.g., schools/clinics), how much can pro‑social motivation move results?' },
              { speaker: 'Professor Francois', text: `Hard to measure precisely. Consider academic leadership: we avoid high‑powered financial incentives so intrinsically motivated people take roles. If incentives dominate, we may attract misaligned motivations. Organizations try to balance low‑powered incentives with mechanisms that surface mission‑aligned leaders—an everyday design challenge.` }
            ]
          }
        ]
      };
      setActiveIndex(idx);
      setActiveContent(content);
      setIsModalOpen(true);
    } else if (idx === 17) {
      const content = {
        layout: 'side',
        videoPosition: 'left',
        videoId: 'k61gB963hHk',
        watchUrl: 'https://youtu.be/k61gB963hHk?si=GIE7_PhkKOqxYCzo',
        aboutTitle: 'Aurélie Dariel',
        aboutText: `Aurélie Dariel is an experimental and behavioral economist currently an Adjunct Associate Professor in the Division of Social Science at NYU Abu Dhabi. She holds a PhD from Maastricht University and works on labor and gender topics using controlled experiments in the lab, online and in the field. Her recent research examines how men and women differ in willingness to compete, how risk attitudes matter, and how selection into lab studies can bias what researchers conclude about gender gaps.`,
        avatar: firstAvatar,
        sections: [
          {
            title: 'Personal and work related questions',
            entries: [
              { speaker: 'Safar', text: 'Your path into behavioral economics seems unique. Was there a moment, or a person, that first sparked your curiosity about how psychology meets economics?' },
              { speaker: 'Professor Dariel', text: 'Actually, I got interested in the field when I was a 15 year old teenager in high school. So, I really liked this topic at the university, and I was lucky enough to have very good teachers, and to find interest in it as well. So it goes both ways: you have to find an interest in the public and then to have a good teacher that is going to trigger some more interest. You know, I really wanted to study economics, so basically I\'ve studied only economics in my life, and then you\'re talking about psychology and really I\'ve always been interested in psychology and I\'ve really added psychology in my topics in my work alongside. So yeah, I\'m really purely an economist when it comes to my degree. I would say, I would read a lot of magazines and newspapers and that, I think is very important when you\'re young, not only to do what your parents and what teachers are telling you to do and what they are teaching you, but also to to go on your own and to have to be an independent learner. So I really loved it when we didn\'t have any, you know social media or anything, and the only thing you could learn is from books and newspapers. So back then, I remember I was reading a lot of “The Economist” and I learned a lot from all these newspapers. So yes, people, but also everything I was reading and doing on my own, quite the same by us. ' },
              { speaker: 'Safar', text: ' If you could go back to the times when you were just entering the field of economics,  what advice would you give to yourself or maybe what would you do differently?' },
              { speaker: 'Professor Dariel', text: 'So it\'s an interesting question as well that I have not thought too much about and as I told you I was really into economics from an early age. I would do something more in my fields - study and gender. Because I\'m teaching economics of gender, when I teach, when I talk about economics with my students, it\'s, you know, some fields are male dominated and other fields are female dominated. And actually, the field of economics is male dominated. I didn\'t feel that I was a minority within my field of study, but I noticed that later on when I started working teaching research and sometimes it\'s not easy to feel that you are part of a minority, you know. To say that I have great colleagues male and female. So yeah, sometimes, I was wondering if I had known that before when I was entering this if I had made the same choice or different choice or if I had acted differently, but I\'m very happy I knew nothing, but sometimes that\'s what I reflect on, as well as to say that the field of economics is a very good field for anyone and it opens doors. That\'s why I also wanted to stay in this field because I knew that thanks to that I would have job opportunities. So you see, I studied economics and then I did some communication. So it really opened up doors and it teaches us how to think in a rigorous way within an empirical way. So I\'m very grateful  I studied this field. And I really would encourage a lot of female and male students  into it and it\'s very wide you know if you want like macro you can like micro if you want sometimes you can also go to fields that are less math intense.Even though we all have to do good at math, but it\'s very very diverse, and you can end up doing many many things. So that\'s why I would say, like to be positive about this field' },
            ],
          },
          {
            title: 'Discussion of “Competitiveness, selection bias and gender differences among economics majors”',
            entries: [
              { speaker: 'Safar', text: 'What first motivated you to investigate competitiveness and gender differences specifically among economics majors?' },
              { speaker: 'Professor Dariel', text: 'It’s twofold. So, first there was an opportunity: our colleague was working in the Netherlands and he was teaching a course on economics for all the students. So it was an opportunity to study this population and we were interested in looking at … whether economists were different…  Economics is a male dominated field, and a very competitive field. It is true that women have a tendency to [compete] less than men…  Our first research question was selection bias. We had economic students all in the classroom…, mandatory…, they didn’t have to sign up…, they didn’t know they were involved in an experiment. 1,500 students in different rooms. We told them: “now you are here and there’s going to be an experiment”… And we wanted to see these people after—who would go to a lab experiment later on and whether those were the ones who had decided to compete in the past…It was driven by interest  It’s both a methodological paper and a paper on economics students and their behavior.' },
              { speaker: 'Safar', text: 'If a university economics department wanted to encourage more women to participate and thrive, what practical, low-cost interventions would you suggest — in course design, advising, or assessment?' },
              { speaker: 'Professor Dariel', text: 'Yeah, I mean that’s a research question. …  First, you can have women teaching more… It also goes back to the role of motors…  I was reading an article from England: to have more [economics] courses in high school and to start economics a bit earlier for everyone—girls and boys—and that may help women to study economics more… Also, sometimes people may be afraid of math… you can remove some constraints and some fears by teaching early on.  Offering more diverse courses that will talk more maybe to female students and foster networking as well would be great.… Women have a tendency to network less than men. So networking sessions for women, conferences, maybe some groups would help. Though that’s a debate, you divide men and women which is not that good, many things could be done. We could try to have more balance.' },
            ],
          },
          {
            title: 'Discussion of: “Conditional Cooperation and Framing Effects”',
            entries: [
              { speaker: 'Abror', text: 'In this study, you showed that even when the framing changes, people’s responses still help predict their behavior. Could you walk us through how that works in simple terms?' },
              { speaker: 'Professor Dariel', text: 'Framing is something that is done a lot in psychology… You just change something tiny in a way things are presented, and behaviors are going to change… From an economist point of view, if the incentives don’t change, we will behave the same way. But in my experiments, actually, the incentives are exactly the same… The only thing that changes is the way things are presented… You will have maybe more [free] riders contribute less because things are presented in a different way… , someone that is free-riding in one context, in another context may be not… Nevertheless, that can also predict behavior. It’s very difficult to know what people\'s preferences are if they are changing like that… We are much more dependent on the context, that’s called bounded rationality. A few things here and there can affect our brains in ways we don’t perceive.' },
              { speaker: 'Abror', text: 'How does this research change the way you personally look at cooperation in everyday life?' },
              { speaker: 'Professor Dariel', text: 'It was nice to see, so here it\'s really this topic of you know the hypothesis that economists have. It\'s like people are selfish so you just want to maximize your own wellbeing, your own profits, your own utility function if you are an individual and it was nice to see through this paper even though you see that we are it\'s easy to influence people and people are not going to be that stable maybe their preferences, but people are not riders, you know, if I have someone else that is nice in front of me I\'m also going to be nice and so it really shows us, and what we learn, and what I\'ve learned in this research is that: You know,  what I was taught when I was 15, 16 and all these hypotheses, you know,  economic that, you know, people are are selfish. Well, actually, no. They have social preferences. Individuals exhibit social preferences and that\'s what I see and I show in this paper even though you know the way we test that may be sensitive as well. So it\'s sometimes not too easy to measure to what extent people are selfish or not. That\'s also a take away from this paper. It\'s very difficult to measure what is selfishness. How can you say that someone is selfish? So that\'s a way to measure it through this game etc. But it\'s very nice for human researchers to see that people are not that selfish. You\'re going to be selfish if maybe everyone around you is selfish because you don\'t have the choice. So you see that\'s why you\'re a conditional cooperator. So if you are selfish around you, you will be selfish. But if everyone is very good, you\'re going to also be good. So that\'s how you maximize your utility function by adding people in your function. You\'re not the only one. So it\'s very nice to work on this field of research on social preferences to see that people are not generously selfish. And not right just because they want to influence because maybe something is behind it.' },
            ],
          },
        ],
      };
      setActiveIndex(idx);
      setActiveContent(content);
      setIsModalOpen(true);
    } else if (idx === 18) {
      const content = {
        aboutTitle: 'Sarah A. Jacobson',
        avatar: sarahJacobsonImage,
        aboutText: `Sarah A. Jacobson is a professor of economics at Williams College, where she also serves as Chair of Environmental Studies. She earned her B.S. in Engineering from Harvey Mudd College (1998) and her Ph.D. in Economics from Georgia State University (2010). Jacobson joined the Williams economics faculty in 2010, and she holds a named professorship in the social sciences. Her research bridges environmental economics, experimental economics, and behavioral economics, often using lab and field experiments to study how people make decisions about regulation, risk, and public policy. For example, she has investigated topics such as environmental regulations, social preferences, and teaching innovations (including classroom games) in economics. In addition to her research, Jacobson is active in mentoring and diversity initiatives in the economics profession.`,
        sections: [
          {
            title: 'Highlights',
            entries: [
              { text: 'Why people give the way they do: Backed by an NSF grant, Sarah is studying why people often prefer donating goods instead of money, even when cash is just as convenient. This opens up big questions about what really motivates generosity.' },
              { text: 'How we make financial choices: Looking beyond student samples, her work with adults in Rwanda shows that people’s risk decisions are not just about preferences but also about mistakes. This insight could help shape policies that make financial choices easier and safer.' },
              { text: 'Environmental change and community impact: Sarah reminded us that even well-intentioned improvements, like cleaner air or greener spaces, can drive up housing costs and displace communities — unless paired with housing policies that protect residents.' },
              { text: 'Student projects we loved: Henry’s research showed how hate crimes in New York directly changed subway ridership patterns — a powerful example of how local events ripple through everyday life.' },
            ],
          },
        ],
      };
      setActiveIndex(idx);
      setActiveContent(content);
      setIsModalOpen(true);
    } else if (idx === 19) {
      const content = {
        aboutTitle: 'Steven M. Mello',
        avatar: stevenMelloImage,
        aboutText: `Steven M. Mello, an Assistant Professor of Economics at Dartmouth College and a Faculty Research Fellow at the National Bureau of Economic Research. His work sits at the intersection of public and labor economics, using large administrative data to study how government sanctions and policing shape household finances and public safety. Professor Mello earned his Ph.D. in Economics from Princeton, completed a postdoctoral fellowship at NYU’s Furman Center, and received the 2023 Rees Dissertation Prize for contributions to criminal-justice economics.`,
        sections: [
          {
            title: 'Paper 1 — More COPS, Less Crime',
            entries: [
              { text: 'During the Great Recession, the U.S. offered cities help to hire officers. Some cities received hiring grants, some narrowly missed. Cities that received the grants added officers and saw crime fall—especially theft, robbery, and car theft—clear, everyday safety gains.' },
              { text: 'Main takeaway: well-targeted support that helps cities expand policing can make communities safer.' },
              { text: '“More police” isn’t the whole story—where and how they are used matters too. People’s awareness that rules are actually enforced drives behavior more than headline penalties, so smart deployment beats blunt numbers.' },
              { text: 'Main takeaway: Raising certainty—clear rules and consistent enforcement—usually works better than using severity.' },
              { text: 'Good research starts where real life hurts. Professor Mello encourages students to pick problems people actually feel, build trustworthy data step by step, stay open to surprises, and explain findings in plain language so evidence can turn into better rules.' },
            ],
          },
          {
            title: 'Paper 2 — Fines and Financial Wellbeing',
            entries: [
              { text: 'What happens when a ~$200 traffic ticket lands in a tight month? Many people pay the fine by skipping another bill—triggering collections and small but real hits to credit and even work.' },
              { text: 'Budgets are planned to the last sum; a surprise bill often forces a trade‑off. After a typical ~$195 ticket, about $34 more debt ends up in collections over the next ~18 months; credit scores and limits fall slightly.' },
              { text: 'Mechanism: the squeeze comes mainly from paying the fine itself (not add‑ons or points). Policy implication: automatic, zero‑interest installment plans and income‑based (“day”) fines could keep deterrence while reducing financial harm.' },
            ],
          },
        ],
      };
      setActiveIndex(idx);
      setActiveContent(content);
      setIsModalOpen(true);
    } else if (idx === 20) {
      const content = {
        aboutTitle: 'Elias Papaioannou',
        avatar: eliasPapaioannouImage,
        aboutText: `Elias Papaioannou is a Professor of Economics at London Business School and the Academic Director of the Wheeler Institute for Business and Development. He has previously taught at Dartmouth, Harvard, and MIT. His work sits at the intersection of international economics, political economy, and economic history—often studying how financial shocks, institutions, and historical legacies shape trust, policy, and long-run development, with a special focus on Europe.`,
        sections: [
          {
            title: 'Highlights',
            entries: [
              { text: 'Career & teaching — How Professor Papaioannou found economics, the mentors who shaped his thinking, and what he enjoys most about research vs. teaching. He explained how he tailors courses for undergrads (building intuition and big pictures) versus PhD students (methods, identification, and frontier debates).' },
              { text: 'Business & development — What leading the Wheeler Institute has taught him about the role of firms in solving social problems—and how evidence from development economics can guide practical, scalable action.' },
              { text: 'Economics vs. politics — Which one “moves” the other more in practice, and why strong institutions, credible rules, and communication channels are the key levers connecting the two.' },
              { text: 'Europe’s trust crisis & populism — Why the 2008–2012 shocks drew him to study trust and political backlash; how austerity, job losses, and bank distress fed distrust; and whether populism is a lasting realignment or a cyclical response to crises.' },
              { text: 'Globalization, technology, and anxiety — A balanced take on globalization’s gains and dislocations for Europe, and how automation and fast technological change can amplify uncertainty and political polarization if safety nets and retraining lag.' },
              { text: 'Polls, elections, and uncertainty — Why forecasting is hard; what polling misses about late swings and turnout; and how uncertainty in measurement can spill into narratives and policy mistakes.' },
            ],
          },
        ],
      };
      setActiveIndex(idx);
      setActiveContent(content);
      setIsModalOpen(true);
    } else if (idx === 21) {
      const content = {
        layout: 'side',
        videoPosition: 'left',
        videoId: '2U690kuHovQ',
        watchUrl: 'https://youtu.be/2U690kuHovQ?si=5C_Blpx7ApEEzIjh',
        aboutTitle: 'Robert Willard',
        avatar: robertWillardImage,
        aboutText: `Robert Willard is an alumnus of Columbia University and the founder of World Aral Region Charity, an NGO dedicated to addressing ecological and social challenges in the Aral Sea Region as well as working on increasing youth ecological advocacy across Eurasia. Since the inception of the charity in 2016, Mr. Willard has initiated many impactful ecological projects and initiatives such as installing reverse osmosis filters and drip lines in schools of Karakalpakstan, promoting environmental advocacy education and environmental issues through music performances and festivals and many more.`,
        sections: [
          {
            title: 'Origins & motivation — World Aral Region Charity',
            entries: [
              { speaker: 'Q', text: 'Your actions to address the Aral Sea crisis are impressive and unusual. What personal experiences or observations inspired you to tackle this issue and to found the World Aral Region Charity?' },
              { speaker: 'Robert Willard', text: 'The story is that a professor from Uzbekistan gave a presentation about starting a charity to serve children in Muynak. This was in the summer of 2016. She had traveled to Muynak and had seen how the desiccation of the Aral Sea affected public health there. Many young people were not getting the right nutrition because of salty water and malnutrition, and they were ending up with anemia at very young ages. I have seen this myself. There is also a big problem with carcinogenic illnesses and respiratory illnesses. It is terrifying how many young people end up with cancer-related illnesses. It is saddening. Back in 2016 she presented, I approached her, and I said I would like to help. We started with a few small efforts to donate needed materials to Muynak, and then we began to grow. I had just started college, and at that age, 17 or 18, you really want to do something. I got involved and then grew with the charity. As I got older and gained more experience and knowledge about life, about how to run an organization, and about how to be impactful, I tried to apply that to the charity. That is how we started having creative projects focused on capacity building, engineering, and education. It was a product of the charity growing up with the people who were part of it.' },
            ],
          },
          {
            title: 'Design and management challenges',
            entries: [
              { speaker: 'Q', text: 'Over the years, what challenges have you faced in designing and managing your organization?' },
              { speaker: 'Robert Willard', text: 'Managing the organization is about people. It is about having the right people, building trust with them, and knowing how to reward them. In any organization, whether for-profit or nonprofit, you have to encourage people. One tool is pay. In some nonprofit projects I have also provided wages to the organizers. Even then, people want to feel valued. They want to feel they can make an impact and that their work is meaningful. You have to show that to them. Early on I made mistakes. I did not know how to show people that we were truly happy they were there to help. Learning how to manage people has been essential. On the design side, we focus on education. A big part of design is developing educational projects that make sense to American teachers and to Karakalpak students. There are differences in culture, in educational style, in language, and in experience. The challenge is how to get Americans to do something that is special and new for the Karakalpaks while it also makes sense to them. That has been the big challenge, and it still is.' },
            ],
          },
          {
            title: 'Historical figure — conversation',
            entries: [
              { speaker: 'Q', text: 'If you could speak to anyone from human history, who would it be? And what would you talk about with him or her?' },
              { speaker: 'Robert Willard', text: 'I would choose Amir Timur. Specifically, I would like to see how a person with such extraordinary willpower thought and lived. He was a warrior who had to wage many wars to achieve his goals, but he also had the willpower to build Samarkand, to build an empire, to promote the arts, and to reshape a massive amount of land to fit his imagination. Why not Adolf Hitler? Because what Hitler created was destroyed within about twenty years, and he was an evil man. There are famous stories of Amir Timur’s responsibility for loss of life. However, I would argue that Hitler was more evil than they were. Think of it this way: some people have great willpower, but they do such destructive things with their power that everything they create is quickly destroyed. That is Hitler. By contrast, Samarkand still stands. If we consider Peter the Great, St. Petersburg still stands. If we consider Louis XIV, Versailles still stands. Of course we cannot excuse the bad things they did, and most leaders did some bad things. But it would be interesting to talk to them and try to understand them. I would want to understand their personalities and daily lives, almost like an actor studying a role. What did they do every day? How did they think? How did they act? Who were their friends? Seeing how such people lived and thought would be fascinating to me.' },
            ],
          },
        ],
      };
      setActiveIndex(idx);
      setActiveContent(content);
      setIsModalOpen(true);
    } else if (idx === 22) {
      const content = {
        layout: 'side',
        videoPosition: 'left',
        videoId: 'bs9CDXNArnc',
        watchUrl: 'https://youtu.be/bs9CDXNArnc?si=UPOPAfGZk7Bo7oBq',
        aboutTitle: 'Mark Whitmeyer',
        avatar: markWhitmeyerImage,
        aboutText: `Mark Whitmeyer is an Assistant Professor of Economics at Arizona State University. He works in microeconomic theory—especially information design, pricing, and game theory—studying how firms reveal or hide information, how prices steer choices, and how people decide under risk and uncertainty. In short: the rules behind what we’re shown, what we pay, and why we choose.`,
        sections: [
          {
            title: 'Part 1 — Choosing projects',
            entries: [
              { speaker: 'Q', text: 'What filters do you use when selecting projects—social value, data access, or simply topics you find interesting?' },
              { speaker: 'Professor Whitmeyer', text: `This has changed over my career. Early papers were more incremental—extensions of work I liked from the literature. Over time my work became less literature‑driven and more about abstract curiosity: I notice a real‑world phenomenon and try to understand it; that becomes a paper. Interest is the main filter. In theory there’s a big constraint: tractability. Problems must be both interesting and solvable; many interesting ideas stall because results can’t be derived. Recently I also keep data in mind. I haven’t picked topics for social good; what drives me is interest and professional success—tackling difficult problems the profession values.` },
            ],
          },
          {
            title: 'When projects stall',
            entries: [
              { speaker: 'Q', text: 'Big papers can take years and motivation shrinks. What do you do when a project slows down?' },
              { speaker: 'Professor Whitmeyer', text: `This happens a lot. Time away helps. I step back long enough to forget my old approach so I can return with fresh eyes. Many projects—including “Attraction versus Persuasion”—sat for years before the key idea clicked. I keep multiple projects running so I can rotate. Co‑authors help too—fresh eyes break deadlocks. Judgment matters: sometimes you must keep pushing even when it feels futile until something unlocks.` },
            ],
          },
          {
            title: 'Looking ahead — updating and underreaction',
            entries: [
              { speaker: 'Q', text: 'Which big questions in economics excite you most now?' },
              { speaker: 'Professor Whitmeyer', text: `I’m fascinated by belief updating—how people react to information, including violations of Bayes’ rule. I’m working on measuring disagreement about models and formalizing how people “see” different information. A recurring theme is underreaction: beliefs stick too close to priors; similar underreaction shows up in probability weighting and dynamic decisions. I’m studying why it’s so prevalent, what causes it, and when it might even help.` },
            ],
          },
          {
            title: 'Discussion of: “Attraction versus persuasion: Information provision in search markets”',
            entries: [
              { speaker: 'Q', text: 'What first motivated you to study the attraction vs persuasion tension?' },
              { speaker: 'Professor Whitmeyer', text: `We build on Weitzman’s classic search model, which solves the non‑strategic searcher’s problem via an index rule. We flip perspective: let “boxes” (firms) choose what to reveal, anticipating the searcher’s behavior. It’s firms competing to be chosen given search costs.` },
              { speaker: 'Q', text: 'Imagine you run a platform. What rules should sellers follow about what they must show before we click, and why?' },
              { speaker: 'Professor Whitmeyer', text: `If firms can’t commit to information, search unravels—the persuasion incentive leads firms to reveal slightly less than expected, so the Weitzman wedge kills search. Commitment creates attraction and restores search. With prices, forbidding information can intensify price competition in thin markets; in thick markets, allowing credible information improves matches and dominates. Without prices (e.g., test drives, software trials), platforms should make it easy to credibly promise what will be shown; otherwise search collapses and matches are poor.` },
            ],
          },
        ],
      };
      setActiveIndex(idx);
      setActiveContent(content);
      setIsModalOpen(true);
    }
  };
  const aboutItems = Array.from({ length: 23 }).map((_, idx) => ({
    id: idx + 1,
    title: 'Lorem Ipsum',
    description: 'Lorem ipsum dolor sit amet, consectetur',
    tag: 'lorem ipsum dolor sit amet consectetur',
  }));
  const peopleMeta = [
    { name: 'Mark Montgomery', university: 'Grinnell College' },
    { name: 'Jan Schymik', university: 'University of Mannheim' },
    { name: 'Johannes Haushofer', university: 'Cornell University' },
    { name: 'Madhav S. Aney', university: 'Singapore Management University' },
    { name: 'Haonan Zhou', university: 'The University of Hong Kong' },
    { name: 'Anastasiya Zavyalova', university: 'Rice University' },
    { name: 'Tyler Ransom', university: 'University of Oklahoma' },
    { name: 'Todd Pugatch', university: 'University at Buffalo (SUNY)' },
    { name: 'Evan J. Taylor', university: 'University of Arizona' },
    { name: 'Bruce Sacerdote', university: 'Dartmouth College' },
    { name: 'Timothy Guinnane', university: 'Yale University' },
    { name: 'Jean Imbs', university: 'NYU Abu Dhabi' },
    { name: 'Simon Essig Aberg', university: 'Harvard Business School' },
    { name: 'Karen Macours', university: 'Paris School of Economics' },
    { name: 'John Duffy', university: 'University of California, Irvine' },
    { name: 'Stephen J. Terry', university: 'University of Michigan' },
    { name: 'Patrick Francois', university: 'University of British Columbia' },
    { name: 'Aurélie Dariel', university: 'NYU Abu Dhabi' },
    { name: 'Sarah A. Jacobson', university: 'Williams College' },
    { name: 'Steven M. Mello', university: 'Dartmouth College' },
    { name: 'Elias Papaioannou', university: 'London Business School' },
    { name: 'Robert Willard', university: 'Columbia University' },
    { name: 'Mark Whitmeyer', university: 'Arizona State University' },
  ];
  return (
    <div id="top" className="min-h-screen overflow-x-hidden bg-gradient-to-br from-amber-800 via-amber-700 to-amber-900">
      <div className="h-screen flex flex-col">
        <header className="sticky top-0 z-50 mx-2 sm:mx-4 md:mx-6 pt-2 sm:pt-3 transition-all duration-300">
          <div className="relative transition-all duration-300 max-w-4xl mx-auto rounded-2xl px-3 sm:px-4 md:px-6 py-2 sm:py-3 bg-amber-100 bg-opacity-100 backdrop-blur-sm flex justify-between items-center shadow-lg">
            <div className="flex items-center space-x-2 sm:space-x-4">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 rounded-xl overflow-hidden shadow-md">
                <img 
                  src={logoImage} 
                  alt="Silk Road Revival Logo" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            
            <div className="absolute left-1/2 transform -translate-x-1/2 hidden sm:block">
              <h1 className="text-amber-800 text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-serif font-semibold tracking-wide">
                SilkRoadRevival
              </h1>
            </div>
            
            <button 
              onClick={toggleMenu}
              className="text-amber-800 p-3 hover:bg-amber-200 rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-opacity-50 transform hover:scale-105 active:scale-95"
            >
              <div className={`relative w-6 h-6 transition-transform duration-500 ease-in-out ${isMenuOpen ? 'rotate-180' : ''}`}>
                {isMenuOpen ? (
                  <div className="w-6 h-6 flex items-center justify-center text-amber-900">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={6} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </div>
                ) : (
                  <div className="w-6 h-6 flex flex-col justify-center space-y-[3px]">
                    <div className="w-6 h-[6px] bg-amber-900 rounded-full"></div>
                    <div className="w-4 h-[6px] bg-amber-900 rounded-full"></div>
                    <div className="w-6 h-[6px] bg-amber-900 rounded-full"></div>
                  </div>
                )}
              </div>
            </button>
            <div id="mobile-menu" className="absolute left-0 right-0 top-full mt-0 sm:-mt-4 z-40">
              <div className={`bg-amber-100 bg-opacity-100 backdrop-blur-sm rounded-b-2xl rounded-t-lg p-[10px] shadow-lg overflow-hidden transform-gpu origin-top transition-all duration-500 ease-out ${isMenuOpen ? 'opacity-100 translate-y-0 scale-y-100 pointer-events-auto' : 'opacity-0 -translate-y-full scale-y-90 pointer-events-none'}`}>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-[10px]">
                  <Link to="/" onClick={toggleMenu} className={`text-center bg-amber-700 hover:bg-amber-800 text-amber-100 px-3 sm:px-6 md:px-10 py-2.5 rounded-2xl text-base sm:text-lg md:text-xl font-serif font-medium transition-all duration-500 ease-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-amber-300 focus:ring-opacity-50 active:scale-95 ${isMenuOpen ? 'opacity-100 translate-y-0 delay-100' : 'opacity-0 translate-y-2 delay-0'}`}>
                    Home
                  </Link>
                  <a href="/#economists" onClick={toggleMenu} className={`text-center bg-amber-700 hover:bg-amber-800 text-amber-100 px-3 sm:px-6 md:px-10 py-2.5 rounded-2xl text-base sm:text-lg md:text-xl font-serif font-medium transition-all duration-500 ease-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-amber-300 focus:ring-opacity-50 active:scale-95 ${isMenuOpen ? 'opacity-100 translate-y-0 delay-200' : 'opacity-0 translate-y-2 delay-0'}`}>
                    Main
                  </a>
                  <a href="/#reviews" onClick={toggleMenu} className={`text-center bg-amber-700 hover:bg-amber-800 text-amber-100 px-3 sm:px-6 md:px-10 py-2.5 rounded-2xl text-base sm:text-lg md:text-xl font-serif font-medium transition-all duration-500 ease-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-amber-300 focus:ring-opacity-50 active:scale-95 ${isMenuOpen ? 'opacity-100 translate-y-0 delay-300' : 'opacity-0 translate-y-2 delay-0'}`}>
                    Reviews
                  </a>
                  <a href="/#about" onClick={toggleMenu} className={`text-center bg-amber-700 hover:bg-amber-800 text-amber-100 px-3 sm:px-6 md:px-10 py-2.5 rounded-2xl text-base sm:text-lg md:text-xl font-serif font-medium transition-all duration-500 ease-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-amber-300 focus:ring-opacity-50 active:scale-95 ${isMenuOpen ? 'opacity-100 translate-y-0 delay-[400ms]' : 'opacity-0 translate-y-2 delay-0'}`}>
                    About
                  </a>
                </div>
              </div>
            </div>
          </div>
        </header>
        <main className="flex-1 flex flex-col lg:flex-row items-center justify-center lg:justify-between px-3 sm:px-4 md:px-8 py-2 sm:py-4">
          <div className="w-full lg:w-1/2 max-w-2xl lg:ml-12 mt-1 sm:mt-2 text-center lg:text-left">
            <h1 className="text-5xl xs:text-6xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-serif font-bold text-amber-100 leading-tight mb-2 sm:mb-3 md:mb-4">
              Silk Road
              <br />
              Revival
            </h1>
            
            <p className="text-amber-200 text-base sm:text-lg md:text-xl lg:text-2xl font-medium leading-snug mb-6 sm:mb-8 md:mb-10 max-w-lg mx-auto lg:mx-0 px-2 sm:px-0">
              <span className="block">Podcasts with worldwide famous professors in the fields of Economics, Business, and Finance</span>
              <span className="block mt-2">Bringing the "highly academic" knowledge to the masses in simple and understandable terms</span>
            </p>
          </div>

          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end mt-0 sm:mt-0 lg:mt-0 px-2 sm:px-0">
            <div className="relative w-80 xs:w-96 sm:w-[28rem] md:w-[34rem] lg:w-[38rem] xl:w-[42rem] -mt-8 xs:-mt-10 sm:-mt-8 md:-mt-10">
              <img 
                src={homeCamelImage} 
                alt="Silk Road Camel Illustration" 
                className="w-full h-auto opacity-90 max-w-none drop-shadow-lg"
              />
            </div>
          </div>
        </main>

        {/* Carousel Section - sits at bottom of initial viewport */}
        <div className="w-full px-0">
          <LogoCarousel speed={100} gap={40} height={96} />
        </div>
      </div>
 
      <section id="economists" className="bg-[#8B4C23] px-4 sm:px-6 md:px-12 py-8 sm:py-12">
        <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-8 justify-items-center gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 md:gap-x-8 md:gap-y-12 lg:gap-x-12 lg:gap-y-16">
          {aboutItems.map((item, idx) => {
            // Compute staggered layout positions for md+ screens (8-column grid, each circle spans 2 cols)
            const k = idx % 7; // position within 4+3 pattern block
            const group = Math.floor(idx / 7);
            const isFourRow = k < 4; // rows: 4,3,4,3,...
            const row = group * 2 + (isFourRow ? 0 : 1); // 0-indexed row number in the stagger
            const within = isFourRow ? k : (k - 4); // index within its row
            const colStartMd = isFourRow ? 1 + 2 * within : 2 + 2 * within; // 1,3,5,7 or 2,4,6
            // Use CSS variables so Tailwind can safelist these arbitrary property utilities
            const posClass = 'md:[grid-column:var(--col)/span_2] md:[grid-row:var(--row)]';
            const posStyle = { '--col': colStartMd, '--row': row + 1 };
            const style =
              idx === 0 ? { backgroundImage: `url(${markMontgomeryImage})` }
              : idx === 1 ? { backgroundImage: `url(${janSchymikImage})` }
              : idx === 2 ? { backgroundImage: `url(${johannesHaushoferImage})` }
              : idx === 3 ? { backgroundImage: `url(${madhavAneyImage})` }
              : idx === 4 ? { backgroundImage: `url(${haonanZhouImage})` }
              : idx === 5 ? { backgroundImage: `url(${anastasiyaZavyalovaImage})` }
              : idx === 6 ? { backgroundImage: `url(${tylerRansomImage})` }
              : idx === 7 ? { backgroundImage: `url(${toddPugatchImage})` }
              : idx === 8 ? { backgroundImage: `url(${evanTaylorImage})` }
              : idx === 9 ? { backgroundImage: `url(${bruceSacerdoteImage})` }
              : idx === 10 ? { backgroundImage: `url(${timothyGuinnane})` }
              : idx === 11 ? { backgroundImage: `url(${jeanImbsImage})` }
              : idx === 12 ? { backgroundImage: `url(${simonEssigAbergImage})` }
              : idx === 13 ? { backgroundImage: `url(${karenMacoursImage})` }
              : idx === 14 ? { backgroundImage: `url(${johnDuffyImage})` }
              : idx === 15 ? { backgroundImage: `url(${stephenTerryImage})` }
              : idx === 16 ? { backgroundImage: `url(${patrickFrancoisImage})` }
              : idx === 17 ? { backgroundImage: `url(${firstAvatar})` }
              : idx === 18 ? { backgroundImage: `url(${sarahJacobsonImage})` }
              : idx === 19 ? { backgroundImage: `url(${stevenMelloImage})` }
              : idx === 20 ? { backgroundImage: `url(${eliasPapaioannouImage})` }
              : idx === 21 ? { backgroundImage: `url(${robertWillardImage})` }
              : idx === 22 ? { backgroundImage: `url(${markWhitmeyerImage})` }
              : undefined;

            return (
              <div key={item.id} className={`flex flex-col items-center text-center transition-transform ${posClass}`} style={posStyle}>
                <button
                  onClick={() => onCircleClick(idx)}
                  className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full bg-amber-100 shadow-md border border-amber-200 transition-transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-4 focus:ring-amber-300 bg-cover bg-center"
                  style={style}
                  aria-label={`Open item ${idx + 1}`}
                />
                <div className="mt-2">
                  <div className="text-amber-100 text-sm sm:text-base font-semibold leading-tight">
                    {(peopleMeta[idx] && peopleMeta[idx].name) || ''}
                  </div>
                  <div className="text-amber-200 text-xs sm:text-sm leading-tight">
                    {(peopleMeta[idx] && peopleMeta[idx].university) || ''}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <PeopleTemplate key={activeIndex} content={activeContent} />
      </Modal>
      <CommentsSection />
      <AboutUs embedded={true} />
      <Footer />
    </div>
  );
};

export default Home;