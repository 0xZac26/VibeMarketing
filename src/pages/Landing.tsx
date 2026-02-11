import { useState } from 'react';
import {
  LayoutTemplate,
  Sparkles,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  RefreshCw,
  Loader2,
  Type,
  Star,
  Zap,
  HelpCircle,
  ArrowRight,
} from 'lucide-react';
import { sampleProduct } from '../data/mockData';
import { landingPageSections } from '../data/landingData';

const sectionIcons: Record<string, React.ReactNode> = {
  hero: <Type className="w-4 h-4" />,
  features: <Zap className="w-4 h-4" />,
  'how-it-works': <ArrowRight className="w-4 h-4" />,
  'social-proof': <Star className="w-4 h-4" />,
  cta: <Sparkles className="w-4 h-4" />,
  faq: <HelpCircle className="w-4 h-4" />,
};

const sectionLabels: Record<string, string> = {
  hero: 'Hero Section',
  features: 'Features',
  'how-it-works': 'How It Works',
  'social-proof': 'Social Proof',
  cta: 'Call to Action',
  faq: 'FAQ',
};

const toneOptions = ['Conversational', 'Professional', 'Bold & Punchy', 'Witty', 'Minimalist'];

export default function Landing() {
  const [generated, setGenerated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const [selectedTone, setSelectedTone] = useState('Conversational');
  const [productName, setProductName] = useState(sampleProduct.name);
  const [productDesc, setProductDesc] = useState(sampleProduct.description);
  const [targetAudience, setTargetAudience] = useState('Busy professionals, students, and researchers who consume a lot of online content');

  const handleGenerate = () => {
    setLoading(true);
    setTimeout(() => {
      setGenerated(true);
      setLoading(false);
      setExpandedSection('hero');
    }, 1800);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <LayoutTemplate className="w-6 h-6 text-brand-500" />
          Landing Page Copy
        </h1>
        <p className="text-text-secondary mt-1">
          Generate all the copy you need for a high-converting landing page. Just fill in the basics and we handle the words.
        </p>
      </div>

      {/* Config */}
      <div className="bg-white rounded-xl border border-border p-6 space-y-5 animate-fade-in-delay-1">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold text-text-muted uppercase tracking-wider">Product Name</label>
            <input
              type="text"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              className="mt-2 w-full px-3 py-2 text-sm border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-text-muted uppercase tracking-wider">Target Audience</label>
            <input
              type="text"
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value)}
              className="mt-2 w-full px-3 py-2 text-sm border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold text-text-muted uppercase tracking-wider">Product Description</label>
          <textarea
            value={productDesc}
            onChange={(e) => setProductDesc(e.target.value)}
            rows={3}
            className="mt-2 w-full px-3 py-2 text-sm border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 resize-none"
          />
        </div>

        <div>
          <label className="text-xs font-semibold text-text-muted uppercase tracking-wider">Copywriting Tone</label>
          <div className="flex gap-2 mt-2 flex-wrap">
            {toneOptions.map((tone) => (
              <button
                key={tone}
                onClick={() => setSelectedTone(tone)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  selectedTone === tone
                    ? 'bg-brand-500 text-white'
                    : 'bg-surface-alt text-text-secondary hover:text-text-primary border border-transparent hover:border-brand-300'
                }`}
              >
                {tone}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={loading}
          className="w-full py-3 bg-brand-500 text-white font-semibold rounded-lg hover:bg-brand-600 transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Writing your landing page...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              {generated ? 'Regenerate Copy' : 'Generate Landing Page Copy'}
            </>
          )}
        </button>
      </div>

      {/* Generated sections */}
      {generated && (
        <div className="space-y-4 animate-fade-in">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-accent-500" />
            <h2 className="text-lg font-bold">Your Landing Page Copy</h2>
          </div>
          <p className="text-sm text-text-muted -mt-2">
            Click each section to expand. Copy what you like, tweak what you don't.
          </p>

          {/* Section navigation */}
          <div className="flex gap-2 flex-wrap">
            {landingPageSections.map((section) => (
              <button
                key={section.id}
                onClick={() => setExpandedSection(expandedSection === section.id ? null : section.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  expandedSection === section.id
                    ? 'bg-brand-500 text-white'
                    : 'bg-white border border-border text-text-secondary hover:border-brand-300'
                }`}
              >
                {sectionIcons[section.type]}
                {sectionLabels[section.type]}
              </button>
            ))}
          </div>

          {/* Section cards */}
          {landingPageSections.map((section) => (
            <SectionCard
              key={section.id}
              section={section}
              expanded={expandedSection === section.id}
              onToggle={() => setExpandedSection(expandedSection === section.id ? null : section.id)}
            />
          ))}

          {/* Tip */}
          <div className="bg-brand-50 rounded-xl p-5 border border-brand-100">
            <h4 className="font-semibold text-sm text-brand-800 mb-2">Landing page tips for vibe coders</h4>
            <ul className="space-y-1.5 text-sm text-brand-700">
              <li className="flex items-start gap-2">
                <span className="shrink-0 font-bold">1.</span>
                <span>Your hero headline should pass the "5-second test" – can someone understand your product in 5 seconds?</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="shrink-0 font-bold">2.</span>
                <span>Lead with the benefit, not the feature. "Save 2 hours/day" beats "AI-powered summarization engine."</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="shrink-0 font-bold">3.</span>
                <span>Include a demo GIF or screenshot above the fold. Showing beats telling every time.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="shrink-0 font-bold">4.</span>
                <span>Keep your CTA button text action-oriented: "Start summarizing" not "Sign up."</span>
              </li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

function SectionCard({
  section,
  expanded,
  onToggle,
}: {
  section: { id: string; type: string; title: string; content: string[] };
  expanded: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="bg-white rounded-xl border border-border overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full px-5 py-4 flex items-center gap-3 hover:bg-surface-alt/50 transition-colors"
      >
        <div className="w-8 h-8 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
          {sectionIcons[section.type]}
        </div>
        <div className="text-left flex-1">
          <h3 className="font-semibold text-sm text-text-primary">{section.title}</h3>
          <p className="text-xs text-text-muted">{sectionLabels[section.type]}</p>
        </div>
        {expanded ? <ChevronUp className="w-4 h-4 text-text-muted" /> : <ChevronDown className="w-4 h-4 text-text-muted" />}
      </button>

      {expanded && (
        <div className="border-t border-border divide-y divide-border">
          {section.content.map((block, i) => (
            <CopyBlock key={i} text={block} />
          ))}
        </div>
      )}
    </div>
  );
}

function CopyBlock({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="px-5 py-4">
      <pre className="text-sm text-text-primary whitespace-pre-wrap font-sans leading-relaxed">{text}</pre>
      <div className="flex gap-2 mt-3 justify-end">
        <button
          onClick={handleCopy}
          className="flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-text-muted hover:text-brand-600 border border-border rounded-lg hover:border-brand-300 transition-colors"
        >
          {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
          {copied ? 'Copied!' : 'Copy'}
        </button>
        <button className="flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-text-muted hover:text-brand-600 border border-border rounded-lg hover:border-brand-300 transition-colors">
          <RefreshCw className="w-3 h-3" />
          Variation
        </button>
      </div>
    </div>
  );
}
