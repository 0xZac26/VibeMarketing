import { useState } from 'react';
import {
  Lightbulb,
  Sparkles,
  Twitter,
  Trophy,
  MessageCircle,
  Video,
  Copy,
  Check,
  RefreshCw,
  Tag,
  Loader2,
} from 'lucide-react';
import { generatedContentSamples, sampleProduct } from '../data/mockData';

const vibeOptions = ['Casual', 'Professional', 'Playful', 'Bold', 'Sincere', 'Hacker'];

const insightOptions = [
  { id: 'comp-students', label: 'Competitor gap: 35% students audience', checked: true },
  { id: 'comp-pdf', label: 'Competitor weakness: poor PDF support', checked: true },
  { id: 'trend-story', label: 'Trending: personal founder story threads', checked: true },
  { id: 'trend-humor', label: 'Trending: humor + demo video combos', checked: false },
  { id: 'usage-podcast', label: 'Usage surprise: podcast transcription use', checked: true },
  { id: 'usage-power', label: 'Power users: academic researchers', checked: false },
];

const contentTypes = [
  { id: 'twitter', label: 'Tweets', icon: <Twitter className="w-4 h-4" /> },
  { id: 'thread', label: 'Thread', icon: <Twitter className="w-4 h-4" /> },
  { id: 'reddit', label: 'Reddit', icon: <MessageCircle className="w-4 h-4" /> },
  { id: 'producthunt', label: 'Product Hunt', icon: <Trophy className="w-4 h-4" /> },
  { id: 'tiktok', label: 'TikTok', icon: <Video className="w-4 h-4" /> },
];

const platformIcons: Record<string, React.ReactNode> = {
  twitter: <Twitter className="w-4 h-4" />,
  messageCircle: <MessageCircle className="w-4 h-4" />,
  trophy: <Trophy className="w-4 h-4" />,
  video: <Video className="w-4 h-4" />,
};

