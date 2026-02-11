import type { AudiencePersona } from '../types';

export const audiencePersonas: AudiencePersona[] = [
  {
    id: 'student',
    name: 'The Overloaded Student',
    emoji: '\u{1F393}',
    description: 'University students drowning in reading assignments, research papers, and course materials. They need to absorb information fast to keep up.',
    demographics: 'Age 18-28, university students and grad researchers, global, budget-conscious',
    painPoints: [
      'Assigned 100+ pages of reading per week across multiple courses',
      'Spending entire weekends on literature reviews instead of actually writing',
      'Can\'t tell which papers are worth reading in full vs. skimming',
      'Struggling to synthesize information from many sources quickly',
    ],
    channels: [
      { name: 'Reddit (r/college, r/GradSchool, r/studytips)', strategy: 'Post helpful tips about research workflows. Frame SummarizeAI as a study hack, not a shortcut. "How I read 30 papers for my lit review in one weekend."' },
      { name: 'TikTok / StudyTok', strategy: 'Short demos showing the before/after of research sessions. Use trending study sounds. Target #StudyTok, #AcademicTikTok hashtags.' },
      { name: 'University Discord servers', strategy: 'Share in study group channels as a useful tool. Student ambassadors could spread word organically.' },
    ],
    messagingAngle: 'Your AI study assistant that reads the papers so you can focus on writing. Summarize any article or PDF in seconds – built for students who have too much to read and too little time.',
  },
  {
    id: 'content-creator',
    name: 'The Content Machine',
    emoji: '\u{1F3A5}',
    description: 'Newsletter writers, bloggers, and podcasters who consume massive amounts of content to produce their own. They need to stay informed without spending all day reading.',
    demographics: 'Age 25-45, content creators and newsletter authors, primarily English-speaking markets',
    painPoints: [
      'Need to read 50+ articles/week to stay current in their niche',
      'Spending more time consuming content than creating it',
      'Missing important stories because there\'s too much to track',
      'Struggling to distill complex topics into simple explanations for their audience',
    ],
    channels: [
      { name: 'Twitter/X', strategy: 'Engage with popular newsletter writers and content creators. Share how SummarizeAI fits into a content creation workflow. Build in public with "tools I use" threads.' },
      { name: 'Newsletter cross-promotions', strategy: 'Partner with small newsletters (1K-10K subscribers) for mutual promotion. Offer free Pro access in exchange for a mention.' },
      { name: 'Product Hunt', strategy: 'Launch with the angle of "the content creator\'s secret weapon." Get early testimonials from newsletter writers.' },
    ],
    messagingAngle: 'Create more. Read less. SummarizeAI lets you consume 10x the content in a fraction of the time – so you can spend less time researching and more time creating.',
  },
  {
    id: 'busy-pro',
    name: 'The Time-Starved Professional',
    emoji: '\u{1F4BC}',
    description: 'Product managers, consultants, and knowledge workers who need to stay informed across many domains but have back-to-back meetings all day.',
    demographics: 'Age 28-50, PMs, consultants, analysts, team leads, mostly in tech and business sectors',
    painPoints: [
      '47 open tabs of "I\'ll read this later" articles that never get read',
      'Missing industry developments because there\'s no time between meetings',
      'Spending Sunday evenings catching up on the week\'s reading',
      'Need to quickly prep for meetings by absorbing background material',
    ],
    channels: [
      { name: 'LinkedIn', strategy: 'Post productivity tips that naturally include SummarizeAI. "How I stay on top of industry news in 15 min/day" style content. Engage in PM and consulting communities.' },
      { name: 'Twitter/X (Tech Twitter)', strategy: 'Share "productivity hack" style content. Engage with build-in-public and indie maker communities. The "47 tabs" meme format resonates here.' },
      { name: 'Hacker News / Indie Hackers', strategy: 'Share launch story and technical details. This audience appreciates transparency about the tech stack and business metrics.' },
    ],
    messagingAngle: 'Stop hoarding tabs. Start actually knowing things. SummarizeAI turns your reading backlog into bite-sized insights – perfect for professionals who have 5 minutes between meetings, not 5 hours.',
  },
  {
    id: 'language-learner',
    name: 'The Language Explorer',
    emoji: '\u{1F30D}',
    description: 'Language learners using summarization as a comprehension tool – reading foreign articles and using summaries to check their understanding.',
    demographics: 'Age 20-40, language learners worldwide, intermediate to advanced level students',
    painPoints: [
      'Reading foreign-language articles takes 5x longer than native language',
      'Hard to tell if they understood the main points correctly',
      'Want to practice with real content, not textbook exercises',
      'Need a way to gradually increase reading difficulty',
    ],
    channels: [
      { name: 'Reddit (r/languagelearning, r/LearnJapanese, etc.)', strategy: 'Share SummarizeAI as a comprehension checking tool. "Read an article in your target language, then summarize it to check if you got the main points." Frame as a study method, not just a tool.' },
      { name: 'Language learning YouTube', strategy: 'Partner with language learning creators for "tools I use" segments. Demonstrate the workflow of reading + summarizing for comprehension.' },
      { name: 'Polyglot communities (forums, Discord)', strategy: 'Engage in study method discussions. Position as a unique reading practice tool that no other service offers.' },
    ],
    messagingAngle: 'Level up your reading skills in any language. Read articles in your target language, then use SummarizeAI to check your comprehension – like having a patient tutor who reads alongside you.',
  },
];
