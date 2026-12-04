export interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  client: string;
  description: string;
  tags: string[];
  poster: string;
  videoCdn?: string;
  liveUrl?: string;
  metric?: string;
  filterGroup?: 'all' | 'posters' | 'social' | 'video';
}

export interface VideoShowcaseItem {
  id: string;
  title: string;
  category: string;
  duration: string;
  videoUrl: string;
  posterUrl: string;
  tags: string[];
  description: string;
}

export const videoShowcase: VideoShowcaseItem[] = [
  {
    id: 'V01',
    title: 'COMMERCIAL AD EDIT',
    category: 'BRAND PROMOTION',
    duration: '0:24',
    videoUrl: '/projects/reel-ads-edit-02.mp4',
    posterUrl: '/projects/poster-ads-video-edit-02.webp',
    tags: ['CAPCUT', 'COLOR GRADING', 'AUDIO SYNC'],
    description: 'High-energy commercial advertisement edit with fast-paced cuts, sound design sync, and promotional call-to-action overlays.'
  },
  {
    id: 'V02',
    title: 'PRODUCT SHOOT & REEL',
    category: 'COMMERCIAL SHOOT',
    duration: '0:23',
    videoUrl: '/projects/reel-ads-shoot-01.mp4',
    posterUrl: '/projects/poster-ads-video-shoot-1.webp',
    tags: ['CINEMATOGRAPHY', 'PRODUCT AD', 'MOTION'],
    description: 'Dynamic product shoot and short-form reel designed for high retention and social media conversion.'
  },
  {
    id: 'V03',
    title: 'CINEMATIC SHORT-FORM',
    category: 'VIRAL REEL',
    duration: '0:26',
    videoUrl: '/projects/reel-cinematic-5371.mp4',
    posterUrl: '/projects/poster-copy-of-img_5371.webp',
    tags: ['CINEMATIC', 'TRANSITIONS', 'PACING'],
    description: 'Atmospheric cinematic video edit featuring smooth speed ramps, sound effects, and color grading for visual impact.'
  },
  {
    id: 'V04',
    title: 'BRAND STORY: PRINCE JOSEPH',
    category: 'INTERVIEW & PROFILE',
    duration: '1:21',
    videoUrl: '/projects/reel-prince-joseph.mp4',
    posterUrl: '/projects/poster-copy-of-prince-joseph-video.webp',
    tags: ['SUBTITLES', 'AUDIO CLEANUP', 'STORYTELLING'],
    description: 'Longer-form social reel profile and interview edit featuring dynamic animated subtitles, clean audio balance, and narrative flow.'
  },
  {
    id: 'V05',
    title: 'DYNAMIC MOTION SHOWCASE',
    category: 'CREATIVE EDIT',
    duration: '0:32',
    videoUrl: '/projects/reel-showcase-01.mp4',
    posterUrl: '/projects/poster-video-1.webp',
    tags: ['KINETIC TEXT', 'BEAT MATCHING', 'HOOKS'],
    description: 'Engaging video edit utilizing viral hook frameworks, beat-matched transitions, and bold visual pacing.'
  }
];

