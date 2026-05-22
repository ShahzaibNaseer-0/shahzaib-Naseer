import { Project, Service, Testimonial, PricingTier } from './types';

export const SERVICES: Service[] = [
  {
    id: 'youtube',
    title: 'YouTube Masterclass Editing',
    description: 'Retention-driven editing for high-end creators, tech channels, and documentaries.',
    details: [
      'Pacing optimization & jump-cut design',
      'Custom visual storytelling & pop-ups',
      'Dynamic zoom techniques & graphic overlays'
    ],
    deliverables: ['Up to 15 min final duration', 'Custom thumbnails (on demand)', 'XML/Premiere project handoff'],
    badge: 'Popular',
    iconName: 'Youtube'
  },
  {
    id: 'cinematic',
    title: 'Cinematic Advertisements & Promos',
    description: 'High-end color grading, heavy sound design, and emotional cuts for brands and music videos.',
    details: [
      'Professional color grading (flat LOG to custom LUT)',
      'Cinematic pacing & sound design immersion',
      'Multi-cam editing & synchronized narrative flow'
    ],
    deliverables: ['15s, 30s, and 60s cuts', 'Full license-cleared audio suite', 'Uncompressed 4k delivery'],
    badge: 'Premium',
    iconName: 'Film'
  },
  {
    id: 'reels',
    title: 'High-Retention Reels & Tik Toks',
    description: 'Micro-retention shorts with custom motion typography, sound effects, and hyper pacing.',
    details: [
      'Auto-centering & responsive standard frame adaptation',
      'Ultra-engaging motion subtitles & emoji design',
      'Sound effect pops & visual pattern disruptions'
    ],
    deliverables: ['Pack of 5, 10, or 20 Reels', 'Multiple A/B hooks delivered', '9:16 optimized aspect ratio'],
    badge: 'Trending',
    iconName: 'Smartphone'
  },
  {
    id: 'motion-graphics',
    title: 'After Effects & Motion Design',
    description: 'Full custom template integrations, intro sequences, lower thirds, and call-out animations.',
    details: [
      'Custom cinematic 3D tracking & titles',
      'Dynamic typography & kinetic text layout',
      'VFX cleanups & digital screen mockups'
    ],
    deliverables: ['Full transparent alpha-matte files', 'Project file structure template', 'Commercial usage rights'],
    badge: 'Creative',
    iconName: 'Sparkles'
  }
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'The Red Desert Campaign',
    description: 'Commercial spec edit for a premium electric sports car. Heavily focused on speed-ramping, camera shakes, and premium color grading.',
    category: 'cinematic',
    videoUrl: 'https://www.youtube.com/embed/ScMzIvxBSi4', // Porsche official cinematic style
    videoProvider: 'youtube',
    imagePlaceholderString: 'red_desert_campaign',
    thumbnailUrl: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800',
    length: '01:30',
    tags: ['Color Grading', 'Automotive', 'Sound Design', 'Commercial'],
    client: 'Apex Auto Co.',
    year: '2025',
    stats: { label: 'Inquiry CTR', value: '+140%' },
    beforeImage: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800&sat=-100&contrast=70', // Raw look
    afterImage: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800' // Dynamic lut
  },
  {
    id: '2',
    title: 'Unlocking the Quantum Code',
    description: 'Documentary style edit tracking the evolution of artificial intelligence. Highlighted by complex timeline overlays, graphical widgets, and dynamic sound design.',
    category: 'youtube',
    videoUrl: 'https://www.youtube.com/embed/H14bBuluwB8', // High quality sci-fi style placeholder
    videoProvider: 'youtube',
    imagePlaceholderString: 'quantum_code',
    thumbnailUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800',
    length: '14:20',
    tags: ['Documentary Style', 'After Effects', 'Voiceover Mix', 'Storytelling'],
    client: 'Neotech Media',
    year: '2025',
    stats: { label: 'Total Views', value: '3.4M' },
    beforeImage: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800&sat=-80',
    afterImage: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '3',
    title: 'The Cyberpunk Workspace Spec',
    description: 'High-pacing tech workspace setup editing. Includes ultra-tight frame-cuts, ambient neon glows, and 3D floating callouts built in After Effects.',
    category: 'motion-graphics',
    videoUrl: 'https://www.youtube.com/embed/5P0D382vU0s', // Synthwave cinematic
    videoProvider: 'youtube',
    imagePlaceholderString: 'cyberpunk_workspace',
    thumbnailUrl: 'https://images.unsplash.com/photo-1616469829581-73993eb86b02?auto=format&fit=crop&q=80&w=800',
    length: '02:00',
    tags: ['3D Tracking', 'Vaporwave Color', 'Overlay', 'After Effects'],
    client: 'Nomad Gear Inc.',
    year: '2025',
    stats: { label: 'Re-Shares', value: '45K+' }
  },
  {
    id: '4',
    title: 'Hyper-Growth Hook Strategy Pack',
    description: 'A package of 5 high-converting reels featuring kinetic typography pop-ups, custom sound design alerts, and rapid framing changes optimized for phone layouts.',
    category: 'reels',
    videoUrl: 'https://www.youtube.com/embed/U3B95s5l-y4', // Creative shorts demo
    videoProvider: 'youtube',
    imagePlaceholderString: 'reels_hook',
    thumbnailUrl: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=800',
    length: '00:55',
    tags: ['9:16 Video', 'Micro-typography', 'Emoji Art', 'Sound Packs'],
    client: 'Zack Walker (1.5M Creator)',
    year: '2024',
    stats: { label: 'TikTok Reach', value: '12M' }
  },
  {
    id: '5',
    title: 'Luxury Villa Cinematic Promo',
    description: 'Visual fly-through of an architect award nominee modern villa. Synchronized to continuous smooth ambient music, using micro-speed ramps and subtle camera stabilizers.',
    category: 'ads',
    videoUrl: 'https://www.youtube.com/embed/uG677HGrSww', // Luxury property cinematic
    videoProvider: 'youtube',
    imagePlaceholderString: 'luxury_villa',
    thumbnailUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800',
    length: '03:15',
    tags: ['Drone Edits', 'Grade', 'Smooth Scans', 'Ambient FX'],
    client: 'Estates Exclusive',
    year: '2024',
    stats: { label: 'Sales Conversion', value: '18%' }
  },
  {
    id: '6',
    title: 'Neon Odyssey Soundscape Intro',
    description: '3D motion design opening sequence for an upcoming tech podcast. Cyber futuristic styling with heavy audio synthesizer synchronized spikes.',
    category: 'motion-graphics',
    videoUrl: 'https://www.youtube.com/embed/nL6gS54P3nU', // Ambient audio visualizer style
    videoProvider: 'youtube',
    imagePlaceholderString: 'neon_odyssey',
    thumbnailUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800',
    length: '00:40',
    tags: ['Kinetic Shapes', 'Audio Links', 'Glow', 'After Effects'],
    client: 'Odyssey Podcast',
    year: '2024',
    stats: { label: 'Impression Rate', value: '94%' }
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    quote: 'Shahzaib completely transformed our video output. Our average viewer retention spiked by over 38% on our key documentaries. His speed-ramps and sound design are on a different level.',
    author: 'Zack Walker',
    role: 'Tech & Lifestyle Creator',
    company: '1.5M Subscribers',
    rating: 5
  },
  {
    id: '2',
    quote: 'Absolutely incredible eye for cinematic aesthetics. We handed him flat, dull LOG drone shots, and he delivered a masterfully graded masterpiece with immersive sound design that felt like a cinema trailer.',
    author: 'Marcus Vance',
    role: 'Creative Director',
    company: 'Estates Exclusive',
    rating: 5
  },
  {
    id: '3',
    quote: 'He is not just an editor, he is a visual storyteller. Shahzaib advises on hooks, selects fitting sound effects, and adds dynamic typography that keeps users stuck to the screen.',
    author: 'Lina Geller',
    role: 'Marketing Manager',
    company: 'Apex Auto Co.',
    rating: 5
  }
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'creator',
    name: 'Dynamic Short Content',
    price: '$10',
    period: 'pack of 5 reels',
    description: 'Perfect for creators looking to dominate Reels, TikTok, and YouTube Shorts with elite, high-retention editing.',
    features: [
      'Up to 60s final duration per Reel',
      'Dynamic visual hook structure',
      'High-impact custom typography pops',
      'Sync audio effects & alerts',
      '2 rounds of revisions',
      '3-day delivery window'
    ],
    popular: false
  },
  {
    id: 'youtube-tier',
    name: 'YouTube Masterclass',
    price: '$50',
    period: 'per video',
    description: 'Complete high-retention visual editing suited for long-form educational, tech documentary, or lifestyle brands.',
    features: [
      'Up to 15-minute final edit',
      'Comprehensive story pacing & flow restructure',
      'Pre-edited engaging visual hooks',
      'Custom text callouts & timeline graphs',
      'Full cinematic sound design & sweep cues',
      'Subtle color correction',
      '4-day delivery'
    ],
    popular: true
  },
  {
    id: 'commercial',
    name: 'Cinematic Narrative Spec',
    price: '$100',
    period: 'per project',
    description: 'High-end cinema grading, complex visual clean-ups, custom typography tracking, and world-class commercial editing.',
    features: [
      'Up to 3-minute cinematic cut & teasers',
      'Full LOG-to-LUT advanced grading session',
      'Bespoke sound design integration & foley layering',
      'VFX cleanups & digital tracking tags',
      'Cinema grade visual sound syncing',
      'Commercial distribution clearances',
      'Unlimited revisions'
    ],
    popular: false
  }
];
