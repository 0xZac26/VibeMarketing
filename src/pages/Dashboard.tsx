import { Link } from 'react-router-dom';
import {
  Search,
  TrendingUp,
  Lightbulb,
  ArrowRight,
  Pencil,
  Users,
  LayoutTemplate,
  Rocket,
} from 'lucide-react';
import { sampleProduct } from '../data/mockData';

export default function Dashboard() {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome */}
      <div>
        <h1 className="text-2xl font-bold text-text-primary">
          Hello, Builder! Ready to find your audience?
        </h1>
        <p className="text-text-secondary mt-1">
          Let's turn your product into something people can't stop talking about.
        </p>
      </div>

      {/* Product summary */}
      <div className="bg-white rounded-xl border border-border p-6 animate-fade-in-delay-1">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-medium text-text-muted uppercase tracking-wider">Your Product</p>
            <h2 className="text-xl font-bold mt-1">{sampleProduct.name}</h2>
            <p className="text-text-secondary mt-1">{sampleProduct.tagline}</p>
            <div className="flex gap-2 mt-3">
              {sampleProduct.vibeTags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-0.5 bg-brand-50 text-brand-700 text-xs font-medium rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <button className="text-text-muted hover:text-text-primary transition-colors p-2 rounded-lg hover:bg-surface-alt">
            <Pencil className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Insight cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <InsightCard
          icon={<Search className="w-5 h-5" />}
          iconBg="bg-blue-50 text-blue-600"
          title="Competitor Insight"
          text="35% of BrieflyAI's users are students -- target university communities to reach a ready-made audience."
          link="/competitors"
          delay="animate-fade-in-delay-1"
        />
        <InsightCard
          icon={<TrendingUp className="w-5 h-5" />}
          iconBg="bg-amber-50 text-amber-600"
          title="Trending Hook"
          text="'Personal founder story' threads are getting massive engagement on Twitter this month."
          link="/trends"
          delay="animate-fade-in-delay-2"
        />
        <InsightCard
          icon={<Lightbulb className="w-5 h-5" />}
          iconBg="bg-emerald-50 text-emerald-600"
          title="Usage Surprise"
          text="Users are summarizing podcast transcripts! A use case you never promoted -- until now."
          link="/usage"
          delay="animate-fade-in-delay-3"
        />
      </div>

      {/* Marketing workflow */}
      <div className="animate-fade-in-delay-2">
        <h3 className="font-semibold text-text-primary mb-4">Your Marketing Workflow</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <WorkflowStep
            step={1}
            title="Research"
            description="Understand your competitors and audience"
            links={[
              { label: 'Competitors', to: '/competitors' },
              { label: 'Audience', to: '/audience' },
              { label: 'Trends', to: '/trends' },
            ]}
          />
          <WorkflowStep
            step={2}
            title="Create"
            description="Generate copy and content for every channel"
            links={[
              { label: 'Ideas', to: '/ideas' },
              { label: 'Landing Page', to: '/landing' },
              { label: 'Usage Insights', to: '/usage' },
            ]}
          />
          <WorkflowStep
            step={3}
            title="Ship"
            description="Plan your launch and track progress"
            links={[
              { label: 'Plan', to: '/plan' },
              { label: 'Launch', to: '/launch' },
            ]}
          />
        </div>
      </div>

      {/* Quick actions */}
      <div className="bg-white rounded-xl border border-border p-6 animate-fade-in-delay-3">
        <h3 className="font-semibold text-text-primary mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <QuickAction
            icon={<Search className="w-4 h-4" />}
            label="Analyze a competitor"
            description="See where their audience hangs out"
            to="/competitors"
          />
          <QuickAction
            icon={<Users className="w-4 h-4" />}
            label="Find your audience"
            description="Discover target personas and channels"
            to="/audience"
          />
          <QuickAction
            icon={<TrendingUp className="w-4 h-4" />}
            label="Browse trending hooks"
            description="What's working in marketing right now"
            to="/trends"
          />
          <QuickAction
            icon={<Lightbulb className="w-4 h-4" />}
            label="Generate marketing ideas"
            description="Get tailored content drafts"
            to="/ideas"
          />
          <QuickAction
            icon={<LayoutTemplate className="w-4 h-4" />}
            label="Write landing page copy"
            description="Hero, features, CTA, and more"
            to="/landing"
          />
          <QuickAction
            icon={<Rocket className="w-4 h-4" />}
            label="Launch checklist"
            description="Step-by-step guide to shipping"
            to="/launch"
          />
        </div>
      </div>

      {/* Tip */}
      <div className="bg-brand-50 rounded-xl p-5 border border-brand-100">
        <p className="text-sm text-brand-800">
          <span className="font-semibold">Remember:</span> Marketing is just telling people how your product helps.
          We'll help you find the right people and the right words.
        </p>
      </div>
    </div>
  );
}

function WorkflowStep({
  step,
  title,
  description,
  links,
}: {
  step: number;
  title: string;
  description: string;
  links: { label: string; to: string }[];
}) {
  return (
    <div className="bg-white rounded-xl border border-border p-5">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-8 h-8 rounded-full bg-brand-500 text-white flex items-center justify-center text-sm font-bold shrink-0">
          {step}
        </div>
        <div>
          <h4 className="font-semibold text-sm text-text-primary">{title}</h4>
          <p className="text-xs text-text-muted">{description}</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className="px-2.5 py-1 text-xs font-medium text-brand-600 bg-brand-50 rounded-full hover:bg-brand-100 transition-colors"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

function InsightCard({
  icon,
  iconBg,
  title,
  text,
  link,
  delay,
}: {
  icon: React.ReactNode;
  iconBg: string;
  title: string;
  text: string;
  link: string;
  delay: string;
}) {
  return (
    <Link
      to={link}
      className={`bg-white rounded-xl border border-border p-5 hover:border-brand-300 hover:shadow-sm transition-all group ${delay}`}
    >
      <div className={`w-10 h-10 rounded-lg ${iconBg} flex items-center justify-center mb-3`}>
        {icon}
      </div>
      <h3 className="font-semibold text-sm text-text-primary">{title}</h3>
      <p className="text-sm text-text-secondary mt-1 leading-relaxed">{text}</p>
      <span className="inline-flex items-center gap-1 text-xs font-medium text-brand-600 mt-3 group-hover:gap-2 transition-all">
        View details <ArrowRight className="w-3 h-3" />
      </span>
    </Link>
  );
}

function QuickAction({
  icon,
  label,
  description,
  to,
}: {
  icon: React.ReactNode;
  label: string;
  description: string;
  to: string;
}) {
  return (
    <Link
      to={to}
      className="flex items-center gap-3 p-3 rounded-lg border border-border hover:border-brand-300 hover:bg-brand-50/30 transition-all group"
    >
      <div className="w-8 h-8 rounded-lg bg-surface-alt flex items-center justify-center text-text-secondary group-hover:bg-brand-100 group-hover:text-brand-600 transition-colors">
        {icon}
      </div>
      <div>
        <p className="text-sm font-medium text-text-primary">{label}</p>
        <p className="text-xs text-text-muted">{description}</p>
      </div>
    </Link>
  );
}
