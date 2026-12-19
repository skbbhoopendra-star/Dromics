/**
 * ============================================================================
 * DROMICS PORTFOLIO VIDEO MANAGEMENT FILE
 * ============================================================================
 * Easily manage all videos displayed in the "Selected Work" showcase here.
 *
 * HOW TO ADD YOUR OWN VIDEOS (takes 10 seconds):
 * 1. Replace any `videoUrl` below with:
 *    - YouTube / YouTube Unlisted: "https://www.youtube.com/watch?v=VIDEO_ID"
 *    - YouTube Short link:         "https://youtu.be/VIDEO_ID"
 *    - YouTube Shorts link:        "https://www.youtube.com/shorts/VIDEO_ID"
 *    - Vimeo link:                 "https://vimeo.com/123456789"
 *    - Direct MP4 / WebM URL:      "https://yourdomain.com/edits/my-reel.mp4"
 *
 * 2. Replace `thumbnailUrl` with your custom thumbnail image URL, OR leave it
 *    as "" — YouTube/Shorts links automatically pull their HD thumbnail, and
 *    direct MP4 links render a crisp branded DROMICS Orange/White/Lime cover.
 *
 * 3. Set `format` to:
 *    - 'short' -> Appears in the 4-column "Reels & Shorts (9:16)" tab
 *    - 'long'  -> Appears in the 3-column "YouTube & Ads (16:9)" tab
 * ============================================================================
 */

export type VideoFormat = 'short' | 'long';

export interface PortfolioVideo {
  id: string;
  title: string;
  format: VideoFormat;
  niche: string;
  metricBadge: string;
  /** Optional custom thumbnail image URL. Leave empty ("") to use the crisp coded DROMICS cover. */
  thumbnailUrl: string;
  /** Supports YouTube (normal, unlisted, shorts), Vimeo, or direct .mp4 / .webm URLs. */
  videoUrl: string;
  description: string;
  /** Optional extra metadata for the lightbox project breakdown */
  duration?: string;
  deliverables?: string[];
  coverTheme?: 'orange' | 'lime' | 'white';
}

export interface ParsedVideoSource {
  kind: 'youtube' | 'vimeo' | 'mp4' | 'unknown';
  embedUrl: string;
}

/**
 * Automatically detects YouTube, YouTube Shorts, Vimeo, or direct MP4/WebM URLs
 * and converts them into an embed-ready player source.
 */
export function parseVideoSource(rawUrl: string): ParsedVideoSource {
  const url = rawUrl.trim();
  if (!url) {
    return { kind: 'unknown', embedUrl: '' };
  }

  // Direct HTML5 video file (.mp4, .webm, .mov, .m4v, or blob:)
  if (
    /^blob:/i.test(url) ||
    /\.(mp4|webm|mov|m4v|ogg)(\?.*)?$/i.test(url)
  ) {
    return { kind: 'mp4', embedUrl: url };
  }

  // YouTube (standard watch, unlisted, shorts, embed, youtu.be)
  const ytMatch = url.match(
    /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  );
  if (ytMatch && ytMatch[1]) {
    return {
      kind: 'youtube',
      embedUrl: `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1&rel=0&modestbranding=1`,
    };
  }

  // Vimeo (standard or player URL, including private hash if present)
  const vimeoMatch = url.match(
    /(?:player\.)?vimeo\.com\/(?:video\/)?(\d+)(?:\/([a-zA-Z0-9]+))?/
  );
  if (vimeoMatch && vimeoMatch[1]) {
    const hashParam = vimeoMatch[2] ? `&h=${vimeoMatch[2]}` : '';
    return {
      kind: 'vimeo',
      embedUrl: `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1${hashParam}`,
    };
  }

  // Fallback: treat any other http(s) stream as direct video source
  if (/^https?:\/\//i.test(url)) {
    return { kind: 'mp4', embedUrl: url };
  }

  return { kind: 'unknown', embedUrl: '' };
}

/**
 * Automatically returns a YouTube thumbnail URL when a YouTube / Shorts link
 * is provided and `thumbnailUrl` is left blank.
 */
export function getYouTubeThumbnail(rawUrl: string): string {
  const ytMatch = rawUrl
    .trim()
    .match(
      /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
    );
  if (ytMatch && ytMatch[1]) {
    return `https://img.youtube.com/vi/${ytMatch[1]}/hqdefault.jpg`;
  }
  return '';
}

