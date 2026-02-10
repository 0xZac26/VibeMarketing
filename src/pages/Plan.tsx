import { useState } from 'react';
import {
  Calendar,
  Twitter,
  Trophy,
  MessageCircle,
  Video,
  CheckCircle2,
  Circle,
  Clock,
  Plus,
  Trash2,
} from 'lucide-react';
import { defaultPlanItems } from '../data/mockData';
import type { PlanItem } from '../types';

const platformIcons: Record<string, React.ReactNode> = {
  'Twitter/X': <Twitter className="w-4 h-4" />,
  'Product Hunt': <Trophy className="w-4 h-4" />,
  Reddit: <MessageCircle className="w-4 h-4" />,
  TikTok: <Video className="w-4 h-4" />,
};

const platformColors: Record<string, string> = {
  'Twitter/X': 'bg-blue-50 text-blue-600 border-blue-200',
  'Product Hunt': 'bg-orange-50 text-orange-600 border-orange-200',
  Reddit: 'bg-red-50 text-red-600 border-red-200',
  TikTok: 'bg-purple-50 text-purple-600 border-purple-200',
};

const statusIcons: Record<string, React.ReactNode> = {
  planned: <Circle className="w-4 h-4 text-text-muted" />,
  posted: <Clock className="w-4 h-4 text-amber-500" />,
  done: <CheckCircle2 className="w-4 h-4 text-green-500" />,
};

export default function Plan() {
  const [items, setItems] = useState<PlanItem[]>(defaultPlanItems);

  const cycleStatus = (id: string) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const next: Record<string, PlanItem['status']> = {
          planned: 'posted',
          posted: 'done',
          done: 'planned',
        };
        return { ...item, status: next[item.status] };
      })
    );
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const addItem = () => {
    const newItem: PlanItem = {
      id: String(Date.now()),
      day: 'Saturday',
      platform: 'Twitter/X',
      content: 'New marketing task...',
      status: 'planned',
    };
    setItems((prev) => [...prev, newItem]);
  };

  const completedCount = items.filter((i) => i.status === 'done').length;
  const postedCount = items.filter((i) => i.status === 'posted').length;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Calendar className="w-6 h-6 text-brand-500" />
          My Marketing Plan
        </h1>
        <p className="text-text-secondary mt-1">
          Schedule and track your outreach. Pick ideas from the generator and organize them here.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 animate-fade-in-delay-1">
        <div className="bg-white rounded-xl border border-border p-4 text-center">
          <p className="text-2xl font-bold text-text-primary">{items.length}</p>
          <p className="text-xs text-text-muted mt-0.5">Total tasks</p>
        </div>
        <div className="bg-white rounded-xl border border-border p-4 text-center">
          <p className="text-2xl font-bold text-amber-500">{postedCount}</p>
          <p className="text-xs text-text-muted mt-0.5">Posted</p>
        </div>
        <div className="bg-white rounded-xl border border-border p-4 text-center">
          <p className="text-2xl font-bold text-green-500">{completedCount}</p>
          <p className="text-xs text-text-muted mt-0.5">Completed</p>
        </div>
      </div>

      {/* Plan items */}
      <div className="space-y-3 animate-fade-in-delay-1">
        {items.map((item) => (
          <div
            key={item.id}
            className={`bg-white rounded-xl border border-border p-4 flex items-center gap-4 transition-all ${
              item.status === 'done' ? 'opacity-60' : ''
            }`}
          >
            {/* Status toggle */}
            <button
              onClick={() => cycleStatus(item.id)}
              className="shrink-0 hover:scale-110 transition-transform"
              title={`Status: ${item.status}. Click to change.`}
            >
              {statusIcons[item.status]}
            </button>

            {/* Day */}
            <div className="w-24 shrink-0">
              <p className="text-sm font-semibold text-text-primary">{item.day}</p>
            </div>

            {/* Platform badge */}
            <div
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border shrink-0 ${
                platformColors[item.platform] || 'bg-surface-alt text-text-secondary border-border'
              }`}
            >
              {platformIcons[item.platform]}
              {item.platform}
            </div>

            {/* Content */}
            <p
              className={`flex-1 text-sm text-text-secondary ${
                item.status === 'done' ? 'line-through' : ''
              }`}
            >
              {item.content}
            </p>

            {/* Delete */}
            <button
              onClick={() => removeItem(item.id)}
              className="shrink-0 text-text-muted hover:text-red-500 transition-colors p-1"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Add button */}
      <button
        onClick={addItem}
        className="w-full py-3 border-2 border-dashed border-border rounded-xl text-sm font-medium text-text-muted hover:border-brand-300 hover:text-brand-600 transition-colors flex items-center justify-center gap-2"
      >
        <Plus className="w-4 h-4" />
        Add marketing task
      </button>

      {/* Tips */}
      <div className="bg-brand-50 rounded-xl p-5 border border-brand-100">
        <h4 className="font-semibold text-sm text-brand-800 mb-2">Tips for your launch week</h4>
        <ul className="space-y-1.5 text-sm text-brand-700">
          <li className="flex items-start gap-2">
            <span className="shrink-0">1.</span>
            <span>Post your Twitter thread early morning (8-9am your audience's timezone) for maximum reach.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="shrink-0">2.</span>
            <span>Launch on Product Hunt on Tuesday for optimal visibility.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="shrink-0">3.</span>
            <span>Engage with EVERY comment you get. Genuine conversations grow your following.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="shrink-0">4.</span>
            <span>On Reddit, ask for feedback instead of announcing. Authenticity beats self-promotion.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="shrink-0">5.</span>
            <span>Share your metrics at the end of the week – people love transparency from indie makers.</span>
          </li>
        </ul>
      </div>

      {/* Empty state encouragement */}
      {items.length === 0 && (
        <div className="text-center py-12">
          <Calendar className="w-12 h-12 text-text-muted mx-auto mb-3" />
          <p className="text-text-secondary font-medium">No actions planned yet.</p>
          <p className="text-sm text-text-muted mt-1">
            Go to{' '}
            <a href="/ideas" className="text-brand-600 font-medium">
              Ideas
            </a>{' '}
            and generate some marketing content to get started!
          </p>
        </div>
      )}
    </div>
  );
}
