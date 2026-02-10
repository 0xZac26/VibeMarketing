import {
  BarChart3,
  Star,
  Lightbulb,
  Users,
  AlertTriangle,
  ArrowRight,
  Upload,
  Database,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { featureUsageData, usageInsights } from '../data/mockData';
import { Link } from 'react-router-dom';

const insightIcons: Record<string, React.ReactNode> = {
  popular: <Star className="w-4 h-4 text-amber-500" />,
  surprise: <Lightbulb className="w-4 h-4 text-brand-500" />,
  'power-user': <Users className="w-4 h-4 text-indigo-500" />,
  'drop-off': <AlertTriangle className="w-4 h-4 text-orange-500" />,
};

const insightBorders: Record<string, string> = {
  popular: 'border-l-amber-400',
  surprise: 'border-l-brand-400',
  'power-user': 'border-l-indigo-400',
  'drop-off': 'border-l-orange-400',
};

const BAR_COLORS = ['#14b8a6', '#14b8a6', '#14b8a6', '#14b8a6', '#14b8a6', '#94a3b8', '#fb923c'];

export default function Usage() {
  const maxCount = Math.max(...featureUsageData.map((d) => d.count));

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-brand-500" />
          Your Product Insights
        </h1>
        <p className="text-text-secondary mt-1">
          See how people use your product and what it tells us about marketing opportunities.
        </p>
      </div>

      {/* Data status */}
      <div className="bg-white rounded-xl border border-border p-4 flex items-center gap-3 animate-fade-in-delay-1">
        <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
          <Database className="w-5 h-5 text-green-600" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-medium text-text-primary">Sample data loaded</p>
          <p className="text-xs text-text-muted">Last 30 days usage from 847 users (demo data)</p>
        </div>
        <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-brand-600 border border-brand-200 rounded-lg hover:bg-brand-50 transition-colors">
          <Upload className="w-3.5 h-3.5" />
          Upload your data
        </button>
      </div>

      {/* Highlight badges */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 animate-fade-in-delay-1">
        <div className="bg-white rounded-xl border border-border p-4 text-center">
          <p className="text-2xl font-bold text-brand-600">78%</p>
          <p className="text-xs text-text-muted mt-1">sessions use Quick Summary</p>
          <p className="text-xs text-brand-600 font-medium mt-0.5">Most Popular</p>
        </div>
        <div className="bg-white rounded-xl border border-border p-4 text-center">
          <p className="text-2xl font-bold text-accent-500">420</p>
          <p className="text-xs text-text-muted mt-1">audio transcriptions</p>
          <p className="text-xs text-accent-600 font-medium mt-0.5">Unexpected Use</p>
        </div>
        <div className="bg-white rounded-xl border border-border p-4 text-center">
          <p className="text-2xl font-bold text-indigo-500">12</p>
          <p className="text-xs text-text-muted mt-1">power users (100+ docs)</p>
          <p className="text-xs text-indigo-600 font-medium mt-0.5">Potential Evangelists</p>
        </div>
      </div>

      {/* Feature usage chart */}
      <div className="bg-white rounded-xl border border-border p-6 animate-fade-in-delay-2">
        <h3 className="font-semibold text-text-primary mb-4">Feature Usage (Last 30 Days)</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={featureUsageData} layout="vertical" margin={{ left: 20, right: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <YAxis
                type="category"
                dataKey="name"
                tick={{ fontSize: 12, fill: '#475569' }}
                width={120}
              />
              <Tooltip
                contentStyle={{
                  fontSize: '12px',
                  borderRadius: '8px',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                }}
                formatter={(value) => [Number(value).toLocaleString() + ' uses', 'Count']}
              />
              <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                {featureUsageData.map((entry, i) => (
                  <Cell
                    key={entry.name}
                    fill={
                      entry.count === maxCount
                        ? '#14b8a6'
                        : entry.name === 'Audio Transcription'
                          ? '#fb923c'
                          : BAR_COLORS[i] || '#94a3b8'
                    }
                    opacity={entry.count === maxCount || entry.name === 'Audio Transcription' ? 1 : 0.6}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="flex gap-4 mt-3 text-xs text-text-muted">
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded bg-brand-500 inline-block" /> Most used
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded bg-accent-400 inline-block" /> Surprise usage
          </span>
        </div>
      </div>

      {/* Insights list */}
      <div className="space-y-4 animate-fade-in-delay-2">
        <h3 className="font-semibold text-text-primary">Marketing Insights from Your Data</h3>
        {usageInsights.map((insight, i) => (
          <div
            key={i}
            className={`bg-white rounded-xl border border-border border-l-4 ${insightBorders[insight.type]} p-5`}
          >
            <div className="flex items-start gap-3">
              <div className="mt-0.5 shrink-0">{insightIcons[insight.type]}</div>
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h4 className="font-semibold text-sm text-text-primary">{insight.title}</h4>
                  {insight.metric && (
                    <span className="text-xs px-2 py-0.5 bg-surface-alt rounded-full text-text-muted font-mono">
                      {insight.metric}
                    </span>
                  )}
                </div>
                <p className="text-sm text-text-secondary mt-1 leading-relaxed">
                  {insight.description}
                </p>
                <div className="mt-3 bg-brand-50 rounded-lg p-3">
                  <p className="text-xs font-semibold text-brand-700 uppercase tracking-wider mb-1">
                    Marketing Suggestion
                  </p>
                  <p className="text-sm text-brand-800">{insight.suggestion}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="text-center py-4">
        <p className="text-sm text-text-muted mb-2">
          Ready to turn these insights into content?
        </p>
        <Link
          to="/ideas"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-500 text-white text-sm font-medium rounded-lg hover:bg-brand-600 transition-colors"
        >
          Generate marketing ideas <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
