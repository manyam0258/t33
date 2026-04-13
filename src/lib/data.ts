// Static data for Partners
export interface Partner {
  id: string;
  name: string;
  category: 'Furniture' | 'Materials' | 'Lighting' | 'Hardware' | 'Outdoor';
  origin: string;
  description: string;
  featured: boolean;
  image: string;
}

export const partners: Partner[] = [
  {
    id: 'p1',
    name: 'Poltrona Frau',
    category: 'Furniture',
    origin: 'Tolentino, Italy',
    description: 'Iconic Italian luxury furniture since 1912. Masterful leather craftsmanship and timeless design for residential and commercial spaces.',
    featured: true,
    image: '/images/partners/partner-1.png',
  },
  {
    id: 'p2',
    name: 'Cassina',
    category: 'Furniture',
    origin: 'Milano, Italy',
    description: 'Pioneer of modern furniture design. Home to masterpieces by Le Corbusier, Charlotte Perriand, and contemporary visionaries.',
    featured: true,
    image: '/images/partners/partner-2.png',
  },
  {
    id: 'p3',
    name: 'Laminam',
    category: 'Materials',
    origin: 'Fiorano Modenese, Italy',
    description: 'Large-format porcelain surfaces for architecture. Ultra-thin, sustainable slabs that redefine spatial boundaries.',
    featured: true,
    image: '/images/partners/partner-3.png',
  },
  {
    id: 'p4',
    name: 'Flos',
    category: 'Lighting',
    origin: 'Brescello, Italy',
    description: 'Visionary lighting solutions merging design and technology. Collaborators with Achille Castiglioni and Michael Anastassiades.',
    featured: true,
    image: '/images/partners/partner-4.png',
  },
  {
    id: 'p5',
    name: 'Olivari',
    category: 'Hardware',
    origin: 'Borgomanero, Italy',
    description: 'Architectural hardware of distinction. Door handles and accessories refined by a century of Italian metalwork tradition.',
    featured: false,
    image: '/images/partners/partner-5.png',
  },
  {
    id: 'p6',
    name: 'B&B Italia',
    category: 'Furniture',
    origin: 'Novedrate, Italy',
    description: 'Contemporary furniture at the intersection of innovation and elegance. Research-driven design for discerning interiors.',
    featured: true,
    image: '/images/partners/partner-6.png',
  },
  {
    id: 'p7',
    name: 'Marazzi',
    category: 'Materials',
    origin: 'Sassuolo, Italy',
    description: 'Global leader in ceramic and porcelain tiles. Surfaces that merge aesthetic beauty with technical excellence.',
    featured: false,
    image: '/images/partners/partner-7.png',
  },
  {
    id: 'p8',
    name: 'Artemide',
    category: 'Lighting',
    origin: 'Pregnana Milanese, Italy',
    description: 'The human light. Award-winning luminaires that transform spaces through intelligent, sustainable illumination.',
    featured: true,
    image: '/images/partners/partner-8.png',
  },
  {
    id: 'p9',
    name: 'Kettal',
    category: 'Outdoor',
    origin: 'Barcelona, Spain',
    description: 'Premium outdoor furniture blending Mediterranean heritage with cutting-edge design and all-weather durability.',
    featured: false,
    image: '/images/partners/partner-9.png',
  },
  {
    id: 'p10',
    name: 'Vitra',
    category: 'Furniture',
    origin: 'Birsfelden, Switzerland',
    description: 'Living with design. Furniture and spatial concepts by legends from Charles Eames to Jasper Morrison.',
    featured: true,
    image: '/images/partners/partner-10.png',
  },
  {
    id: 'p11',
    name: 'Colombo Design',
    category: 'Hardware',
    origin: 'Terno d\'Isola, Italy',
    description: 'Italian excellence in architectural hardware. Door handles, accessories, and bathroom fittings of uncompromising quality.',
    featured: false,
    image: '/images/partners/partner-11.png',
  },
  {
    id: 'p12',
    name: 'Neolith',
    category: 'Materials',
    origin: 'Castellón, Spain',
    description: 'Sintered stone surfaces engineered for the extraordinary. Ultra-compact material for facades, floors, and countertops.',
    featured: false,
    image: '/images/partners/partner-12.png',
  },
];

// Static data for Projects
export interface Project {
  id: string;
  title: string;
  slug: string;
  clientType: 'Residential' | 'Commercial' | 'Hospitality' | 'Retail';
  location: string;
  year: number;
  scope: string[];
  description: string;
  featured: boolean;
  image: string;
}