export const projects: Project[] = [
  {
    id: '01',
    title: 'F9 INFOTECH & CYBER SUMMIT',
    category: 'BRAND IDENTITY & EVENT DESIGN',
    year: '2026',
    client: 'F9 Infotech / Nutanix',
    description: 'Official visual branding, summit banner graphics, and promotional identity designed for Kerala Cyber Suraksha Summit 2026 in partnership with F9 Infotech and Nutanix.',
    tags: ['BRANDING', 'EVENT DESIGN', 'CANVA', 'CORPORATE'],
    poster: '/projects/f9-nutanix.webp',
    liveUrl: 'https://www.linkedin.com/in/minhaj-k-27ab08360/',
    metric: 'Official Summit Design',
    filterGroup: 'posters'
  },
  {
    id: '02',
    title: 'CAMPAIGN POSTER 01',
    category: 'EDITORIAL POSTER DESIGN',
    year: '2025',
    client: 'Creative Campaign Series',
    description: 'Striking typography-driven promotional poster blending high-contrast composition, editorial layout, and targeted brand messaging for digital feeds.',
    tags: ['POSTER DESIGN', 'TYPOGRAPHY', 'EDITORIAL', 'CANVA'],
    poster: '/projects/work-1.webp',
    liveUrl: 'https://www.linkedin.com/in/minhaj-k-27ab08360/',
    metric: 'High-Impact Typography',
    filterGroup: 'posters'
  },
  {
    id: '03',
    title: 'CAMPAIGN POSTER 02',
    category: 'CREATIVE SOCIAL DESIGN',
    year: '2025',
    client: 'Brand Marketing Creative',
    description: 'Modern visual campaign creative tailored for social media feeds and promotional ads with balanced hierarchy and strong visual engagement.',
    tags: ['SOCIAL MEDIA POSTER', 'VISUAL HIERARCHY', 'MARKETING ART', 'CREATIVE'],
    poster: '/projects/work-2.webp',
    liveUrl: 'https://www.linkedin.com/in/minhaj-k-27ab08360/',
    metric: 'Engagement Driven',
    filterGroup: 'posters'
  },
  {
    id: '04',
    title: 'COMMERCIAL CREATIVE ART',
    category: 'MARKETING COLLATERAL',
    year: '2025',
    client: 'Digital Marketing Portfolio',
    description: 'Vibrant promotional graphic asset crafted for multi-channel digital campaigns, social stories, and marketing collateral.',
    tags: ['GRAPHIC DESIGN', 'MARKETING CREATIVE', 'DIGITAL ART', 'AD ASSET'],
    poster: '/projects/pf-img-1.webp',
    liveUrl: 'https://www.linkedin.com/in/minhaj-k-27ab08360/',
    metric: 'Bespoke Visual Asset',
    filterGroup: 'posters'
  },
  {
    id: '05',
    title: 'GRAVITY — EID AL ETIHAD (UAE NATIONAL DAY)',
    category: 'FESTIVE & NATIONAL CAMPAIGN',
    year: '2025',
    client: 'Gravity Innovations',
    description: 'UAE National Day (Eid Al Etihad, Dec 02) campaign poster for Gravity Innovations, blending Dubai landmarks including Burj Khalifa, Museum of the Future, and Al Fursan jets with UAE flag ribbon artwork.',
    tags: ['UAE NATIONAL DAY', 'CAMPAIGN POSTER', 'BRAND DESIGN', 'SOCIAL MEDIA'],
    poster: '/projects/gravity-uae-day.webp',
    liveUrl: 'https://www.linkedin.com/in/minhaj-k-27ab08360/',
    metric: 'UAE National Day Creative',
    filterGroup: 'posters'
  },
  {
    id: '06',
    title: 'GRAVITY — MERRY CHRISTMAS',
    category: 'SEASONAL BRAND CAMPAIGN',
    year: '2025',
    client: 'Gravity Innovations',
    description: 'Warm, atmospheric Christmas greeting poster for Gravity Innovations pairing custom golden script lettering with dramatic editorial lighting and brand messaging.',
    tags: ['FESTIVE DESIGN', 'TYPOGRAPHY', 'BRAND CAMPAIGN', 'SOCIAL POSTER'],
    poster: '/projects/gravity-christmas.webp',
    liveUrl: 'https://www.linkedin.com/in/minhaj-k-27ab08360/',
    metric: 'Seasonal Brand Asset',
    filterGroup: 'posters'
  },
  {
    id: '07',
    title: 'RESIDENTIAL CHRISTMAS CAMPAIGN',
    category: 'REAL ESTATE HOLIDAY POSTER',
    year: '2025',
    client: 'Real Estate Holiday Campaign',
    description: 'High-contrast festive real estate poster featuring Santa Claus atop an illuminated apartment building against a starry winter sky, crafted to evoke warmth, home, and seasonal engagement.',
    tags: ['REAL ESTATE', 'HOLIDAY POSTER', 'COMPOSITE ART', 'AD CREATIVE'],
    poster: '/projects/christmas-campaign.webp',
    liveUrl: 'https://www.linkedin.com/in/minhaj-k-27ab08360/',
    metric: 'Holiday Ad Creative',
    filterGroup: 'posters'
  }
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: 'search' | 'lightbulb' | 'pen' | 'code' | 'send';
}

