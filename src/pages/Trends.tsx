import { useState } from 'react';
import {
  TrendingUp,
  Twitter,
  Trophy,
  MessageCircle,
  Video,
  Heart,
  Repeat2,
  MessageSquare,
  ArrowUpRight,
  Eye,
  Share2,
  Bookmark,
  Megaphone,
  Flame,
  Users,
  ChevronDown,
  ChevronUp,
  Copy,
  Check,
} from 'lucide-react';
import { trendExamples, trendHighlights } from '../data/mockData';

type Platform = 'all' | 'twitter' | 'producthunt' | 'reddit' | 'tiktok';

const platformFilters: { value: Platform; label: string; icon: React.ReactNode }[] = [
  { value: 'all', label: 'All', icon: null },
  { value: 'twitter', label: 'Twitter/X', icon: <Twitter className="w-3.5 h-3.5" /> },
  { value: 'producthunt', label: 'Product Hunt', icon: <Trophy className="w-3.5 h-3.5" /> },
  { value: 'reddit', label: 'Reddit', icon: <MessageCircle className="w-3.5 h-3.5" /> },
  { value: 'tiktok', label: 'TikTok', icon: <Video className="w-3.5 h-3.5" /> },
];

const platformIcons: Record<string, React.ReactNode> = {
  twitter: <Twitter className="w-4 h-4" />,
  producthunt: <Trophy className="w-4 h-4" />,
  reddit: <MessageCircle className="w-4 h-4" />,
  tiktok: <Video className="w-4 h-4" />,
};

const platformColors: Record<string, string> = {
  twitter: 'bg-blue-50 text-blue-600',
  producthunt: 'bg-orange-50 text-orange-600',
  reddit: 'bg-red-50 text-red-600',
  tiktok: 'bg-purple-50 text-purple-600',
};

const highlightIcons: Record<string, React.ReactNode> = {
  megaphone: <Megaphone className="w-5 h-5 text-brand-600" />,
  flame: <Flame className="w-5 h-5 text-accent-500" />,
  users: <Users className="w-5 h-5 text-indigo-500" />,
};

const metricIcons: Record<string, React.ReactNode> = {
  Likes: <Heart className="w-3.5 h-3.5" />,
  Retweets: <Repeat2 className="w-3.5 h-3.5" />,
  Replies: <MessageSquare className="w-3.5 h-3.5" />,
  Comments: <MessageSquare className="w-3.5 h-3.5" />,
  Upvotes: <ArrowUpRight className="w-3.5 h-3.5" />,
  Views: <Eye className="w-3.5 h-3.5" />,
  Shares: <Share2 className="w-3.5 h-3.5" />,
  Bookmarks: <Bookmark className="w-3.5 h-3.5" />,
};

export default function Trends() {
  const [platform, setPlatform] = useState<Platform>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = platform === 'all'
    ? trendExamples
    : trendExamples.filter((t) => t.platform === platform);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <TrendingUp className="w-6 h-6 text-brand-500" />
          Marketing Trends & Hooks
        </h1>
        <p className="text-text-secondary mt-1">
          Learn from what's working for others. Top performing indie product launch strategies.
        </p>
      </div>

      {/* Trend highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 animate-fade-in-delay-1">
        {trendHighlights.map((h, i) => (
          <div
            key={i}
            className="bg-white rounded-xl border border-border p-4 flex items-start gap-3"
          >
            <div className="shrink-0 mt-0.5">{highlightIcons[h.icon]}</div>
            <p className="text-sm text-text-secondary leading-relaxed">{h.text}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex gap-2 flex-wrap animate-fade-in-delay-1">
        {platformFilters.map((f) => (
          <button
            key={f.value}
            onClick={() => setPlatform(f.value)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              platform === f.value
                ? 'bg-brand-500 text-white'
                : 'bg-white border border-border text-text-secondary hover:border-brand-300'
            }`}
          >
            {f.icon}
            {f.label}
          </button>
        ))}
      </div>

      {/* Examples */}
      <div className="space-y-4">
        {filtered.map((example) => (
          <TrendCard
            key={example.id}
            example={example}
            expanded={expandedId === example.id}
            onToggle={() => setExpandedId(expandedId === example.id ? null : example.id)}
          />
        ))}
      </div>

      {/* Guidance */}
      <div className="bg-brand-50 rounded-xl p-5 border border-brand-100 text-center">
        <p className="text-sm text-brand-800">
          See a hook you like? Head to the{' '}
          <a href="/ideas" className="font-semibold underline">
            Ideas Generator
          </a>{' '}
          and we'll help you write content using these strategies.
        </p>
      </div>
    </div>
  );
}

function TrendCard({
  example,
  expanded,
  onToggle,
}: {
  example: typeof trendExamples[number];
  expanded: boolean;
  onToggle: () => void;
}) {
  const [copied, setCopied] = useState(false);

  const copyHook = () => {
    navigator.clipboard.writeText(example.snippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-xl border border-border overflow-hidden hover:border-brand-200 transition-colors">
      <div className="p-5">
        <div className="flex items-start gap-4">
          <div className={`w-10 h-10 rounded-lg ${platformColors[example.platform]} flex items-center justify-center shrink-0`}>
            {platformIcons[example.platform]}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-semibold text-sm text-text-primary">{example.title}</h3>
              <span className="text-xs text-text-muted">{example.date}</span>
            </div>
            <p className="text-sm text-text-secondary mt-2 leading-relaxed italic">
              {example.snippet}
            </p>
            <div className="flex items-center gap-4 mt-3">
              {example.metrics.map((m) => (
                <span key={m.label} className="flex items-center gap-1 text-xs text-text-muted">
                  {metricIcons[m.label] || null}
                  {m.value}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-2 mt-3">
              <span className="px-2.5 py-1 bg-accent-50 text-accent-600 text-xs font-medium rounded-full">
                Hook: {example.hookType}
              </span>
              <button
                onClick={copyHook}
                className="ml-auto flex items-center gap-1 px-2 py-1 text-xs text-text-muted hover:text-brand-600 transition-colors"
              >
                {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                {copied ? 'Copied!' : 'Copy'}
              </button>
              <button
                onClick={onToggle}
                className="flex items-center gap-1 px-2 py-1 text-xs font-medium text-brand-600 hover:text-brand-700 transition-colors"
              >
                {expanded ? 'Less' : 'Details'}
                {expanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {expanded && (
        <div className="px-5 pb-5 pt-0 border-t border-border mt-0 pt-4 mx-5 space-y-3">
          <div>
            <p className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-1">Hook Analysis</p>
            <p className="text-sm text-text-secondary">{example.hookAnalysis}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-1">Why It Worked</p>
            <p className="text-sm text-text-secondary">{example.whyItWorked}</p>
          </div>
          <div className="bg-brand-50 rounded-lg p-3">
            <p className="text-xs font-semibold text-brand-700 uppercase tracking-wider mb-1">Takeaway for You</p>
            <p className="text-sm text-brand-800">{example.takeaway}</p>
          </div>
        </div>
      )}
    </div>
  );
}
