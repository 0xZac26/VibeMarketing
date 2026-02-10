import type { CompetitorInsight, TrendExample, UsageInsight, FeatureUsage, PlanItem } from '../types';

export const sampleProduct = {
  name: 'SummarizeAI',
  tagline: 'Your AI reading assistant that distills any document into key insights',
  description: 'A Chrome extension that uses AI to summarize articles, PDFs, and web pages in seconds. Built for people who read a lot but have little time.',
  vibeTags: ['casual', 'playful', 'hacker'],
};

export const competitorInsights: CompetitorInsight[] = [
  {
    name: 'BrieflyAI',
    description: 'Popular AI summarization tool with 50K+ users. Strong presence on Twitter and Product Hunt.',
    audienceBreakdown: [
      { segment: 'Students & Academics', percentage: 35 },
      { segment: 'Content Marketers', percentage: 25 },
      { segment: 'Developers', percentage: 20 },
      { segment: 'Journalists', percentage: 12 },
      { segment: 'Other', percentage: 8 },
    ],
    channels: [
      { name: 'Twitter/X', strength: 'high', detail: '12K followers, avg 200 likes/post', icon: 'twitter' },
      { name: 'Product Hunt', strength: 'high', detail: '#2 Product of the Day, 890 upvotes', icon: 'trophy' },
      { name: 'Reddit', strength: 'moderate', detail: 'Mentioned ~80 times in r/productivity, r/ChatGPT', icon: 'messageCircle' },
      { name: 'TikTok', strength: 'none', detail: 'No presence detected', icon: 'video' },
      { name: 'YouTube', strength: 'low', detail: '3 review videos by small creators', icon: 'play' },
    ],
    reviews: [
      { quote: 'Love the simplicity – just highlight and summarize. Wish it worked on PDFs though.', sentiment: 'positive', mentions: 34 },
      { quote: 'Great for quick reads but struggles with technical papers. Needs better accuracy for academic use.', sentiment: 'negative', mentions: 22 },
      { quote: 'Perfect for my daily news digest. Saves me at least 30 min/day.', sentiment: 'positive', mentions: 18 },
      { quote: 'No team features or shared summaries – hard to use at work with colleagues.', sentiment: 'negative', mentions: 15 },
    ],
    opportunities: [
      'Untapped audience: 35% of users are students – consider targeting university communities, study groups, and academic subreddits.',
      'Competitor weakness: Multiple reviews mention poor PDF support. If SummarizeAI handles PDFs well, highlight this aggressively.',
      'Neglected channel: BrieflyAI has zero TikTok presence. A short demo video could reach a new demographic.',
      'Team gap: Users want collaboration features. Even mentioning "share summaries" could attract workplace users.',
    ],
  },
  {
    name: 'DigestBot',
    description: 'AI-powered content digest tool focused on newsletters and RSS feeds. 30K users.',
    audienceBreakdown: [
      { segment: 'Newsletter Creators', percentage: 30 },
      { segment: 'Product Managers', percentage: 22 },
      { segment: 'Researchers', percentage: 20 },
      { segment: 'Casual Readers', percentage: 18 },
      { segment: 'Other', percentage: 10 },
    ],
    channels: [
      { name: 'Twitter/X', strength: 'moderate', detail: '5K followers, mostly retweets', icon: 'twitter' },
      { name: 'Product Hunt', strength: 'moderate', detail: 'Launched twice, 450 upvotes total', icon: 'trophy' },
      { name: 'Reddit', strength: 'high', detail: 'Active in r/newsletters, r/Entrepreneur (120+ mentions)', icon: 'messageCircle' },
      { name: 'TikTok', strength: 'low', detail: '2 videos, ~1K views total', icon: 'video' },
      { name: 'YouTube', strength: 'moderate', detail: 'Featured in 2 "tool roundup" videos', icon: 'play' },
    ],
    reviews: [
      { quote: 'Amazing for keeping up with my 20+ newsletter subscriptions. The AI picks out what matters.', sentiment: 'positive', mentions: 28 },
      { quote: 'Wish it could summarize arbitrary web pages, not just RSS feeds.', sentiment: 'negative', mentions: 19 },
      { quote: 'The digest emails are a lifesaver for busy mornings.', sentiment: 'positive', mentions: 15 },
    ],
    opportunities: [
      'DigestBot focuses on RSS/newsletters – position SummarizeAI as the tool that works on ANY web page.',
      'Their Reddit presence is strong in r/newsletters – engage there by sharing how SummarizeAI handles broader content types.',
      'Product managers make up 22% of their base – create targeted content showing how SummarizeAI helps PMs stay on top of research.',
    ],
  },
];