export const projects: Project[] = [
  {
    id: 'pr1',
    title: 'The Meridian Residences',
    slug: 'meridian-residences',
    clientType: 'Residential',
    location: 'Jubilee Hills, Hyderabad',
    year: 2024,
    scope: ['Furniture', 'Lighting', 'Materials'],
    description: 'A collection of ultra-luxury apartments furnished with Italian craftsmanship. Each unit curated with bespoke pieces from Poltrona Frau and Flos.',
    featured: true,
    image: '/images/projects/project-1.png',
  },
  {
    id: 'pr2',
    title: 'Aria Business Tower',
    slug: 'aria-business-tower',
    clientType: 'Commercial',
    location: 'HITEC City, Hyderabad',
    year: 2024,
    scope: ['Materials', 'Hardware', 'Lighting'],
    description: 'Grade-A corporate headquarters featuring Laminam surfaces and Olivari hardware throughout 25 floors of premium office space.',
    featured: true,
    image: '/images/projects/project-2.png',
  },
  {
    id: 'pr3',
    title: 'Hotel Serenità',
    slug: 'hotel-serenita',
    clientType: 'Hospitality',
    location: 'Goa, India',
    year: 2023,
    scope: ['Furniture', 'Outdoor', 'Lighting'],
    description: 'A 120-key boutique hotel where B&B Italia furnishings meet Kettal outdoor collections, creating seamless indoor-outdoor luxury.',
    featured: true,
    image: '/images/projects/project-3.png',
  },
  {
    id: 'pr4',
    title: 'Luminaire Galleria',
    slug: 'luminaire-galleria',
    clientType: 'Retail',
    location: 'Banjara Hills, Hyderabad',
    year: 2023,
    scope: ['Lighting', 'Materials'],
    description: 'A high-end lighting showroom designed as an immersive gallery. Artemide fixtures choreographed across Neolith surfaces.',
    featured: false,
    image: '/images/projects/project-4.png',
  },
  {
    id: 'pr5',
    title: 'Villa Aurum',
    slug: 'villa-aurum',
    clientType: 'Residential',
    location: 'Malabar Hills, Mumbai',
    year: 2024,
    scope: ['Furniture', 'Hardware', 'Materials', 'Lighting'],
    description: 'A 12,000 sq ft penthouse where every element speaks Italian. Cassina living, Marazzi floors, and Colombo Design throughout.',
    featured: false,
    image: '/images/projects/project-5.png',
  },
  {
    id: 'pr6',
    title: 'The Atelier Co-Working',
    slug: 'atelier-coworking',
    clientType: 'Commercial',
    location: 'Koramangala, Bangalore',
    year: 2023,
    scope: ['Furniture', 'Lighting'],
    description: 'A design-forward co-working space featuring Vitra task seating and Flos architectural lighting across 40,000 sq ft.',
    featured: false,
    image: '/images/projects/project-6.png',
  },
];

// Static data for News/Insights
export interface NewsItem {
  id: string;
  title: string;
  slug: string;
  category: 'Industry News' | 'Design Trends' | 'Partner Updates' | 'Company News';
  excerpt: string;
  date: string;
  image: string;
}

export const newsItems: NewsItem[] = [
  {
    id: 'n1',
    title: 'The Rise of Sintered Surfaces in Indian Architecture',
    slug: 'sintered-surfaces-india',
    category: 'Design Trends',
    excerpt: 'How ultra-compact materials are reshaping facades and interiors across India\'s most ambitious projects.',
    date: '2024-12-15',
    image: '/images/news/news-1.png',
  },
  {
    id: 'n2',
    title: 'T33 Enterprises Announces Partnership with Vitra',
    slug: 't33-vitra-partnership',
    category: 'Partner Updates',
    excerpt: 'Bringing Swiss precision and design heritage to the Indian interior landscape through an exclusive distribution agreement.',
    date: '2024-11-28',
    image: '/images/news/news-2.png',
  },
  {
    id: 'n3',
    title: 'Milan Design Week 2024: Key Takeaways',
    slug: 'milan-design-week-2024',
    category: 'Industry News',
    excerpt: 'From sustainable material innovations to AI-integrated furniture—our report from the world\'s premier design event.',
    date: '2024-11-10',
    image: '/images/news/news-3.png',
  },
  {
    id: 'n4',
    title: 'Designing for Wellness: The Biophilic Office',
    slug: 'biophilic-office-design',
    category: 'Design Trends',
    excerpt: 'How natural materials, living walls, and thoughtful lighting are transforming Indian commercial spaces.',
    date: '2024-10-22',
    image: '/images/news/news-4.png',
  },
  {
    id: 'n5',
    title: 'T33 Crosses 200 Projects Milestone',
    slug: 't33-200-projects',
    category: 'Company News',
    excerpt: 'A decade of curating excellence—our journey from a Hyderabad startup to India\'s trusted luxury trade partner.',
    date: '2024-10-05',
    image: '/images/news/news-5.png',
  },
  {
    id: 'n6',
    title: 'The Art of Architectural Hardware',
    slug: 'art-architectural-hardware',
    category: 'Design Trends',
    excerpt: 'Why the finest projects obsess over the details—door handles, hinges, and fittings that define quality.',
    date: '2024-09-18',
    image: '/images/news/news-6.png',
  },
];
