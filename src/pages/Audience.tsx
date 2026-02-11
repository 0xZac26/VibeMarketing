import { useState } from 'react';
import {
  Users,
  Target,
  Sparkles,
  Loader2,
  MapPin,
  MessageSquare,
  Crosshair,
  Heart,
  Copy,
  Check,
} from 'lucide-react';
import { audiencePersonas } from '../data/audienceData';
import { sampleProduct } from '../data/mockData';
import type { AudiencePersona } from '../types';

export default function Audience() {
  const [generated, setGenerated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [productName, setProductName] = useState(sampleProduct.name);
  const [productDesc, setProductDesc] = useState(sampleProduct.tagline);

  const handleGenerate = () => {
    setLoading(true);
    setTimeout(() => {
      setGenerated(true);
      setLoading(false);
      setExpandedId(audiencePersonas[0].id);
    }, 1500);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Users className="w-6 h-6 text-brand-500" />
          Audience Personas
        </h1>
        <p className="text-text-secondary mt-1">
          Discover who your ideal users are, where they hang out, and how to reach them.
        </p>
      </div>

      {/* Config */}
      <div className="bg-white rounded-xl border border-border p-6 space-y-4 animate-fade-in-delay-1">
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
            <label className="text-xs font-semibold text-text-muted uppercase tracking-wider">What it does</label>
            <input
              type="text"
              value={productDesc}
              onChange={(e) => setProductDesc(e.target.value)}
              className="mt-2 w-full px-3 py-2 text-sm border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
            />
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
              Finding your people...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              {generated ? 'Regenerate Personas' : 'Discover My Audience'}
            </>
          )}
        </button>
      </div>

      {/* Generated personas */}
      {generated && (
        <div className="space-y-6 animate-fade-in">
          <div className="flex items-center gap-2">
            <Target className="w-5 h-5 text-accent-500" />
            <h2 className="text-lg font-bold">Your Target Personas</h2>
          </div>
          <p className="text-sm text-text-muted -mt-3">
            We identified {audiencePersonas.length} audience segments for your product. Click to explore each one.
          </p>

          {/* Persona overview cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {audiencePersonas.map((persona) => (
              <button
                key={persona.id}
                onClick={() => setExpandedId(expandedId === persona.id ? null : persona.id)}
                className={`text-left p-4 rounded-xl border transition-all ${
                  expandedId === persona.id
                    ? 'border-brand-300 bg-brand-50/50 shadow-sm'
                    : 'border-border bg-white hover:border-brand-200'
                }`}
              >
                <span className="text-2xl">{persona.emoji}</span>
                <h3 className="font-semibold text-sm mt-2 text-text-primary">{persona.name}</h3>
                <p className="text-xs text-text-muted mt-1 line-clamp-2">{persona.description}</p>
              </button>
            ))}
          </div>

          {/* Expanded persona detail */}
          {expandedId && (
            <PersonaDetail
              persona={audiencePersonas.find((p) => p.id === expandedId)!}
            />
          )}

          {/* Tip */}
          <div className="bg-brand-50 rounded-xl p-5 border border-brand-100">
            <h4 className="font-semibold text-sm text-brand-800 mb-2">Audience targeting tips</h4>
            <ul className="space-y-1.5 text-sm text-brand-700">
              <li className="flex items-start gap-2">
                <span className="shrink-0 font-bold">1.</span>
                <span>Start with ONE persona. It's better to nail messaging for one group than be mediocre for all.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="shrink-0 font-bold">2.</span>
                <span>Go where your audience already is. Don't build an audience from scratch on a new platform.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="shrink-0 font-bold">3.</span>
                <span>Speak their language. Use the exact words they use to describe their problems.</span>
              </li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

function PersonaDetail({ persona }: { persona: AudiencePersona }) {
  const [copiedAngle, setCopiedAngle] = useState(false);

  const copyAngle = () => {
    navigator.clipboard.writeText(persona.messagingAngle);
    setCopiedAngle(true);
    setTimeout(() => setCopiedAngle(false), 2000);
  };

  return (
    <div className="bg-white rounded-xl border border-border p-6 space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex items-start gap-4">
        <span className="text-4xl">{persona.emoji}</span>
        <div>
          <h3 className="text-lg font-bold text-text-primary">{persona.name}</h3>
          <p className="text-sm text-text-secondary mt-1">{persona.description}</p>
          <div className="flex items-center gap-2 mt-2">
            <MapPin className="w-3.5 h-3.5 text-text-muted" />
            <span className="text-xs text-text-muted">{persona.demographics}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Pain points */}
        <div>
          <h4 className="text-xs font-semibold text-text-muted uppercase tracking-wider flex items-center gap-1.5 mb-3">
            <Heart className="w-3.5 h-3.5" />
            Pain Points
          </h4>
          <div className="space-y-2">
            {persona.painPoints.map((point, i) => (
              <div key={i} className="flex items-start gap-2 text-sm">
                <span className="w-5 h-5 rounded-full bg-red-50 text-red-500 flex items-center justify-center shrink-0 text-xs font-bold mt-0.5">
                  {i + 1}
                </span>
                <span className="text-text-secondary">{point}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Where to find them */}
        <div>
          <h4 className="text-xs font-semibold text-text-muted uppercase tracking-wider flex items-center gap-1.5 mb-3">
            <Crosshair className="w-3.5 h-3.5" />
            Where to Reach Them
          </h4>
          <div className="space-y-3">
            {persona.channels.map((ch, i) => (
              <div key={i} className="p-3 rounded-lg bg-surface-alt">
                <p className="text-sm font-medium text-text-primary">{ch.name}</p>
                <p className="text-xs text-text-secondary mt-0.5">{ch.strategy}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Messaging angle */}
      <div className="bg-gradient-to-br from-brand-50 to-accent-50 rounded-xl p-5 border border-brand-200">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h4 className="text-xs font-semibold text-brand-700 uppercase tracking-wider flex items-center gap-1.5 mb-2">
              <MessageSquare className="w-3.5 h-3.5" />
              Recommended Messaging Angle
            </h4>
            <p className="text-sm text-brand-800 leading-relaxed">{persona.messagingAngle}</p>
          </div>
          <button
            onClick={copyAngle}
            className="shrink-0 flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-brand-600 hover:text-brand-700 border border-brand-200 rounded-lg hover:bg-brand-100 transition-colors"
          >
            {copiedAngle ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
            {copiedAngle ? 'Copied!' : 'Copy'}
          </button>
        </div>
      </div>
    </div>
  );
}
