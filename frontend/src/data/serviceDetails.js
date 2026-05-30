// Removed unused constants import to fix runtime error
// (serviceDetails.js is self-contained: CONTACT/FAQS/WHY_CHOOSE_US are not exported in constants.js)


const serviceDetails = {
  'wedding-planning': {
    slug: 'wedding-planning',
    name: 'Wedding Planning',
    title: 'Wedding Planning',
    label: 'Wedding Planning',
    category: 'Wedding Planning',
    emoji: '💍',
    tagline: 'Cinematic wedding experiences crafted with royal precision.',
    heroImage:
      'https://images.unsplash.com/photo-1519741497674-611481863552?w=1600&auto=format&fit=crop',
    description:
      'From intimate ceremonies to grand royal celebrations, we orchestrate every detail of your wedding journey with elegance, style, and flawless execution.',
    gallery: [
      'https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac?w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=900&auto=format&fit=crop',
    ],
    features: [
      'Venue curation and vendor coordination',
      'Custom décor concepts and styling',
      'Guest experience planning and hospitality',
      'Timeline management and on-site execution',
    ],
    whyChoose: [
      'Bespoke wedding storytelling tailored to your culture and vision',
      'Premium vendor network for flawless luxury execution',
      'Dedicated planning team from concept to farewell',
      'Elegant, stress-free coordination for families and guests',
    ],
    packages: [
      { name: 'Signature', price: '₹2.5L+', details: 'Planning essentials, vendor coordination, and event-day supervision.' },
      { name: 'Prestige', price: '₹6.5L+', details: 'Full-service planning, design direction, hospitality, and guest flow.' },
      { name: 'Royal', price: 'Custom', details: 'Multi-day celebration, destination planning, and white-glove concierge support.' },
    ],
    testimonials: [
      { name: 'Ananya & Rohan', quote: 'Every moment felt luxurious, personal, and perfectly managed.' },
      { name: 'Meera S.', quote: 'The team made our wedding feel like a royal cinematic experience.' },
    ],
    faqs: [
      { q: 'Do you handle multi-day weddings?', a: 'Yes. We manage engagement, mehendi, sangeet, wedding, and reception as a complete luxury experience.' },
      { q: 'Can you work with your family traditions?', a: 'Absolutely. We customize every detail to align with your rituals and preferences.' },
    ],
  },
  'birthday-parties': {
    slug: 'birthday-parties',
    name: 'Birthday Parties',
    title: 'Birthday Parties',
    label: 'Birthday Parties',
    category: 'Birthday Parties',
    emoji: '🎂',
    tagline: 'High-energy, stylish birthday celebrations for every age.',
    heroImage:
      'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=1600&auto=format&fit=crop',
    description:
      'We design vibrant, premium birthday experiences with immersive themes, entertainment, décor, and memorable guest moments.',
    gallery: [
      'https://images.unsplash.com/photo-1513151233558-d860c5398176?w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900&auto=format&fit=crop',
    ],
    features: [
      'Themed décor and balloon styling',
      'Kids and adult entertainment options',
      'Cake table and stage styling',
      'Photography-friendly setups and lighting',
    ],
    whyChoose: [
      'Creative concepts for all age groups',
      'Premium styling with playful luxury aesthetics',
      'End-to-end event flow and vendor support',
      'Fast setup for stress-free celebrations',
    ],
    packages: [
      { name: 'Celebrate', price: '₹75K+', details: 'Décor, stage setup, and host coordination.' },
      { name: 'Grand Party', price: '₹1.8L+', details: 'Theme styling, entertainment, food coordination, and photo zones.' },
      { name: 'Ultimate', price: 'Custom', details: 'Full venue transformation with premium entertainment and VIP touches.' },
    ],
    testimonials: [
      { name: 'Priya K.', quote: 'The party looked stunning and every child was entertained throughout.' },
      { name: 'Arjun M.', quote: 'It felt festive, polished, and completely hassle-free.' },
    ],
    faqs: [
      { q: 'Do you create custom themes?', a: 'Yes, every birthday can be styled around a theme, color palette, or character concept.' },
      { q: 'Can you handle surprise parties?', a: 'Yes. We coordinate discreetly for surprise setups and timing control.' },
    ],
  },
  'corporate-events': {
    slug: 'corporate-events',
    name: 'Corporate Events',
    title: 'Corporate Events',
    label: 'Corporate Events',
    category: 'Corporate Events',
    emoji: '🏢',
    tagline: 'Executive event production with polished brand presence.',
    heroImage:
      'https://images.unsplash.com/photo-1511578314322-379afb476865?w=1600&auto=format&fit=crop',
    description:
      'From product launches to award nights and leadership summits, we produce elegant corporate events that reflect your brand at the highest level.',
    gallery: [
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=900&auto=format&fit=crop',
    ],
    features: [
      'Brand-centric stage and AV production',
      'Speaker management and run-of-show planning',
      'Conference hospitality and guest registration',
      'Premium networking and launch experiences',
    ],
    whyChoose: [
      'Boardroom-level professionalism',
      'Brand storytelling through spatial design',
      'Scalable teams for small or large corporate gatherings',
      'Clear execution, documentation, and reporting',
    ],
    packages: [
      { name: 'Business', price: '₹1.5L+', details: 'Event coordination, branding support, and AV basics.' },
      { name: 'Executive', price: '₹4L+', details: 'Premium production, hospitality, and speaker support.' },
      { name: 'Signature Corporate', price: 'Custom', details: 'Large-scale production, launch strategy, and complete event management.' },
    ],
    testimonials: [
      { name: 'Nikhil D.', quote: 'The entire event felt premium, organized, and on-brand.' },
      { name: 'Sana R.', quote: 'They managed every moving part with impressive precision.' },
    ],
    faqs: [
      { q: 'Do you work on product launches?', a: 'Yes. We specialize in launches, conferences, gala dinners, and award ceremonies.' },
      { q: 'Can you support your internal team?', a: 'We can act as a full production partner or provide support in selected areas.' },
    ],
  },
  'catering-services': {
    slug: 'catering-services',
    name: 'Catering Services',
    title: 'Catering Services',
    label: 'Catering Services',
    category: 'Catering Services',
    emoji: '🍽️',
    tagline: 'Luxury dining experiences with impeccable presentation.',
    heroImage:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600&auto=format&fit=crop',
    description:
      'Our culinary experiences combine gourmet menus, curated service, and elegant presentation to elevate every celebration.',
    gallery: [
      'https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1506084868230-bb9d95c24759?w=900&auto=format&fit=crop',
    ],
    features: [
      'Custom curated menus and live counters',
      'Vegetarian, vegan, Jain, and dietary options',
      'Elegant plating and buffet styling',
      'Professional hospitality and service staff',
    ],
    whyChoose: [
      'Premium culinary partners and chefs',
      'Flexible menus for all event styles',
      'Luxurious presentation and table styling',
      'Exceptional service with attention to guests',
    ],
    packages: [
      { name: 'Classic', price: '₹900/plate+', details: 'Curated menu, service staff, and buffet setup.' },
      { name: 'Luxury', price: '₹1,800/plate+', details: 'Gourmet menu, live stations, and premium serviceware.' },
      { name: 'Royal Dining', price: 'Custom', details: 'Chef-led bespoke dining and elevated presentation concepts.' },
    ],
    testimonials: [
      { name: 'Simran P.', quote: 'The food looked as incredible as it tasted.' },
      { name: 'Vivek T.', quote: 'Service was polished and every guest was well taken care of.' },
    ],
    faqs: [
      { q: 'Do you provide tasting sessions?', a: 'Yes, tasting sessions can be arranged for curated menu finalization.' },
      { q: 'Can you accommodate special diets?', a: 'Absolutely. We offer multiple dietary and cultural menu variations.' },
    ],
  },
  photography: {
    slug: 'photography',
    name: 'Photography',
    title: 'Photography',
    label: 'Photography',
    category: 'Photography',
    emoji: '📸',
    tagline: 'Editorial-style event photography with a luxury touch.',
    heroImage:
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=1600&auto=format&fit=crop',
    description:
      'We capture authentic emotion, elegant portraits, and cinematic event storytelling through premium photography coverage.',
    gallery: [
      'https://images.unsplash.com/photo-1464863979621-258859e62245?w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=900&auto=format&fit=crop',
    ],
    features: [
      'Pre-event planning and shot-list coordination',
      'Portrait, candid, and detail coverage',
      'High-resolution edited galleries',
      'Luxury albums and delivery options',
    ],
    whyChoose: [
      'Story-driven visual narrative',
      'Elegant, cinematic composition style',
      'Professional team for full event coverage',
      'Fast turnaround with premium edits',
    ],
    packages: [
      { name: 'Essential', price: '₹45K+', details: 'Event coverage and edited digital gallery.' },
      { name: 'Signature', price: '₹95K+', details: 'Extended coverage, portraits, and highlight edits.' },
      { name: 'Cinematic', price: 'Custom', details: 'Multi-day coverage, luxury album, and art-directed storytelling.' },
    ],
    testimonials: [
      { name: 'Kavya A.', quote: 'Every photo felt elegant, emotional, and beautifully composed.' },
      { name: 'Rahul J.', quote: 'They captured moments we did not even realize were happening.' },
    ],
    faqs: [
      { q: 'Do you provide edited images?', a: 'Yes. All packages include professionally edited images in high resolution.' },
      { q: 'Can we request specific shots?', a: 'Yes, we work with your shot list to ensure all must-have moments are captured.' },
    ],
  },
  'drone-coverage': {
    slug: 'drone-coverage',
    name: 'Drone Coverage',
    title: 'Drone Coverage',
    label: 'Drone Coverage',
    category: 'Drone Coverage',
    emoji: '🚁',
    tagline: 'Aerial event cinema for a dramatic premium perspective.',
    heroImage:
      'https://images.unsplash.com/photo-1508614999368-9260051292e5?w=1600&auto=format&fit=crop',
    description:
      'Add a cinematic dimension to your event with licensed aerial filming, sweeping venue reveals, and unforgettable highlight content.',
    gallery: [
      'https://images.unsplash.com/photo-1508614999368-9260051292e5?w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&auto=format&fit=crop',
    ],
    features: [
      'Licensed drone pilots and safe operation',
      'Venue reveal shots and cinematic flyovers',
      'Aerial highlight reels for social media',
      'Indoor and outdoor coverage planning',
    ],
    whyChoose: [
      'Dramatic visuals that elevate your event brand',
      'Safety-first licensed operations',
      'Seamless integration with photography and video',
      'Content designed for reels and marketing',
    ],
    packages: [
      { name: 'Aerial Lite', price: '₹35K+', details: 'Drone highlights and selected venue shots.' },
      { name: 'Cinema Air', price: '₹75K+', details: 'Full-event aerial coverage and edited reel.' },
      { name: 'Signature Air', price: 'Custom', details: 'Multiple drones, premium storytelling, and full production coordination.' },
    ],
    testimonials: [
      { name: 'Pooja N.', quote: 'The aerial shots made the event feel truly cinematic.' },
      { name: 'Amit S.', quote: 'The venue reveal from above was breathtaking.' },
    ],
    faqs: [
      { q: 'Is drone use permitted at all venues?', a: 'We check permissions and venue rules in advance and plan accordingly.' },
      { q: 'Can drone footage be edited into reels?', a: 'Yes. We can deliver short-form edits optimized for social sharing.' },
    ],
  },
  'dj-entertainment': {
    slug: 'dj-entertainment',
    name: 'DJ & Entertainment',
    title: 'DJ & Entertainment',
    label: 'DJ & Entertainment',
    category: 'DJ & Entertainment',
    emoji: '🎵',
    tagline: 'High-energy sound and entertainment curated for unforgettable nights.',
    heroImage:
      'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1600&auto=format&fit=crop',
    description:
      'From premium DJ sets to live acts and immersive entertainment, we create energy, rhythm, and unforgettable dance-floor moments.',
    gallery: [
      'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=900&auto=format&fit=crop',
    ],
    features: [
      'Premium sound systems and lighting sync',
      'DJ curation for all age groups and vibes',
      'MC, live acts, and entertainment coordination',
      'Dance-floor atmosphere design',
    ],
    whyChoose: [
      'Energetic performances with premium production',
      'Music direction tailored to your audience',
      'Professional sound, timing, and flow',
      'Entertainment options for sophisticated celebrations',
    ],
    packages: [
      { name: 'Pulse', price: '₹50K+', details: 'DJ setup, sound, and basic entertainment flow.' },
      { name: 'Encore', price: '₹1.2L+', details: 'DJ, MC, lighting sync, and performance coordination.' },
      { name: 'After Dark', price: 'Custom', details: 'Premium entertainment lineup and immersive stage production.' },
    ],
    testimonials: [
      { name: 'Nandini V.', quote: 'The energy was incredible and the dance floor stayed alive all night.' },
      { name: 'Karan P.', quote: 'Music transitions were smooth and the entire vibe felt luxurious.' },
    ],
    faqs: [
      { q: 'Can we share our playlist?', a: 'Yes. We welcome preferred tracks and special song requests.' },
      { q: 'Do you provide MCs or hosts?', a: 'Yes, we can provide professional emcees and entertainment hosts.' },
    ],
  },
  'dance-groups': {
    slug: 'dance-groups',
    name: 'Dance Groups',
    title: 'Dance Groups',
    label: 'Dance Groups',
    category: 'Dance Groups',
    emoji: '💃',
    tagline: 'Elegant, high-impact performances that captivate every guest.',
    heroImage:
      'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=1600&auto=format&fit=crop',
    description:
      'Our dance groups bring style, rhythm, and show-stopping energy to your sangeet, reception, brand event, or celebration stage.',
    gallery: [
      'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=900&auto=format&fit=crop',
    ],
    features: [
      'Bollywood, fusion, and themed choreography',
      'Bride/groom and family performance training',
      'Stage-ready costume coordination',
      'Performance planning and rehearsal support',
    ],
    whyChoose: [
      'Professionally choreographed, high-energy routines',
      'Elegant stage presence for luxury events',
      'Customizable performances for any audience',
      'Seamless coordination with event timings',
    ],
    packages: [
      { name: 'Spotlight', price: '₹30K+', details: 'Single performance set with rehearsal guidance.' },
      { name: 'Showcase', price: '₹80K+', details: 'Multiple numbers, costumes, and choreography planning.' },
      { name: 'Grande Stage', price: 'Custom', details: 'Large troupe performances and full concept production.' },
    ],
    testimonials: [
      { name: 'Shreya B.', quote: 'The performance was graceful, energetic, and completely crowd-pleasing.' },
      { name: 'Aarav K.', quote: 'They helped us create a magical sangeet stage moment.' },
    ],
    faqs: [
      { q: 'Can you choreograph for family members?', a: 'Yes, we provide simple, stylish choreography for family and friends.' },
      { q: 'Do you provide costumes?', a: 'Costume guidance and coordination are available as part of performance planning.' },
    ],
  },
  'lighting-effects': {
    slug: 'lighting-effects',
    name: 'Lighting & Effects',
    title: 'Lighting & Effects',
    label: 'Lighting & Effects',
    category: 'Lighting & Effects',
    emoji: '✨',
    tagline: 'Atmospheric stage lighting and visual effects that transform spaces.',
    heroImage:
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1600&auto=format&fit=crop',
    description:
      'We design dramatic lighting environments with intelligent effects, mood layers, and show-ready enhancements for every event scale.',
    gallery: [
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=900&auto=format&fit=crop',
    ],
    features: [
      'Architectural and stage lighting design',
      'Intelligent effects, haze, and special moments',
      'LED walls, spotlights, and ambient control',
      'Mood mapping for ceremony and celebration',
    ],
    whyChoose: [
      'Visually dramatic and tasteful event ambience',
      'Lighting that enhances décor and photography',
      'Experienced crew for safe installation',
      'Luxury-grade effect design and programming',
    ],
    packages: [
      { name: 'Glow', price: '₹40K+', details: 'Ambient lighting and focal points.' },
      { name: 'Radiance', price: '₹95K+', details: 'Stage lighting, intelligent effects, and show control.' },
      { name: 'Midnight Luxe', price: 'Custom', details: 'Full atmosphere design with advanced production effects.' },
    ],
    testimonials: [
      { name: 'Isha R.', quote: 'The lighting completely transformed the venue into something magical.' },
      { name: 'Dev M.', quote: 'Every photo looked better because of the lighting design.' },
    ],
    faqs: [
      { q: 'Can lighting be customized for color themes?', a: 'Yes, we design the ambience around your event palette and mood.' },
      { q: 'Do you handle safety and setup?', a: 'Yes. Our technical team manages installation, testing, and live operation.' },
    ],
  },
  'luxury-decor': {
    slug: 'luxury-decor',
    name: 'Luxury Décor',
    title: 'Luxury Décor',
    label: 'Luxury Décor',
    category: 'Luxury Décor',
    emoji: '🌺',
    tagline: 'Bespoke décor concepts with an opulent editorial finish.',
    heroImage:
      'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1600&auto=format&fit=crop',
    description:
      'We create immersive décor environments with elevated textures, floral artistry, and statement installations that define luxury.',
    gallery: [
      'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1523438097201-512ae7d59c3e?w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=900&auto=format&fit=crop',
    ],
    features: [
      'Custom stage and mandap styling',
      'Floral art, linens, and tablescape design',
      'Entrance, lounge, and photobooth styling',
      'Luxury prop sourcing and installation',
    ],
    whyChoose: [
      'Editorial aesthetics with premium detail',
      'Custom concepts based on your story and venue',
      'High-end floral and styling craftsmanship',
      'A cohesive visual language across all event areas',
    ],
    packages: [
      { name: 'Elegant', price: '₹1L+', details: 'Venue styling, floral highlights, and focal décor pieces.' },
      { name: 'Opulent', price: '₹3L+', details: 'Full event décor with premium installations and tablescapes.' },
      { name: 'Palace', price: 'Custom', details: 'Signature design concept with immersive luxury transformation.' },
    ],
    testimonials: [
      { name: 'Nisha D.', quote: 'The décor was breathtaking and felt like a luxury magazine set.' },
      { name: 'Farhan L.', quote: 'Every corner of the venue looked intentional and elegant.' },
    ],
    faqs: [
      { q: 'Do you provide custom concepts?', a: 'Yes. We design décor around your story, colors, venue, and event style.' },
      { q: 'Can you work within a theme?', a: 'Absolutely. We can build classic, floral, modern, or royal themes.' },
    ],
  },
};

