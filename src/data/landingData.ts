import type { LandingSection } from '../types';

export const landingPageSections: LandingSection[] = [
  {
    id: 'hero',
    type: 'hero',
    title: 'Hero – The First Thing People See',
    content: [
      `Headline: Stop reading everything. Start understanding anything.

Subheadline: SummarizeAI is a Chrome extension that turns any article, PDF, or web page into clear, actionable insights – in seconds.

CTA Button: Start summarizing for free
Secondary CTA: See it in action (2-min demo)`,

      `Headline: Your reading pile just met its match.

Subheadline: Paste any link. Get the key points. Move on with your life. SummarizeAI uses AI to read so you don't have to.

CTA Button: Try it free – no signup needed
Secondary CTA: Watch the magic (15-sec demo)`,

      `Headline: Read less. Know more.

Subheadline: AI-powered summaries of articles, PDFs, and web pages – right in your browser. Built for people who value their time.

CTA Button: Add to Chrome – it's free
Social proof line: Trusted by 200+ researchers, students, and professionals`,
    ],
  },
  {
    id: 'features',
    type: 'features',
    title: 'Features – Show What You Can Do',
    content: [
      `Feature 1: One-Click Summaries
Highlight any text or open any page – get the key points instantly. No copy-pasting, no switching tabs.

Feature 2: Works on Everything
Articles, research papers, PDFs, newsletters, even podcast transcripts. If it's text, we can summarize it.

Feature 3: Export & Share
Download summaries as clean PDFs or share them with teammates. Perfect for research briefs and team updates.

Feature 4: Batch Processing
Got a reading list of 20 articles? Summarize them all at once. Your weekly research done in minutes, not hours.

Feature 5: Custom Summary Length
Need a quick 3-sentence overview or a detailed breakdown? You control the depth.`,

      `Feature Grid (shorter format):

Instant Summaries → One click to understand any article
PDF Support → Research papers and documents, handled
Batch Mode → Summarize your entire reading list at once
Export Ready → Download clean PDFs for your team
Audio Support → Yes, it works on podcast transcripts too
100% Private → Your data stays yours. No training on your content.`,
    ],
  },
  {
    id: 'how-it-works',
    type: 'how-it-works',
    title: 'How It Works – 3 Simple Steps',
    content: [
      `Step 1: Install the Extension
Add SummarizeAI to Chrome in one click. No account needed to get started.

Step 2: Open Any Content
Browse to any article, PDF, or web page you want to understand quickly.

Step 3: Click Summarize
Hit the SummarizeAI button and get clear, structured key points in seconds. Copy, save, or share.

That's it. No learning curve. No configuration. Just answers.`,
    ],
  },
  {
    id: 'social-proof',
    type: 'social-proof',
    title: 'Social Proof – Build Trust',
    content: [
      `Testimonial 1:
"I used to spend 2 hours every morning catching up on industry news. Now it takes 15 minutes."
— Sarah K., Product Manager

Testimonial 2:
"Game-changer for my literature review. I processed 50 papers in an afternoon."
— James R., PhD Candidate

Testimonial 3:
"I didn't know I needed this until I tried it. Now I can't browse without it."
— Mike T., Content Creator`,

      `Stats bar:
200+ active users | 50,000+ articles summarized | 4.8 avg rating | Used in 30+ countries

Trust badges:
"Featured on Product Hunt" | "Built by an indie developer" | "No data collection" | "Open-source friendly"

User logos section headline:
"Trusted by readers at [University logos / Company logos / Community logos]"`,
    ],
  },
  {
    id: 'cta',
    type: 'cta',
    title: 'CTA – Close the Deal',
    content: [
      `Primary CTA Section:

Headline: Ready to reclaim your reading time?
Subheadline: Join 200+ professionals who read smarter, not harder. Free to use, no signup required.

Button: Add SummarizeAI to Chrome
Below button: Free forever for basic use. No credit card needed.`,

      `Alternative CTA (urgency angle):

Headline: Stop drowning in tabs. Start this week with clarity.
Subheadline: Install in 10 seconds. Summarize your first article in 10 more. Seriously.

Button: Get started – it's instant
Below button: Works on Chrome, Edge, and Brave. More browsers coming soon.`,

      `Sticky bottom bar CTA:

"Summarize any page in seconds → Add to Chrome (Free)"`,
    ],
  },
  {
    id: 'faq',
    type: 'faq',
    title: 'FAQ – Handle Objections',
    content: [
      `Q: Is it free?
A: Yes! The core features (one-click summary, PDF support) are free forever. We offer a Pro tier for power users who want batch processing and advanced exports.

Q: Does it work on PDFs?
A: Absolutely. Upload or open any PDF and SummarizeAI will extract and summarize the content. This is actually one of our most-loved features.

Q: How accurate are the summaries?
A: We use the latest AI models to ensure high accuracy. Summaries capture key points, arguments, and conclusions. For technical/academic content, we preserve important nuances.

Q: Is my data private?
A: 100%. We don't store your content or use it for training. Summaries are generated in real-time and not saved on our servers.

Q: What makes this different from ChatGPT?
A: SummarizeAI is purpose-built for summarization. It works directly in your browser (no copy-pasting), handles PDFs natively, supports batch processing, and produces more structured, reliable summaries than general-purpose chatbots.

Q: Can I use it for my team?
A: Not yet, but team features are on our roadmap. For now, you can export summaries as PDFs to share with colleagues.`,
    ],
  },
];
