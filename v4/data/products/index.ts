import { Product } from '@/v4/shared/types/product'

export const products: Product[] = [
  {
    id: 'easy-props',
    slug: 'easy-props-real-estate',
    name: 'Easy Props',
    tagline: 'Automated property and tenant management for modern landlords.',
    description:
      'A comprehensive platform for property owners and tenants to manage listings, rentals, and transactions. Features automated property tracking, tenant management, and secure payment integration.',
    problem:
      'Property management often involves fragmented communication, manual rent tracking, and complex document management, leading to inefficiencies and late payments.',
    solution:
      'Easy Props centralizes the entire real estate lifecycle. It automates rent collection, provides real-time financial analytics, and streamlines tenant-owner communication through a unified dashboard.',
    architecture: [
      'Frontend built with React for highly interactive property maps and dashboards.',
      'Backend powered by Node.js and PostgreSQL for robust data integrity and relations.',
      'Stripe Integration for secure, automated rental and maintenance payments.',
      'Digital document management system for lease agreements.',
    ],
    techStack: [
      { name: 'React', category: 'frontend' },
      { name: 'Node.js', category: 'backend' },
      { name: 'PostgreSQL', category: 'database' },
      { name: 'Stripe', category: 'tools' },
    ],
    highlights: [
      'Automated rent reminders and collection.',
      'Tenant onboarding and document storage.',
      'Real-time financial performance analytics.',
      'Mobile-responsive property listing engine.',
    ],
    metrics: [
      { label: 'Key Features', value: '8+', description: 'Core modules delivered.' },
      { label: 'Uptime', value: '99.9%', description: 'Production reliability.' },
    ],
    impact:
      'Streamlined real estate operations for multiple property owners, reducing manual administrative tasks by 40%.',
    links: {
      live: 'https://easyprops.com', // Placeholder
      github: 'https://github.com/pavandeepkumar/easy-props',
    },
    category: 'saas',
    status: 'live',
    featured: true,
    year: 2024,
    thumbnail: '/v4/images/products/easy-props.jpg',
  },
  {
    id: 'naibeau',
    slug: 'naibeau-salon-management',
    name: 'Naibeau',
    tagline: 'All-in-one salon management and real-time appointment system.',
    description:
      'An end-to-end solution for salons to manage appointments, services, and staff schedules. Customers can book services online while salon owners track availability, payments, and client history.',
    problem:
      'Salons struggle with overbooking, staff schedule conflicts, and a lack of real-time visibility into business performance.',
    solution:
      'Naibeau provides a synchronized calendar for staff and clients, integrated POS for payments, and automated reminders to reduce no-shows.',
    architecture: [
      'Vite-powered React frontend for instantaneous page loads.',
      'TanStack Query for real-time synchronization of appointment slots.',
      'PostgreSQL for managing complex relational data between staff, services, and customers.',
      'Automated SMS/Email notification worker service.',
    ],
    techStack: [
      { name: 'React', category: 'frontend' },
      { name: 'Vite', category: 'tools' },
      { name: 'PostgreSQL', category: 'database' },
      { name: 'TanStack Query', category: 'frontend' },
    ],
    highlights: [
      'Real-time appointment booking engine.',
      'Staff scheduling and performance monitoring.',
      'Integrated payment processing and billing.',
      'Automated client notifications and history.',
    ],
    metrics: [
      { label: 'Features', value: '7+', description: 'Core functional modules.' },
      { label: 'Booking Speed', value: '<2s', description: 'Average reservation time.' },
    ],
    impact:
      'Improved salon operational efficiency and customer retention through automated scheduling and reminders.',
    links: {
      live: 'https://naibeau.com', // Placeholder
      github: 'https://github.com/pavandeepkumar/naibeau',
    },
    category: 'saas',
    status: 'live',
    featured: true,
    year: 2024,
    thumbnail: '/v4/images/products/naibeau.jpg',
  },
  {
    id: 'reelflix',
    slug: 'reelflix-video-platform',
    name: 'Reelflix',
    tagline: 'High-performance short video platform for modern content creators.',
    description:
      'A short-form entertainment platform enabling creators to upload content and viewers to enjoy engaging, high-quality short videos with real-time interaction.',
    problem:
      'Building a video platform that handles high-concurrency real-time engagement while maintaining smooth playback across devices is technically challenging.',
    solution:
      'Reelflix leverages Socket.io for real-time interactions and Redis for high-speed content delivery and caching, ensuring a seamless experience.',
    architecture: [
      'React frontend with swipe gestures and touch interactions.',
      'Socket.io for real-time engagement like live comments and likes.',
      'Node.js backend with Redis for caching and rapid discovery.',
      'Adaptive bitrate streaming for high-quality playback on any network.',
    ],
    techStack: [
      { name: 'React', category: 'frontend' },
      { name: 'Socket.io', category: 'backend' },
      { name: 'Node.js', category: 'backend' },
      { name: 'Redis', category: 'database' },
    ],
    highlights: [
      'Adaptive bitrate video streaming.',
      'AI-powered content discovery algorithm.',
      'Real-time engagement (likes, comments, shares).',
      'Unified creator analytics dashboard.',
    ],
    metrics: [
      { label: 'Engagement', value: 'RT', description: 'Real-time interactions.' },
      { label: 'Stack Depth', value: '4+', description: 'Core infrastructure layers.' },
    ],
    links: {
      live: 'https://reelflix.app', // Placeholder
      github: 'https://github.com/pavandeepkumar/reelflix',
    },
    category: 'experiment',
    status: 'in-development',
    featured: true,
    year: 2025,
    thumbnail: '/v4/images/products/reelflix.jpg',
  },
  {
    id: 'hung-thuan-logistics',
    slug: 'port-logistics-system',
    name: 'Hung Thuan Port Logistics',
    tagline: 'Multi-role port management and container tracking system.',
    description:
      'An enterprise logistics platform for managing the complete workflow of container orders between Customers, Barge Operators, Crane Operators, and Port Admins.',
    problem:
      'Port operations often suffer from lack of coordination between transport operators and crane handlers, leading to delays and inefficient yard utilization.',
    solution:
      'A role-based portal that provides real-time tracking of container statuses, automated assignment workflows, and centralized visibility for administrators.',
    architecture: [
      'Role-based Access Control (RBAC) for Admin, Customer, Barge, and Crane roles.',
      'Real-time status updates from pickup to final yard storage.',
      'Optimized yard assignment algorithm based on container type.',
      'Barge-to-Crane operator handoff orchestration.',
    ],
    techStack: [
      { name: 'Next.js', category: 'frontend' },
      { name: 'Node.js', category: 'backend' },
      { name: 'PostgreSQL', category: 'database' },
      { name: 'TypeScript', category: 'tools' },
    ],
    highlights: [
      'End-to-end container lifecycle tracking.',
      'Barge and Crane operator workflow management.',
      'Admin override and global operational visibility.',
      'Customer order management and scheduling.',
    ],
    metrics: [
      { label: 'Roles', value: '4', description: 'Distinct operational entities.' },
      { label: 'Workflow', value: '100%', description: 'Digital coverage of port ops.' },
    ],
    impact:
      'Transformed manual paper-based port coordination into a real-time digital workflow, improving operational transparency.',
    links: {
      github: 'https://github.com/pavandeepkumar/port-logistics',
    },
    category: 'enterprise',
    status: 'live',
    featured: false,
    year: 2024,
    thumbnail: '/v4/images/products/logistics.jpg',
  },
  {
    id: 'travel-buddy',
    slug: 'travel-buddy-ai-travel-platform',
    name: 'Travel Buddy',
    tagline: 'AI-powered travel companion for personalized stays, food, experiences, and shopping.',
    description:
      'Travel Buddy is an intelligent SaaS platform that helps travelers decide where to stay, eat, explore, shop, and move — in real time. It adapts recommendations based on user preferences, location, travel context, and behavior.',
    problem:
      'Travelers often rely on fragmented apps for hotels, food, activities, transport, and shopping, leading to decision fatigue and poor local discovery.',
    solution:
      'Travel Buddy unifies the entire travel journey into one AI-driven experience. It delivers personalized, real-time recommendations and booking options for stays, food, attractions, transport, and shopping — all in one platform.',
    architecture: [
      'Next.js frontend for fast, SEO-optimized traveler discovery and booking flows.',
      'Node.js backend with AI recommendation engine for personalized suggestions.',
      'PostgreSQL for structured travel data (places, vendors, bookings, users).',
      'Location-based services for real-time nearby recommendations.',
      'Scalable microservice-ready architecture for future partner integrations.',
    ],
    techStack: [
      { name: 'Next.js', category: 'frontend' },
      { name: 'Node.js', category: 'backend' },
      { name: 'PostgreSQL', category: 'database' },
      { name: 'TypeScript', category: 'tools' },
    ],
    highlights: [
      'AI-powered personalized travel recommendations.',
      'Unified booking for stays, food, experiences, and transport.',
      'Real-time location-based discovery.',
      'Support for hotels, lodges, guesthouses, and local vendors.',
      'Multi-category travel planning in one platform.',
    ],
    metrics: [
      { label: 'Modules', value: '6+', description: 'Core travel categories supported.' },
      { label: 'Personalization', value: 'AI', description: 'Context-aware recommendations.' },
    ],
    impact:
      'Designed to reduce travel decision fatigue and improve local discovery by consolidating the entire travel experience into a single intelligent platform.',
    links: {
      github: 'https://github.com/pavandeepkumar/travel-buddy', // Placeholder
    },
    category: 'saas',
    status: 'in-development',
    featured: false,
    year: 2025,
    thumbnail: '/v4/images/products/travel-buddy.jpg',
  },
]

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured)
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category)
}