export const serviceRoutes = Object.values(serviceDetails).map(({ slug, name, emoji }) => ({
  slug,
  name,
  emoji,
  path: `/services/${slug}`,
}));

export const serviceList = [
  { id: 'wedding', label: 'Wedding Planning', icon: '💍', path: '/services/wedding-planning' },
  { id: 'birthday', label: 'Birthday Parties', icon: '🎂', path: '/services/birthday-parties' },
  { id: 'corporate', label: 'Corporate Events', icon: '🏢', path: '/services/corporate-events' },
  { id: 'catering', label: 'Catering Services', icon: '🍽️', path: '/services/catering-services' },
  { id: 'photography', label: 'Photography', icon: '📸', path: '/services/photography' },
  { id: 'drone', label: 'Drone Coverage', icon: '🚁', path: '/services/drone-coverage' },
  { id: 'dj', label: 'DJ & Entertainment', icon: '🎵', path: '/services/dj-entertainment' },
  { id: 'dance', label: 'Dance Groups', icon: '💃', path: '/services/dance-groups' },
  { id: 'lighting', label: 'Lighting & Effects', icon: '✨', path: '/services/lighting-effects' },
  { id: 'decor', label: 'Luxury Décor', icon: '🌺', path: '/services/luxury-decor' },
];

