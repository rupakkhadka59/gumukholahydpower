export interface Project {
  id: string;
  name: string;
  location: string;
  capacityMW: number;
  status: 'Operational' | 'Under Construction' | 'Planning';
  commissioningYear?: number;
  image: string;
  description: string;
}

export interface Stat {
  id: string;
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  imageUrl?: string;
  pdfUrl?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
}

export const stats: Stat[] = [
  { id: '1', label: 'Total Capacity', value: 120, suffix: 'MW' },
  { id: '2', label: 'Operational Plants', value: 4 },
  { id: '3', label: 'CO2 Offset Annually', value: 350, suffix: 'k Tons' },
  { id: '4', label: 'Homes Powered', value: 85, suffix: 'k+' },
];

export const projects: Project[] = [
  {
    id: 'p1',
    name: 'Gumu Khola A',
    location: 'District X, Region Y',
    capacityMW: 45,
    status: 'Operational',
    commissioningYear: 2018,
    image: 'https://images.unsplash.com/photo-1549424840-7ab3fba0132b?auto=format&fit=crop&q=80',
    description: 'Our flagship run-of-river project providing clean energy to the regional grid.'
  },
  {
    id: 'p2',
    name: 'Gumu Khola B',
    location: 'District X, Region Y',
    capacityMW: 35,
    status: 'Operational',
    commissioningYear: 2020,
    image: 'https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?auto=format&fit=crop&q=80',
    description: 'A critical expansion project improving grid stability during peak hours.'
  },
  {
    id: 'p3',
    name: 'Upper Gumu',
    location: 'District Z, Region Y',
    capacityMW: 60,
    status: 'Under Construction',
    image: 'https://images.unsplash.com/photo-1582215286577-fb5f5cb3c82d?auto=format&fit=crop&q=80',
    description: 'Our newest and largest undertaking, set to significantly boost regional power supply.'
  }
];

export const boardOfDirectors: TeamMember[] = [
  {
    id: 'b1',
    name: 'Chatak Gurung',
    role: 'Director',
    image: '/images/board/chatak-gurung.webp',
    bio: '',
  },
  {
    id: 'b2',
    name: 'Chitra Kumar Shrestha',
    role: 'Director',
    image: '/images/board/chitra-kumar-shrestha.webp',
    bio: '',
  },
  {
    id: 'b3',
    name: 'Bishwa Ram Shrestha',
    role: 'Director',
    image: '/images/board/bishwa-ram-shrestha.webp',
    bio: '',
  },
];
export interface Notice {
  id: string;
  text: string;
  href?: string;
}

export const notices: Notice[] = [
  {
    id: 'nt1',
    text: 'IPO of 500,000 shares for the general public and project-affected residents. RBB Merchant Banking Limited appointed as issue and sales manager.',
    href: '/news',
  },
];
export const siteContact = {
  phone: '+977-9812345678',  
  email: 'info@gumukholahydro.com',
};
export const officeStaff: TeamMember[] = [
  // Add real staff here, for example:
  // { id: 's1', name: 'Full Name', role: 'Account Officer', image: '', bio: '' },
];

export const news: NewsItem[] = [
  {
    id: 'n1',
    title: 'Upper Gumu Project Reaches Milestone',
    date: '2026-08-15',
    excerpt: 'The tunneling phase for the Upper Gumu project has successfully been completed ahead of schedule.',
    content: 'Full article content would go here...'
  },
  {
    id: 'n2',
    title: 'Sustainability Award 2026',
    date: '2026-06-20',
    excerpt: 'Gumukhola Bhayakure Hydropower Limited recognized for excellence in environmental stewardship and community engagement.',
    content: 'Full article content would go here...'
  }
];

export interface DownloadItem {
  id: string;
  title: string;
  description: string;
  fileSize: string;
  type: string;
  date: string;
  fileUrl?: string;
}

export const downloads: DownloadItem[] = [
  {
    id: 'd1',
    title: 'Annual Hydropower Generation Report 2025',
    description: 'Comprehensive overview of power generation metrics and grid contributions across all our operational facilities.',
    fileSize: '4.2 MB',
    type: 'PDF',
    date: '2026-01-15'
  },
  {
    id: 'd2',
    title: 'Environmental Impact Assessment - Upper Gumu',
    description: 'Detailed analysis of the ecological preservation measures and biodiversity protection plan for the Upper Gumu project.',
    fileSize: '12.8 MB',
    type: 'PDF',
    date: '2025-11-20'
  },
  {
    id: 'd3',
    title: 'Run-of-River Technical Specifications',
    description: 'Engineering parameters, turbine efficiency ratings, and flow rate models used in our standard plant designs.',
    fileSize: '2.1 MB',
    type: 'PDF',
    date: '2025-08-05'
  },
  {
    id: 'd4',
    title: 'Community Development Initiatives Summary',
    description: 'A look back at local infrastructure, education, and healthcare projects funded by Gumukhola Bhayakure Hydropower Limited.',
    fileSize: '5.5 MB',
    type: 'PDF',
    date: '2026-03-10'
  }
  
];
