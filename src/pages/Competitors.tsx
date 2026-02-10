import { useState } from 'react';
import {
  Search,
  Twitter,
  Trophy,
  MessageCircle,
  Video,
  Play,
  ThumbsUp,
  ThumbsDown,
  Target,
  Rocket,
  ChevronDown,
  ChevronUp,
  Zap,
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { competitorInsights } from '../data/mockData';

const channelIcons: Record<string, React.ReactNode> = {
  twitter: <Twitter className="w-4 h-4" />,
  trophy: <Trophy className="w-4 h-4" />,
  messageCircle: <MessageCircle className="w-4 h-4" />,
  video: <Video className="w-4 h-4" />,
  play: <Play className="w-4 h-4" />,
};

const strengthColors: Record<string, string> = {
  high: 'bg-green-100 text-green-700',
  moderate: 'bg-yellow-100 text-yellow-700',
  low: 'bg-orange-100 text-orange-700',
  none: 'bg-gray-100 text-gray-500',
};

const strengthLabels: Record<string, string> = {
  high: 'Strong',
  moderate: 'Moderate',
  low: 'Low',
  none: 'Not Found',
};

const PIE_COLORS = ['#14b8a6', '#fb923c', '#6366f1', '#f43f5e', '#94a3b8'];

export default function Competitors() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [showSearch, setShowSearch] = useState(false);
  const competitor = competitorInsights[selectedIndex];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Search className="w-6 h-6 text-brand-500" />
          Competitor Insights
        </h1>
        <p className="text-text-secondary mt-1">
          See what audiences competitors attract and how you can stand out.
        </p>
      </div>

      {/* Competitor selector */}
      <div className="bg-white rounded-xl border border-border p-4">
        <div className="flex items-center gap-3">
          <label className="text-sm font-medium text-text-secondary whitespace-nowrap">Analyze:</label>
          <div className="flex gap-2 flex-wrap">
            {competitorInsights.map((c, i) => (
              <button
                key={c.name}
                onClick={() => setSelectedIndex(i)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedIndex === i
                    ? 'bg-brand-500 text-white'
                    : 'bg-surface-alt text-text-secondary hover:bg-surface-alt hover:text-text-primary'
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>
          <button
            onClick={() => setShowSearch(!showSearch)}
            className="ml-auto text-xs text-brand-600 hover:text-brand-700 font-medium"
          >
            + Add competitor
          </button>
        </div>
        {showSearch && (
          <div className="mt-3 flex gap-2">
            <input
              type="text"
              placeholder="Enter competitor name or URL..."
              className="flex-1 px-3 py-2 text-sm border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
            />
            <button className="px-4 py-2 bg-brand-500 text-white text-sm font-medium rounded-lg hover:bg-brand-600 transition-colors">
              Analyze
            </button>
          </div>
        )}
      </div>

      {/* Competitor overview */}
      <div className="bg-white rounded-xl border border-border p-6 animate-fade-in-delay-1">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-surface-alt rounded-xl flex items-center justify-center text-lg font-bold text-text-secondary">
            {competitor.name.charAt(0)}
          </div>
          <div>
            <h2 className="text-lg font-bold">{competitor.name}</h2>
            <p className="text-sm text-text-secondary mt-0.5">{competitor.description}</p>
          </div>
        </div>
      </div>

      {/* Two column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Audience breakdown */}
        <div className="bg-white rounded-xl border border-border p-6 animate-fade-in-delay-1">
          <h3 className="font-semibold text-text-primary mb-4 flex items-center gap-2">
            <Target className="w-4 h-4 text-brand-500" />
            Audience Breakdown
          </h3>
          <div className="flex items-center gap-6">
            <div className="w-40 h-40 shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={competitor.audienceBreakdown}
                    dataKey="percentage"
                    nameKey="segment"
                    cx="50%"
                    cy="50%"
                    outerRadius={65}
                    innerRadius={35}
                  >
                    {competitor.audienceBreakdown.map((_, i) => (
                      <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value) => `${value}%`}
                    contentStyle={{ fontSize: '12px', borderRadius: '8px', border: '1px solid #e2e8f0' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2 flex-1">
              {competitor.audienceBreakdown.map((seg, i) => (
                <div key={seg.segment} className="flex items-center gap-2 text-sm">
                  <div
                    className="w-3 h-3 rounded-full shrink-0"
                    style={{ backgroundColor: PIE_COLORS[i % PIE_COLORS.length] }}
                  />
                  <span className="text-text-secondary flex-1">{seg.segment}</span>
                  <span className="font-medium">{seg.percentage}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Channel presence */}
        <div className="bg-white rounded-xl border border-border p-6 animate-fade-in-delay-2">
          <h3 className="font-semibold text-text-primary mb-4 flex items-center gap-2">
            <Zap className="w-4 h-4 text-brand-500" />
            Channel Presence
          </h3>
          <div className="space-y-3">
            {competitor.channels.map((ch) => (
              <div key={ch.name} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-surface-alt flex items-center justify-center text-text-secondary">
                  {channelIcons[ch.icon]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">{ch.name}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${strengthColors[ch.strength]}`}>
                      {strengthLabels[ch.strength]}
                    </span>
                  </div>
                  <p className="text-xs text-text-muted truncate">{ch.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* User feedback */}
      <div className="bg-white rounded-xl border border-border p-6 animate-fade-in-delay-2">
        <h3 className="font-semibold text-text-primary mb-4 flex items-center gap-2">
          <MessageCircle className="w-4 h-4 text-brand-500" />
          What Their Users Say
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {competitor.reviews.map((rev, i) => (
            <div
              key={i}
              className={`p-4 rounded-lg border ${
                rev.sentiment === 'positive' ? 'border-green-200 bg-green-50/50' : 'border-red-200 bg-red-50/50'
              }`}
            >
              <div className="flex items-start gap-2">
                {rev.sentiment === 'positive' ? (
                  <ThumbsUp className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                ) : (
                  <ThumbsDown className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
                )}
                <div>
                  <p className="text-sm text-text-primary leading-relaxed">"{rev.quote}"</p>
                  <p className="text-xs text-text-muted mt-1">Mentioned in {rev.mentions} reviews</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Opportunities */}
      <OpportunitiesPanel opportunities={competitor.opportunities} />

      {/* CTA */}
      <div className="text-center py-4">
        <p className="text-sm text-text-muted mb-2">
          Now that you know where the gaps are...
        </p>
        <a
          href="/trends"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-500 text-white text-sm font-medium rounded-lg hover:bg-brand-600 transition-colors"
        >
          See what's trending in marketing <Rocket className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}

function OpportunitiesPanel({ opportunities }: { opportunities: string[] }) {
  const [expanded, setExpanded] = useState(true);

  return (
    <div className="bg-gradient-to-br from-brand-50 to-accent-50 rounded-xl border border-brand-200 p-6 animate-fade-in-delay-3">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between"
      >
        <h3 className="font-semibold text-text-primary flex items-center gap-2">
          <Rocket className="w-4 h-4 text-brand-600" />
          Hidden Opportunities
        </h3>
        {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </button>
      {expanded && (
        <div className="mt-4 space-y-3">
          {opportunities.map((opp, i) => (
            <div key={i} className="flex gap-3 text-sm">
              <span className="text-brand-600 font-bold shrink-0">
                {i === 0 ? '🚀' : i === 1 ? '📈' : i === 2 ? '📱' : '🤝'}
              </span>
              <p className="text-text-secondary leading-relaxed">{opp}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