export const trendExamples: TrendExample[] = [
  {
    id: '1',
    platform: 'twitter',
    title: "Solo dev's $0 to $5K MRR journey thread",
    snippet: '"6 months ago I quit my job to build an AI tool. Here\'s everything that happened, the good and the ugly. Thread 🧵"',
    metrics: [
      { label: 'Likes', value: '5.2K' },
      { label: 'Retweets', value: '1.8K' },
      { label: 'Replies', value: '340' },
    ],
    hookType: 'Personal Story',
    hookAnalysis: 'Founder shared transparent revenue numbers and personal journey. Vulnerability + real data = trust and engagement.',
    whyItWorked: "People love authentic success stories with real numbers. The 'quit my job' angle creates emotional investment. Transparency about failures built credibility.",
    takeaway: 'Share your building journey with actual metrics. Be honest about struggles – it resonates more than just highlighting wins.',
    date: '2026-01-15',
  },
  {
    id: '2',
    platform: 'producthunt',
    title: 'ChatHome - AI-powered home design (#1 Product of the Day)',
    snippet: '"What if you could redesign any room by just taking a photo? We built ChatHome to make interior design accessible to everyone."',
    metrics: [
      { label: 'Upvotes', value: '1,247' },
      { label: 'Comments', value: '189' },
    ],
    hookType: 'Before/After Demo',
    hookAnalysis: 'Led with a visual before/after transformation. The "what if" question immediately sparks curiosity and the demo proves the promise.',
    whyItWorked: 'Visual transformations are inherently shareable. Launching on a Tuesday morning (optimal PH timing) with a GIF demo in the first asset slot captured attention in the feed.',
    takeaway: 'If your product creates a visual change, lead with before/after. On PH, your first image/GIF is everything – make it show the magic moment.',
    date: '2026-01-22',
  },
  {
    id: '3',
    platform: 'reddit',
    title: 'r/SideProject post: "I built this in a weekend, roast my landing page"',
    snippet: '"Hey! I vibe-coded an AI tool that turns meeting notes into action items. It\'s rough around the edges. Would love brutally honest feedback."',
    metrics: [
      { label: 'Upvotes', value: '892' },
      { label: 'Comments', value: '156' },
    ],
    hookType: 'Feedback Request + Humility',
    hookAnalysis: 'Asking to be "roasted" invites engagement and shows confidence. The humble framing ("rough around the edges") makes people want to help rather than criticize harshly.',
    whyItWorked: 'Reddit rewards authenticity and hates self-promotion. By framing as a feedback request, the post felt community-oriented rather than salesy. "Built in a weekend" is impressive and relatable to the audience.',
    takeaway: 'On Reddit, lead with asking for help/feedback rather than announcing your product. Use self-deprecating humor. Mention your build timeline if it\'s impressive.',
    date: '2026-02-01',
  },
  {
    id: '4',
    platform: 'tiktok',
    title: '15-second AI tool demo with trending sound',
    snippet: 'POV: You have 47 tabs of research open... [uses product] ...done in 10 seconds. The "before chaos, after calm" format.',
    metrics: [
      { label: 'Views', value: '230K' },
      { label: 'Likes', value: '18K' },
      { label: 'Shares', value: '2.1K' },
    ],
    hookType: 'Relatable Pain + Quick Fix',
    hookAnalysis: 'Tapped into universal pain (too many tabs, info overload). The fast transformation using a trending audio format made it feel native to the platform.',
    whyItWorked: 'Short-form video + relatable struggle + satisfying resolution. The trending sound increased algorithmic reach. Viewers could immediately picture themselves in the scenario.',
    takeaway: 'For TikTok: pick a specific, relatable pain point. Show the problem then the solution in under 15 seconds. Use trending sounds and native formats – don\'t make it look like an ad.',
    date: '2026-01-28',
  },
  {
    id: '5',
    platform: 'twitter',
    title: 'Meme-format product comparison tweet',
    snippet: '"How I research:\n\n2023: Read 10 articles, take notes, forget everything\n2024: Ask ChatGPT, get hallucinations\n2025: [Product] summarizes everything accurately in 5 sec\n\nProgress. 📈"',
    metrics: [
      { label: 'Likes', value: '3.4K' },
      { label: 'Retweets', value: '920' },
      { label: 'Bookmarks', value: '1.5K' },
    ],
    hookType: 'Meme / Humor',
    hookAnalysis: 'Used the "evolution" meme format which is instantly recognizable. Self-aware humor about AI limitations (hallucinations) shows authenticity and resonates with tech audience.',
    whyItWorked: 'Meme formats have built-in virality because people already understand the structure. Acknowledging competitor weaknesses (ChatGPT hallucinations) while positioning the product as the next step feels earned, not forced.',
    takeaway: 'Adapt trending meme formats to your product story. Humor lowers defenses and makes self-promotion feel organic. Reference widely known pain points for instant relatability.',
    date: '2026-02-05',
  },
  {
    id: '6',
    platform: 'producthunt',
    title: 'AI meeting assistant with scarcity launch',
    snippet: '"Only 200 beta spots available. We built this because we were tired of losing action items in hour-long meetings. First 200 users get lifetime access."',
    metrics: [
      { label: 'Upvotes', value: '876' },
      { label: 'Comments', value: '134' },
    ],
    hookType: 'Scarcity + Founder Story',
    hookAnalysis: 'Combined limited beta spots (urgency) with a relatable founder pain point. The "lifetime access" sweetener motivated immediate action.',
    whyItWorked: 'Scarcity creates FOMO which drives signups. The personal origin story ("we were tired of...") humanizes the product. Commenters felt they were getting in on something exclusive.',
    takeaway: 'For PH launches, consider limiting beta access to create urgency. Pair it with a genuine personal motivation for building the product.',
    date: '2026-01-10',
  },
];