export const bookingEventOptions = [
  { value: '', label: 'Select Event Type' },
  ...serviceList.map((service) => ({ value: service.id, label: service.label })),
  { value: 'custom', label: 'Custom Event' },
];

export const serviceTestimonials = [
  {
    name: 'Aarav & Meera',
    quote: 'The Royal Carnival transformed our event into a cinematic luxury experience.',
  },
  {
    name: 'Nandini S.',
    quote: 'Everything felt polished, premium, and beautifully orchestrated from start to finish.',
  },
  {
    name: 'Ritika P.',
    quote: 'The team was responsive, creative, and incredibly detail-oriented.',
  },
];

export const serviceGalleryFallback = [
  'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1523438097201-512ae7d59c3e?w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1505236858219-8359eb29e329?w=1200&auto=format&fit=crop',
];

export const CONTACT = {
  whatsapp: '919876543210',
  email: 'info@theroyalcarnival.com',
  phone: '+91 98765 43210',
};

export const FAQS = [
  { q: 'What is your booking process?', a: 'Contact us via WhatsApp or our booking form. We will understand your requirements, share a proposal, and confirm your date with a booking advance.' },
  { q: 'Do you offer custom packages?', a: 'Yes. Every event is unique. We tailor our services to match your vision, guest count, venue, and budget.' },
  { q: 'Can you handle events outside the city?', a: 'Absolutely. We provide destination event management and travel coordination for outstation events.' },
  { q: 'What is the advance payment required?', a: 'Typically 50% advance is required to confirm the booking, with the remaining balance due before or on the event date.' },
  { q: 'Do you provide event insurance?', a: 'We recommend and can facilitate event insurance coverage for large-scale celebrations.' },
];

export { serviceDetails };