export default function Ideas() {
  const [selectedVibes, setSelectedVibes] = useState<string[]>(['Casual', 'Playful']);
  const [insights, setInsights] = useState(insightOptions);
  const [selectedTypes, setSelectedTypes] = useState<string[]>(['twitter', 'thread', 'reddit', 'producthunt', 'tiktok']);
  const [generated, setGenerated] = useState(false);
  const [loading, setLoading] = useState(false);

  const toggleVibe = (v: string) => {
    setSelectedVibes((prev) =>
      prev.includes(v) ? prev.filter((x) => x !== v) : [...prev, v]
    );
  };

  const toggleInsight = (id: string) => {
    setInsights((prev) =>
      prev.map((ins) => (ins.id === id ? { ...ins, checked: !ins.checked } : ins))
    );
  };

  const toggleType = (id: string) => {
    setSelectedTypes((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleGenerate = () => {
    setLoading(true);
    setTimeout(() => {
      setGenerated(true);
      setLoading(false);
    }, 1500);
  };

  const content = generatedContentSamples.default;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Lightbulb className="w-6 h-6 text-brand-500" />
          Marketing Idea Generator
        </h1>
        <p className="text-text-secondary mt-1">
          Create tailored content and campaigns using your insights and product vibe.
        </p>
      </div>

      {/* Config panel */}
      <div className="bg-white rounded-xl border border-border p-6 space-y-5 animate-fade-in-delay-1">
        {/* Product info */}
        <div>
          <label className="text-xs font-semibold text-text-muted uppercase tracking-wider">Product</label>
          <div className="mt-2 flex items-center gap-3">
            <input
              type="text"
              defaultValue={sampleProduct.name}
              className="px-3 py-2 text-sm border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 w-48"
            />
            <input
              type="text"
              defaultValue={sampleProduct.tagline}
              className="px-3 py-2 text-sm border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 flex-1"
            />
          </div>
        </div>

        {/* Vibe tags */}
        <div>
          <label className="text-xs font-semibold text-text-muted uppercase tracking-wider">Vibe / Tone</label>
          <div className="flex gap-2 mt-2 flex-wrap">
            {vibeOptions.map((v) => (
              <button
                key={v}
                onClick={() => toggleVibe(v)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  selectedVibes.includes(v)
                    ? 'bg-brand-500 text-white'
                    : 'bg-surface-alt text-text-secondary hover:bg-surface-alt hover:text-text-primary border border-transparent hover:border-brand-300'
                }`}
              >
                {v}
              </button>
            ))}
          </div>
        </div>

        {/* Insights to include */}
        <div>
          <label className="text-xs font-semibold text-text-muted uppercase tracking-wider">Include Insights</label>
          <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
            {insights.map((ins) => (
              <label
                key={ins.id}
                className={`flex items-center gap-2 p-2.5 rounded-lg text-sm cursor-pointer transition-colors ${
                  ins.checked ? 'bg-brand-50 border border-brand-200' : 'bg-surface-alt border border-transparent'
                }`}
              >
                <input
                  type="checkbox"
                  checked={ins.checked}
                  onChange={() => toggleInsight(ins.id)}
                  className="rounded text-brand-500 focus:ring-brand-500"
                />
                <span className={ins.checked ? 'text-brand-800' : 'text-text-secondary'}>{ins.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Content types */}
        <div>
          <label className="text-xs font-semibold text-text-muted uppercase tracking-wider">Content Types</label>
          <div className="flex gap-2 mt-2 flex-wrap">
            {contentTypes.map((ct) => (
              <button
                key={ct.id}
                onClick={() => toggleType(ct.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  selectedTypes.includes(ct.id)
                    ? 'bg-brand-500 text-white'
                    : 'bg-surface-alt text-text-secondary hover:bg-surface-alt hover:text-text-primary border border-transparent hover:border-brand-300'
                }`}
              >
                {ct.icon}
                {ct.label}
              </button>
            ))}
          </div>
        </div>

        {/* Generate button */}
        <button
          onClick={handleGenerate}
          disabled={loading}
          className="w-full py-3 bg-brand-500 text-white font-semibold rounded-lg hover:bg-brand-600 transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Cooking up ideas...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              {generated ? 'Regenerate Ideas' : 'Show me the ideas!'}
            </>
          )}
        </button>
      </div>

      {/* Generated content */}
      {generated && (
        <div className="space-y-6 animate-fade-in">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-accent-500" />
            <h2 className="text-lg font-bold">Your Tailored Marketing Content</h2>
          </div>
          <p className="text-sm text-text-muted -mt-3">
            These drafts are a starting point – feel free to tweak to match your voice.
          </p>

          {content.map((section, i) => (
            <ContentSection key={i} section={section} />
          ))}

          <div className="bg-accent-50 rounded-xl p-5 border border-accent-100 text-center">
            <p className="text-sm text-accent-800">
              We cooked up some marketing ideas for you! Like what you see?
              Head to the{' '}
              <a href="/plan" className="font-semibold underline">
                Plan page
              </a>{' '}
              to schedule them.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

function ContentSection({
  section,
}: {
  section: { platform: string; icon: string; items: { text: string; insightTag?: string }[] };
}) {
  return (
    <div className="bg-white rounded-xl border border-border overflow-hidden">
      <div className="px-5 py-3 bg-surface-alt border-b border-border flex items-center gap-2">
        <div className="text-text-secondary">{platformIcons[section.icon]}</div>
        <h3 className="font-semibold text-sm text-text-primary">{section.platform}</h3>
      </div>
      <div className="divide-y divide-border">
        {section.items.map((item, i) => (
          <ContentItem key={i} item={item} />
        ))}
      </div>
    </div>
  );
}

function ContentItem({ item }: { item: { text: string; insightTag?: string } }) {
  const [copied, setCopied] = useState(false);

  const copyText = () => {
    navigator.clipboard.writeText(item.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="p-5">
      <pre className="text-sm text-text-primary whitespace-pre-wrap font-sans leading-relaxed">
        {item.text}
      </pre>
      <div className="flex items-center gap-2 mt-3">
        {item.insightTag && (
          <span className="flex items-center gap-1 px-2 py-0.5 bg-brand-50 text-brand-700 text-xs rounded-full">
            <Tag className="w-3 h-3" />
            {item.insightTag}
          </span>
        )}
        <div className="ml-auto flex gap-2">
          <button
            onClick={copyText}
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
    </div>
  );
}