export const workProcess: ProcessStep[] = [
  {
    number: '01',
    title: 'AUDIT & RESEARCH',
    description: 'Auditing competitors, discovering high-value search intent, and mapping ideal audience personas.',
    icon: 'search'
  },
  {
    number: '02',
    title: 'CONTENT STRATEGY',
    description: 'Developing high-conversion editorial calendars, viral video angles, and campaign funnels.',
    icon: 'lightbulb'
  },
  {
    number: '03',
    title: 'CREATIVE PRODUCTION',
    description: 'Crafting scroll-stopping visuals, CapCut video edits, Reels, and engaging copy.',
    icon: 'pen'
  },
  {
    number: '04',
    title: 'LAUNCH & DISTRIBUTE',
    description: 'Deploying Meta ads, scheduling multi-platform drops, and optimizing technical on-page SEO.',
    icon: 'code'
  },
  {
    number: '05',
    title: 'ANALYZE & SCALE',
    description: 'Tracking reach, impressions, and conversions in Google Analytics for continuous growth.',
    icon: 'send'
  }
];

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
}

export const educationList: EducationItem[] = [
  {
    degree: 'Bachelor of Business Administration (BBA)',
    institution: 'A.C. Kunhimon Haji Memorial ICA College, Thrissur',
    period: '2021 – 2024'
  },
  {
    degree: 'Advanced Diploma in Digital Marketing & Communication',
    institution: 'DigitalX Marketers Academy',
    period: '2024'
  }
];

export const skillTags: string[] = [
  'SOCIAL MEDIA MARKETING',
  'META ADS MANAGER',
  'SEO & KEYWORD RESEARCH',
  'CAPCUT VIDEO EDITING',
  'CANVA DESIGN',
  'GOOGLE ANALYTICS',
  'SEARCH CONSOLE',
  'CONTENT STRATEGY',
  'INSTAGRAM REELS',
  'YOUTUBE SHORTS',
  'LOCAL SEO & GMB',
  'AUDIENCE GROWTH'
];

export interface WhyWorkItem {
  id: string;
  icon: 'arrow-up-right' | 'asterisk' | 'target' | 'arrows-horizontal';
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
}

export const whyChooseMe: WhyWorkItem[] = [
  {
    id: '01',
    icon: 'arrow-up-right',
    title: 'Performance Focused',
    subtitle: 'METRICS THAT DRIVE REVENUE',
    description: 'I focus on the numbers that matter — CTR, CPL, qualified leads and conversions — with campaigns built around real business goals.',
    tags: ['CTR & CPL OPTIMIZATION', 'LEAD ACQUISITION', 'ROI ORIENTED']
  },
  {
    id: '02',
    icon: 'asterisk',
    title: 'Creative + Strategy',
    subtitle: 'TURNING ATTENTION TO ACTION',
    description: 'I combine campaign strategy, strong creatives and clear messaging to turn attention into meaningful customer action.',
    tags: ['CONTENT STRATEGY', 'VIRAL HOOKS', 'DYNAMIC COPY']
  },
  {
    id: '03',
    icon: 'target',
    title: 'Industry Experience',
    subtitle: 'MULTI-SECTOR TESTED EXPERTISE',
    description: 'Hands-on experience across digital marketing, automotive & spare parts (Sparemate UAE), tech summits (F9 Infotech / Nutanix), and brand campaigns.',
    tags: ['UAE & GCC MARKETS', 'B2B & B2C', 'TECH & CORPORATE']
  },
  {
    id: '04',
    icon: 'arrows-horizontal',
    title: 'End-to-End Execution',
    subtitle: 'FULL LIFECYCLE MANAGEMENT',
    description: 'From Meta Ads and short-form video reels to SEO, Canva creative design and campaign analytics, I manage the complete digital marketing lifecycle.',
    tags: ['META ADS MANAGER', 'CAPCUT REELS', 'ORGANIC SEO & GMB']
  }
];

export interface ProofItem {
  id: string;
  type: 'gsc' | 'linkedin' | 'instagram' | 'analytics';
  title: string;
  label: string;
  metric: string;
  image: string;
  description: string;
}

export interface SeoProject {
  id: string;
  client: string;
  tagline: string;
  logo?: string;
  websiteUrl?: string;
  location: string;
  industry: string;
  description: string;
  highlights: string[];
  metrics: { value: string; label: string }[];
  proofs: ProofItem[];
}

