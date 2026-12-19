export interface CaseStudy {
  id: string;
  metricBadge: string;
  title: string;
  subtitle: string;
  clientType: string;
  platform: string;
  timeframe: string;
  summary: string;
  challenge: string;
  systemDeployed: string[];
  results: {
    label: string;
    before: string;
    after: string;
  }[];
  retentionCurveBefore: number[];
  retentionCurveAfter: number[];
  thumbnailTheme: 'doc' | 'shorts' | 'founder';
}

export interface PricingTier {
  id: string;
  name: string;
  tagline: string;
  popular?: boolean;
  deliverables: string[];
  ctaLabel: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'youtube-doc-packaging',
    metricBadge: '3.2% → 11.4% CTR',
    title: 'YouTube Documentary Packaging & Retention Edit',
    subtitle: 'Re-engineering curiosity gaps, visual pacing, and first-30-second payoff loops for long-form essays.',
    clientType: 'Tech & Business YouTube Creator (410K Subs)',
    platform: 'YouTube Long-Form',
    timeframe: '60 Days',
    summary:
      'Replaced dense talking-head intros with modular visual hooks, custom kinetic motion graphics, and 3-variant thumbnail psychology testing before every upload.',
    challenge:
      'Strong research scripts were stalling at 28K average views because viewers bounced during slow 45-second setups and cluttered thumbnail compositions.',
    systemDeployed: [
      'A/B/C thumbnail psychology sprints 72 hours prior to upload with single focal-point contrast',
      '0:00–0:15 visual hook blueprint pairing sound design risers with immediate narrative stakes',
      'Pattern-interrupt B-roll rhythm every 4.5 seconds to flatten mid-roll retention drop-offs',
    ],
    results: [
      { label: 'Click-Through Rate', before: '3.2%', after: '11.4%' },
      { label: 'Avg. View Duration', before: '38%', after: '64%' },
      { label: 'Views per Upload', before: '28K', after: '310K' },
    ],
    retentionCurveBefore: [100, 62, 46, 39, 34, 30, 26, 22],
    retentionCurveAfter: [100, 86, 78, 74, 71, 68, 65, 61],
    thumbnailTheme: 'doc',
  },
  {
    id: 'full-channel-shorts',
    metricBadge: '0 → 50K in 90 Days',
    title: 'Full-Channel Management & Daily Shorts Engine',
    subtitle: 'Building a repeatable daily short-form machine across Reels, Shorts, and TikTok from 2 hours of monthly filming.',
    clientType: 'DTC Consumer Brand & Founder',
    platform: 'IG Reels • YT Shorts • TikTok',
    timeframe: '90 Days',
    summary:
      'Installed a complete script-to-publish operating system so the founder simply sits down twice a month while Dromics handles hooks, editing, captions, and daily community ops.',
    challenge:
      'Zero organic distribution channel, inconsistent weekly posting, and agency editors delivering generic template captions that audiences swiped past immediately.',
    systemDeployed: [
      'Batch-scripted 30 hook-tested vertical concepts per month mapped to buyer pain points',
      'Retention-cut editing with animated kinetic captions, SFX punches, and visual proof inserts',
      'Daily scheduling, comment-pinning conversion loops, and weekly hook-performance iterations',
    ],
    results: [
      { label: 'Net New Followers', before: '0', after: '52.4K' },
      { label: 'Monthly Organic Views', before: '4.1K', after: '4.8M' },
      { label: '3-Second Hook Hold', before: '31%', after: '76%' },
    ],
    retentionCurveBefore: [100, 51, 35, 24, 19, 15, 12, 10],
    retentionCurveAfter: [100, 82, 76, 72, 68, 64, 60, 56],
    thumbnailTheme: 'shorts',
  },
  {
    id: 'founder-brand-inbound',
    metricBadge: '74% Avg. 3-Sec Hold',
    title: 'Founder Brand Content & Inbound Lead System',
    subtitle: 'Turning raw executive voice memos and Loom recordings into high-trust video assets that drive booked pipeline.',
    clientType: 'B2B SaaS Founder (Series A)',
    platform: 'LinkedIn • YouTube • IG',
    timeframe: '120 Days',
    summary:
      'Transformed raw unscripted founder insights into crisp editorial clips and documentary micro-stories engineered to earn attention from enterprise decision-makers.',
    challenge:
      'Paid acquisition costs were climbing 40% YoY while the founder had zero spare hours to script, edit, or manage multi-platform social distribution.',
    systemDeployed: [
      'Bi-weekly 45-minute guided interview extractions turned into 24 platform-native videos',
      'Visual framing upgrades, crisp brand-matched motion callouts, and silent-scroll captioning',
      'Cross-platform distribution sequencing with tracked inbound call attribution',
    ],
    results: [
      { label: 'Avg. 3-Sec Hold Rate', before: '29%', after: '74%' },
      { label: 'Inbound Demos / Mo', before: '6', after: '34' },
      { label: 'Founder Time Spent', before: '9 hrs/wk', after: '1.5 hrs/mo' },
    ],
    retentionCurveBefore: [100, 48, 32, 26, 21, 18, 15, 13],
    retentionCurveAfter: [100, 84, 74, 70, 67, 63, 59, 55],
    thumbnailTheme: 'founder',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'growth-edit',
    name: 'Growth Edit',
    tagline: 'Retention-focused short & long-form editing for creators who already film consistently.',
    deliverables: [
      'Retention-engineered short-form reels and long-form edits',
      'Custom kinetic captions, sound design & visual hook engineering',
      'Dedicated senior editor + creative director QC on every cut',
      'Async Slack workspace & smooth revision rounds within scope',
      'Monthly retention curve & drop-off review',
    ],
    ctaLabel: 'Start with Growth Edit',
  },
  {
    id: 'full-stack-ops',
    name: 'Full-Stack Channel Ops',
    tagline: 'End-to-end editing, packaging, and daily management—you record, we run the entire machine.',
    popular: true,
    deliverables: [
      'Full short-form video output + YouTube long-form packaging',
      'Hook scripting, A/B thumbnail design & title psychology testing',
      'Daily scheduling, publishing & community ops across YT, IG & LinkedIn',
      'Weekly performance war-room & content calendar sprints',
      'Dedicated Creative Producer + Lead Editor + Strategist',
    ],
    ctaLabel: 'Book Full-Stack Ops',
  },
  {
    id: 'scale-partner',
    name: 'Scale Partner',
    tagline: 'Dedicated multi-platform creative pod & growth analytics built for high-output brands.',
    deliverables: [
      'High-volume multi-platform video assets + documentary flagship pieces',
      'Full creative pod (Editors, Motion Designer, Packaging Lead, Strategist)',
      'Multi-channel syndication across YouTube, IG, TikTok, LinkedIn & X',
      'Live attribution dashboard linking retention to inbound pipeline',
      'Direct founder strategy calls & on-call launch sprint support',
    ],
    ctaLabel: 'Partner at Scale',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Strategy & Audit',
    description:
      'Deep breakdown of your channel, niche competitors, and retention leaks.',
    detail: 'Hook teardown, packaging gaps, and 90-day growth roadmap delivered in Week 1.',
    accent: 'orange' as const,
  },
  {
    number: '02',
    title: 'System Setup',
    description:
      'Scripting frameworks, custom editing style guide, and content calendar locked in.',
    detail: 'Dedicated Slack pod, raw-footage drop pipeline, and visual identity templates ready.',
    accent: 'lime' as const,
  },
  {
    number: '03',
    title: 'We Get to Work',
    description:
      'Weekly high-retention videos shipped on schedule, scaled by real performance data.',
    detail: '48-hr turnarounds, continuous CTR A/B testing, and compounding organic reach.',
    accent: 'orange' as const,
  },
];

export const VOLUME_OPTIONS = [
  '8–12 videos / mo',
  '16–24 videos / mo',
  '30+ videos / mo',
  'Full Channel Ops',
];
