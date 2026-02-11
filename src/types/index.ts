export interface Product {
  name: string;
  tagline: string;
  description: string;
  vibeTags: string[];
}

export interface CompetitorInsight {
  name: string;
  description: string;
  audienceBreakdown: { segment: string; percentage: number }[];
  channels: { name: string; strength: 'high' | 'moderate' | 'low' | 'none'; detail: string; icon: string }[];
  reviews: { quote: string; sentiment: 'positive' | 'negative'; mentions: number }[];
  opportunities: string[];
}

export interface TrendExample {
  id: string;
  platform: 'twitter' | 'producthunt' | 'reddit' | 'tiktok';
  title: string;
  snippet: string;
  metrics: { label: string; value: string }[];
  hookType: string;
  hookAnalysis: string;
  whyItWorked: string;
  takeaway: string;
  date: string;
}

export interface UsageInsight {
  type: 'popular' | 'surprise' | 'power-user' | 'drop-off';
  title: string;
  description: string;
  suggestion: string;
  metric?: string;
}

export interface FeatureUsage {
  name: string;
  count: number;
}

export interface GeneratedContent {
  platform: string;
  icon: string;
  items: { text: string; insightTag?: string }[];
}

export interface PlanItem {
  id: string;
  day: string;
  platform: string;
  content: string;
  status: 'planned' | 'posted' | 'done';
}

export interface LandingSection {
  id: string;
  type: 'hero' | 'features' | 'social-proof' | 'cta' | 'faq' | 'how-it-works';
  title: string;
  content: string[];
}

export interface AudiencePersona {
  id: string;
  name: string;
  emoji: string;
  description: string;
  painPoints: string[];
  channels: { name: string; strategy: string }[];
  messagingAngle: string;
  demographics: string;
}

export interface LaunchTask {
  id: string;
  phase: 'pre-launch' | 'launch-day' | 'post-launch';
  task: string;
  detail: string;
  completed: boolean;
  priority: 'high' | 'medium' | 'low';
}