export const seoProjects: SeoProject[] = [
  {
    id: 'SEO-01',
    client: 'F9 INFOTECH',
    tagline: 'ENTERPRISE CLOUD & CYBERSECURITY SEO',
    logo: '/projects/f9seo/f9-logo.webp',
    websiteUrl: 'https://f9infotech.com/',
    location: 'Oud Metha, Dubai, UAE',
    industry: 'Enterprise Cloud & Cybersecurity Consulting',
    description: 'End-to-end SEO strategy, technical on-page optimization, and cross-channel digital elevation for F9 Infotech — a premier UAE cloud solutions and cybersecurity firm. Scaled organic search performance to 15,000 impressions and 822 clicks within 28 days on Google Search Console, while managing B2B corporate authority across LinkedIn (14K+ followers) and Instagram.',
    highlights: [
      'GOOGLE SEARCH CONSOLE OPTIMIZATION',
      'TECHNICAL ON-PAGE & KEYWORD RANKING',
      'B2B LINKEDIN THOUGHT LEADERSHIP (14K+ FOLLOWERS)',
      'CROSS-PLATFORM EVENT & CAMPAIGN DISTRIBUTION'
    ],
    metrics: [
      { value: '822', label: 'CLICKS (28 DAYS)' },
      { value: '15K', label: 'IMPRESSIONS' },
      { value: '5.5%', label: 'AVERAGE CTR' },
      { value: '17.7', label: 'AVG POSITION' }
    ],
    proofs: [
      {
        id: 'proof-linkedin-f9',
        type: 'linkedin',
        title: 'LinkedIn B2B Company Page',
        label: 'SOCIAL AUTHORITY & B2B EXPANSION',
        metric: '14,000+ Followers · Verified Organization',
        image: '/projects/f9seo/linkedin-proof.webp',
        description: 'F9 Infotech official LinkedIn verified presence with over 13,700+ followers, showcasing cyber summit partnerships (Kerala Cyber Suraksha, TMA) and enterprise cloud thought leadership.'
      },
      {
        id: 'proof-instagram-f9',
        type: 'instagram',
        title: 'Instagram Brand Engine',
        label: 'COMMUNITY ENGAGEMENT & REELS',
        metric: '548+ Posts · Event Coverage & AI Series',
        image: '/projects/f9seo/instagram-proof.webp',
        description: 'F9 Infotech official Instagram channel (@f9_infotech) showcasing tech summit coverage (Kochi Dialogue, Kerala Cyber Suraksha), AI discussions, and corporate culture.'
      }
    ]
  },
  {
    id: 'SEO-02',
    client: 'UNITED FURNITURE',
    tagline: 'HIGH-VOLUME RETAIL & E-COMMERCE SEO SCALE',
    location: 'United Arab Emirates',
    industry: 'Furniture Retail & E-Commerce',
    description: 'Large-scale retail search engine optimization and commercial query indexing for United Furniture across the UAE. Drove extraordinary organic visibility on Google, capturing over 302,000 impressions, 5,410 search clicks, and an average ranking position of 9.7 (Page 1 Google results) across competitive commercial queries.',
    highlights: [
      '302,000+ TOTAL SEARCH IMPRESSIONS',
      '5,410 SEARCH CLICKS IN 28 DAYS',
      'TOP-10 GOOGLE PAGE 1 AVERAGE POSITION (9.7)',
      'RETAIL COMMERCIAL QUERY CAPTURE'
    ],
    metrics: [
      { value: '5.41K', label: 'CLICKS (28 DAYS)' },
      { value: '302K', label: 'IMPRESSIONS' },
      { value: '9.7', label: 'PAGE 1 AVG POSITION' },
      { value: '1.8%', label: 'AVERAGE CTR' }
    ],
    proofs: []
  },
  {
    id: 'SEO-03',
    client: 'ECO PLANET',
    tagline: 'SUSTAINABLE SERVICES & COMMERCIAL TRAFFIC GROWTH',
    location: 'UAE / GCC',
    industry: 'Sustainable Solutions & Commercial Services',
    description: 'Targeted on-page SEO, content structure, and local search visibility overhaul for Eco Planet. Generated 19,700 search impressions and 656 organic clicks over a 3-month timeline, establishing a strong average search position of 13.3 for sustainable services.',
    highlights: [
      '19,700 TOTAL SEARCH IMPRESSIONS',
      'CONSISTENT 3-MONTH UPWARD TRAFFIC CURVE',
      'LOCAL GCC SEARCH INTENT TARGETING',
      'ON-PAGE CONTENT & METADATA ARCHITECTURE'
    ],
    metrics: [
      { value: '656', label: 'CLICKS (3 MONTHS)' },
      { value: '19.7K', label: 'IMPRESSIONS' },
      { value: '3.3%', label: 'AVERAGE CTR' },
      { value: '13.3', label: 'AVG POSITION' }
    ],
    proofs: []
  }
];
