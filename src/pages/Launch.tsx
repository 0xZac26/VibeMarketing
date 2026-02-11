import { useState } from 'react';
import {
  Rocket,
  CheckCircle2,
  Circle,
  ChevronDown,
  ChevronUp,
  PartyPopper,
  Target,
  Megaphone,
  BarChart3,
} from 'lucide-react';
import { launchChecklist } from '../data/launchData';
import type { LaunchTask } from '../types';

const phaseConfig: Record<string, { label: string; icon: React.ReactNode; color: string; description: string }> = {
  'pre-launch': {
    label: 'Pre-Launch',
    icon: <Target className="w-5 h-5" />,
    color: 'text-blue-600 bg-blue-50 border-blue-200',
    description: 'Get everything ready before you go live',
  },
  'launch-day': {
    label: 'Launch Day',
    icon: <Megaphone className="w-5 h-5" />,
    color: 'text-orange-600 bg-orange-50 border-orange-200',
    description: 'Execute your launch across all channels',
  },
  'post-launch': {
    label: 'Post-Launch',
    icon: <BarChart3 className="w-5 h-5" />,
    color: 'text-green-600 bg-green-50 border-green-200',
    description: 'Follow up, engage, and grow your momentum',
  },
};

const priorityColors: Record<string, string> = {
  high: 'bg-red-50 text-red-600 border-red-200',
  medium: 'bg-amber-50 text-amber-600 border-amber-200',
  low: 'bg-gray-50 text-gray-500 border-gray-200',
};

export default function Launch() {
  const [tasks, setTasks] = useState<LaunchTask[]>(launchChecklist);
  const [expandedPhase, setExpandedPhase] = useState<string>('pre-launch');

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const phases = ['pre-launch', 'launch-day', 'post-launch'] as const;

  const getPhaseStats = (phase: string) => {
    const phaseTasks = tasks.filter((t) => t.phase === phase);
    const completed = phaseTasks.filter((t) => t.completed).length;
    return { total: phaseTasks.length, completed };
  };

  const totalCompleted = tasks.filter((t) => t.completed).length;
  const totalTasks = tasks.length;
  const progressPercent = Math.round((totalCompleted / totalTasks) * 100);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Rocket className="w-6 h-6 text-brand-500" />
          Launch Checklist
        </h1>
        <p className="text-text-secondary mt-1">
          Your step-by-step guide to launching your product. Check off tasks as you go.
        </p>
      </div>

      {/* Progress */}
      <div className="bg-white rounded-xl border border-border p-6 animate-fade-in-delay-1">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-sm font-semibold text-text-primary">Launch Progress</p>
            <p className="text-xs text-text-muted mt-0.5">{totalCompleted} of {totalTasks} tasks completed</p>
          </div>
          <div className="text-right">
            <span className="text-2xl font-bold text-brand-600">{progressPercent}%</span>
          </div>
        </div>
        <div className="w-full h-3 bg-surface-alt rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-brand-400 to-brand-600 rounded-full transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Phase mini-stats */}
        <div className="grid grid-cols-3 gap-3 mt-4">
          {phases.map((phase) => {
            const stats = getPhaseStats(phase);
            const config = phaseConfig[phase];
            return (
              <button
                key={phase}
                onClick={() => setExpandedPhase(phase)}
                className={`p-3 rounded-lg border text-center transition-all ${
                  expandedPhase === phase
                    ? config.color
                    : 'bg-white border-border hover:border-brand-200'
                }`}
              >
                <p className="text-xs font-semibold">{config.label}</p>
                <p className="text-lg font-bold mt-0.5">
                  {stats.completed}/{stats.total}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Congratulations banner */}
      {progressPercent === 100 && (
        <div className="bg-gradient-to-r from-brand-500 to-accent-500 rounded-xl p-6 text-white text-center animate-fade-in">
          <PartyPopper className="w-8 h-8 mx-auto mb-2" />
          <h3 className="text-lg font-bold">You're launch-ready!</h3>
          <p className="text-sm opacity-90 mt-1">
            All tasks completed. Go ship it and tell the world!
          </p>
        </div>
      )}

      {/* Phase sections */}
      {phases.map((phase) => {
        const config = phaseConfig[phase];
        const phaseTasks = tasks.filter((t) => t.phase === phase);
        const stats = getPhaseStats(phase);
        const isExpanded = expandedPhase === phase;

        return (
          <div key={phase} className="animate-fade-in-delay-1">
            <button
              onClick={() => setExpandedPhase(isExpanded ? '' : phase)}
              className="w-full flex items-center gap-3 p-4 bg-white rounded-xl border border-border hover:border-brand-200 transition-colors"
            >
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${config.color}`}>
                {config.icon}
              </div>
              <div className="text-left flex-1">
                <h3 className="font-semibold text-sm text-text-primary">{config.label}</h3>
                <p className="text-xs text-text-muted">{config.description}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-text-muted">
                  {stats.completed}/{stats.total}
                </span>
                {isExpanded ? (
                  <ChevronUp className="w-4 h-4 text-text-muted" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-text-muted" />
                )}
              </div>
            </button>

            {isExpanded && (
              <div className="mt-2 space-y-2">
                {phaseTasks.map((task) => (
                  <div
                    key={task.id}
                    className={`flex items-start gap-3 p-4 bg-white rounded-xl border border-border transition-all ${
                      task.completed ? 'opacity-60' : ''
                    }`}
                  >
                    <button
                      onClick={() => toggleTask(task.id)}
                      className="shrink-0 mt-0.5 hover:scale-110 transition-transform"
                    >
                      {task.completed ? (
                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                      ) : (
                        <Circle className="w-5 h-5 text-text-muted hover:text-brand-500" />
                      )}
                    </button>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className={`text-sm font-medium ${task.completed ? 'line-through text-text-muted' : 'text-text-primary'}`}>
                          {task.task}
                        </p>
                        <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium border ${priorityColors[task.priority]}`}>
                          {task.priority}
                        </span>
                      </div>
                      <p className="text-xs text-text-muted mt-1 leading-relaxed">{task.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}

      {/* Launch day tips */}
      <div className="bg-brand-50 rounded-xl p-5 border border-brand-100">
        <h4 className="font-semibold text-sm text-brand-800 mb-2">Launch strategy for indie builders</h4>
        <ul className="space-y-1.5 text-sm text-brand-700">
          <li className="flex items-start gap-2">
            <span className="shrink-0 font-bold">1.</span>
            <span>Build in public before launch day. Your audience should know about your product before you "launch."</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="shrink-0 font-bold">2.</span>
            <span>Stagger your posts across platforms. Don't dump everywhere at once – spread across 2-3 days.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="shrink-0 font-bold">3.</span>
            <span>Respond to every comment, DM, and email within the first 48 hours. Early engagement compounds.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="shrink-0 font-bold">4.</span>
            <span>Document everything. Your launch metrics become content for your next post.</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