export const featureUsageData: FeatureUsage[] = [
  { name: 'Quick Summary', count: 4200 },
  { name: 'PDF Export', count: 3100 },
  { name: 'Highlight & Save', count: 2800 },
  { name: 'Batch Summarize', count: 1900 },
  { name: 'Custom Length', count: 1200 },
  { name: 'Share Summary', count: 680 },
  { name: 'Audio Transcription', count: 420 },
];

export const usageInsights: UsageInsight[] = [
  {
    type: 'popular',
    title: 'Most Loved: Quick Summary',
    description: 'Quick Summary is used in 78% of all sessions. Users clearly value speed above all else.',
    suggestion: 'Lead your marketing with speed and simplicity. Your tagline should emphasize "instant" or "one-click" summarization. This is your #1 selling point.',
    metric: '78% of sessions',
  },
  {
    type: 'surprise',
    title: 'Surprise Use: Podcast Transcription',
    description: 'Noticed 420 uses of audio transcription – a feature you barely mentioned. Multiple users are uploading podcast episodes for summarization.',
    suggestion: 'Content creators are finding your tool! Create a targeted post: "Did you know you can summarize entire podcasts in seconds?" Target r/podcasting and podcast-related Twitter accounts.',
    metric: '420 transcriptions',
  },
  {
    type: 'power-user',
    title: 'Power Users: Academic Researchers',
    description: '12 users each summarized 100+ documents. Email domains suggest they\'re academic researchers processing literature reviews.',
    suggestion: 'Reach out to these power users for testimonials. A case study like "How a PhD student uses SummarizeAI for literature reviews" could resonate in academic communities.',
    metric: '12 power users (100+ docs each)',
  },
  {
    type: 'popular',
    title: 'PDF Export is a Hit',
    description: 'PDF Export is the second most-used feature, often combined with Batch Summarize. Users are creating formatted summary documents.',
    suggestion: 'Highlight the PDF workflow in marketing: "Summarize 10 articles and export a clean PDF report in minutes." This appeals to professionals who need deliverables.',
    metric: '3,100 exports',
  },
  {
    type: 'surprise',
    title: 'Unexpected: Language Students',
    description: 'Several users summarize foreign-language articles, likely using it as a comprehension aid. Sessions show repeated summarization of the same article with different length settings.',
    suggestion: 'New angle: "Learning a new language? Summarize articles to check your understanding." Target language learning communities like r/languagelearning.',
    metric: '~85 sessions detected',
  },
  {
    type: 'drop-off',
    title: 'Batch Summarize Underused',
    description: 'Only 22% of users have tried Batch Summarize, despite it being a premium feature. Most users don\'t seem to know it exists.',
    suggestion: 'Add a tooltip or prompt in-product, and mention it in marketing: "Pro tip: Summarize your entire reading list at once." This could be a compelling upgrade pitch.',
    metric: '22% adoption',
  },
];