export const PORTFOLIO_VIDEOS: PortfolioVideo[] = [
  // ==========================================================================
  // REELS & SHORTS (9:16 VERTICAL) — 4-Column Showcase
  // ==========================================================================
  {
    id: 'short-hook-engine',
    title: '0-to-50K Daily Founder Reels Engine',
    format: 'short',
    niche: 'DTC Founder Brand',
    metricBadge: '0 → 50K in 90 Days',
    thumbnailUrl: '',
    // Replace with your own YouTube Shorts / Unlisted or direct .mp4 URL:
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    description:
      'Turned two hours of monthly founder interviews into 30 retention-cut vertical reels with kinetic Neon Green captions, SFX risers, and 3-second visual pattern interrupts.',
    duration: '0:42',
    deliverables: ['Hook Scripting', 'Kinetic Captions', 'Sound Design', 'Daily Publishing'],
    coverTheme: 'orange',
  },
  {
    id: 'short-saas-inbound',
    title: 'Series A SaaS Executive Inbound Clip',
    format: 'short',
    niche: 'B2B SaaS Growth',
    metricBadge: '74% Avg. Hold',
    thumbnailUrl: '',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    description:
      'Re-edited raw talking-head Loom insights with punch-in camera zooms, custom UI callout overlays, and silent-scroll typography that drove 34 booked inbound demos in 30 days.',
    duration: '0:51',
    deliverables: ['Visual Hook Cut', 'Motion UI Callouts', 'Audio Mastering'],
    coverTheme: 'lime',
  },
  {
    id: 'short-podcast-viral',
    title: 'Podcast Clip Breakdown & Pacing Cut',
    format: 'short',
    niche: 'Creator Economy',
    metricBadge: '1.4M Organic Views',
    thumbnailUrl: '',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
    description:
      'Extracted a 38-second story arc from a 90-minute podcast, layering B-roll proof inserts every 2.4 seconds and an open-loop hook that held 68% of viewers past the midpoint.',
    duration: '0:38',
    deliverables: ['Story Arc Extraction', 'B-Roll Layering', 'SFX Pacing'],
    coverTheme: 'white',
  },
  {
    id: 'short-ugc-ad',
    title: 'High-Converting Paid Social Hook Test',
    format: 'short',
    niche: 'E-Commerce Paid Social',
    metricBadge: '3.8x Watch Time',
    thumbnailUrl: '',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
    description:
      'Built 3 modular first-3-second hook variations on top of a single core body cut to slash thumb-stop CPA by 41% across Instagram Reels and TikTok Spark Ads.',
    duration: '0:29',
    deliverables: ['3 Hook Variants', 'Ad Pacing Cut', 'Caption Hierarchy'],
    coverTheme: 'orange',
  },

  // ==========================================================================
  // YOUTUBE & ADS (16:9 WIDESCREEN) — 3-Column Showcase
  // ==========================================================================
  {
    id: 'long-doc-packaging',
    title: 'YouTube Documentary Packaging & Retention Edit',
    format: 'long',
    niche: 'Tech & Business Creator',
    metricBadge: '3.2% → 11.4% CTR',
    thumbnailUrl: '',
    // Replace with your own YouTube Unlisted link (e.g. https://www.youtube.com/watch?v=...) or MP4:
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    description:
      'Overhauled thumbnail psychology and the opening 30-second narrative hook for a 410K-subscriber creator. Average views per upload jumped from 28K to 310K within 60 days.',
    duration: '18:42',
    deliverables: ['A/B/C Thumbnails', '0:30 Intro Blueprint', 'Documentary Edit'],
    coverTheme: 'orange',
  },
  {
    id: 'long-brand-film',
    title: 'Direct-Response VSL & Product Launch Ad',
    format: 'long',
    niche: 'SaaS Product Launch',
    metricBadge: '4.6x ROAS',
    thumbnailUrl: '',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    description:
      'Engineered a crisp 90-second launch film combining product motion graphics, customer proof cutaways, and rapid rhythmic audio design for paid YouTube pre-roll campaigns.',
    duration: '1:34',
    deliverables: ['Script Architecture', 'Motion Graphics', 'YouTube Ad Variants'],
    coverTheme: 'white',
  },
  {
    id: 'long-founder-essay',
    title: 'Founder Video Essay & Channel Turnaround',
    format: 'long',
    niche: 'Fintech & Venture',
    metricBadge: '64% Avg. View Duration',
    thumbnailUrl: '',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    description:
      'Transformed a dense quarterly founder keynote into a bingeable 12-minute video essay using animated data visualizations, chapter transitions, and curiosity-gap pacing.',
    duration: '12:18',
    deliverables: ['Chapter Structure', 'Data Motion Graphics', 'Title & Packaging'],
    coverTheme: 'lime',
  },
];