export const trendHighlights = [
  {
    icon: 'megaphone',
    text: 'AI product launches on Product Hunt perform 30% better on Tuesdays vs. weekends.',
  },
  {
    icon: 'flame',
    text: 'Humor + demo video combos are dominating Twitter/X for dev tool launches this month.',
  },
  {
    icon: 'users',
    text: 'Cross-promotion between indie makers on newsletters is trending – collab > solo.',
  },
];

export const defaultPlanItems: PlanItem[] = [
  {
    id: '1',
    day: 'Monday',
    platform: 'Twitter/X',
    content: 'Launch thread: personal story of building SummarizeAI + demo GIF',
    status: 'planned',
  },
  {
    id: '2',
    day: 'Tuesday',
    platform: 'Product Hunt',
    content: 'Product Hunt launch – "SummarizeAI: Your AI reading assistant"',
    status: 'planned',
  },
  {
    id: '3',
    day: 'Wednesday',
    platform: 'Reddit',
    content: 'Post on r/SideProject asking for feedback on the Chrome extension',
    status: 'planned',
  },
  {
    id: '4',
    day: 'Thursday',
    platform: 'TikTok',
    content: '15-sec demo: "47 tabs of research → summarized in 10 seconds"',
    status: 'planned',
  },
  {
    id: '5',
    day: 'Friday',
    platform: 'Twitter/X',
    content: 'Share early metrics + thank the community. Ask: "What should I build next?"',
    status: 'planned',
  },
];

export const generatedContentSamples: Record<string, { platform: string; icon: string; items: { text: string; insightTag?: string }[] }[]> = {
  default: [
    {
      platform: 'Twitter/X - Tweets',
      icon: 'twitter',
      items: [
        {
          text: "I got tired of reading 30-page research papers just to find 3 useful paragraphs.\n\nSo I built SummarizeAI – it reads everything and gives you the good stuff in seconds.\n\nNo more tab hoarding. No more skimming. Just answers.\n\nTry it free: [link]",
          insightTag: 'Personal Story',
        },
        {
          text: "How I do research now:\n\n1. Open article\n2. Click SummarizeAI\n3. Read 5-line summary\n4. Actually understand the topic\n5. Close 47 other tabs I don't need anymore\n\nStep 5 is the most satisfying.",
          insightTag: 'Humor / Meme',
        },
        {
          text: "Fun fact: people are using SummarizeAI to summarize podcast transcripts.\n\nI didn't even build it for that.\n\nSometimes your users are smarter than you. Sometimes you just have to listen.\n\nPodcast creators: this one's for you now.",
          insightTag: 'Usage Surprise',
        },
      ],
    },
    {
      platform: 'Twitter/X - Thread',
      icon: 'twitter',
      items: [
        {
          text: "I built an AI Chrome extension in 3 weeks while working a full-time job.\n\nIt now has 200 users and people are using it in ways I never imagined.\n\nHere's the full story – the wins, the failures, and what I'd do differently. 🧵\n\n1/ The idea came from frustration. I was drowning in research for a side project – 50+ articles bookmarked, none read. I thought: \"What if AI could just... read them for me?\"\n\n2/ I vibe-coded the first version over a weekend. It was ugly. It barely worked. But it summarized a 3000-word article into 5 bullet points. And those bullet points were actually good.\n\n3/ I shared it on Twitter, got 12 likes (thanks mom). Posted on r/SideProject, got 40 upvotes and actual feedback. Someone said \"this would be amazing for academic papers.\" That comment changed everything.\n\n4/ I added PDF support based on that feedback. Then something unexpected happened – teachers and PhD students started using it for literature reviews. A use case I never planned for.\n\n5/ The lesson: build for yourself, but listen to your users. They'll show you markets you didn't know existed.\n\nIf you're drowning in content, try SummarizeAI. It's free and takes 10 seconds to install. [link]",
          insightTag: 'Personal Journey + Data',
        },
      ],
    },
    {
      platform: 'Reddit Posts',
      icon: 'messageCircle',
      items: [
        {
          text: "Title: I vibe-coded a Chrome extension that summarizes any webpage – looking for brutally honest feedback\n\nBody: Hey r/SideProject! I built SummarizeAI as a weekend project that spiraled into something bigger. It's a Chrome extension that uses AI to summarize articles, PDFs, and web pages.\n\nThe twist: users are using it for things I never expected (podcast transcripts, academic papers, even language learning). Would love feedback on the landing page and the extension itself.\n\nFree to try, no signup needed. Roast away!",
          insightTag: 'Feedback Request + Humility',
        },
        {
          text: "Title: What's your biggest time-waster when doing online research? (building something to fix it)\n\nBody: I'm a solo developer working on a summarization tool. Before I go further, I want to understand: what's the most annoying part of consuming content online?\n\nFor me, it's opening 20 tabs and reading 10% of each. That's why I built [tool]. But I want to know what drives YOU crazy.\n\nSubreddit: r/productivity or r/ChatGPT",
          insightTag: 'Community Engagement',
        },
      ],
    },
    {
      platform: 'Product Hunt',
      icon: 'trophy',
      items: [
        {
          text: "Tagline: \"Stop reading everything. Start understanding anything.\"\n\nMaker comment: Hey PH! I'm a solo dev who built SummarizeAI because I was drowning in content. What started as a weekend hack turned into a tool that 200+ people now use daily – including PhD students doing lit reviews and podcast fans catching up on episodes.\n\nThe magic: highlight any text, click summarize, get the key points in seconds. Works on articles, PDFs, and even audio transcriptions.\n\nI'd love your feedback on what features to build next!",
          insightTag: 'Founder Story + Scarcity',
        },
      ],
    },
    {
      platform: 'TikTok / Reels',
      icon: 'video',
      items: [
        {
          text: "Script:\n\nScene 1: Screen recording showing 47 open Chrome tabs\nCaption: \"Me trying to do 'research'\"\n\nScene 2: Click SummarizeAI extension on one article\nCaption: \"Let me introduce you to my secret weapon\"\n\nScene 3: Summary appears in 3 seconds\nCaption: \"Every article. Summarized. In seconds.\"\n\nScene 4: Close all 47 tabs with satisfied look\nCaption: \"Goodbye tab hoarding. Forever.\"\n\nTrending sound: [current trending productivity sound]\nHashtags: #productivity #ai #chromeextension #studytok #researchtips",
          insightTag: 'Relatable Pain + Quick Fix',
        },
      ],
    },
  ],
};
