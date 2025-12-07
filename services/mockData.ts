import { Property, User } from '../types';

export const MOCK_PROPERTIES: Property[] = [
  {
    id: '1',
    title: 'Luxury Hilltop Mansion in Muyenga',
    price: 850000,
    location: 'Muyenga, Kampala',
    type: 'Villa',
    bedrooms: 6,
    bathrooms: 5,
    sqft: 5500,
    image: 'https://images.unsplash.com/photo-1600596542815-60c37cabc38d?q=80&w=2070&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1600596542815-60c37cabc38d?q=80&w=2070&auto=format&fit=crop', // Exterior
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop', // Pool
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2070&auto=format&fit=crop'  // Kitchen
    ],
    description: 'A prestigious residence located in the "Tank Hill" area of Muyenga. This property offers breathtaking views of Lake Victoria, a private swimming pool, and lush gardens. Perfect for diplomats and executives seeking privacy and luxury.',
    features: ['Lake View', 'Swimming Pool', 'Servants Quarters', 'Backup Generator', 'Electric Fence', 'Large Garden'],
    agent: { name: 'David Mukasa', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=100&auto=format&fit=crop', phone: '+256 772 123 456' },
    coordinates: { lat: 0.2930, lng: 32.6180 },
    isTrending: true
  },
  {
    id: '2',
    title: 'Modern Apartment in Kololo',
    price: 350000,
    location: 'Kololo, Kampala',
    type: 'Apartment',
    bedrooms: 3,
    bathrooms: 3,
    sqft: 2200,
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2070&auto=format&fit=crop',
    images: [
        'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2070&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=2073&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=2070&auto=format&fit=crop'
    ],
    description: 'Situated in the diplomatic heart of Kampala. This high-end apartment features contemporary finishing, 24/7 security, and access to a rooftop gym and terrace. Walking distance to Acacia Mall.',
    features: ['Rooftop Gym', '24/7 Security', 'Backup Power', 'Elevator', 'Modern Kitchen'],
    agent: { name: 'Sarah Akello', image: 'https://images.unsplash.com/photo-1573496359-0933ca75018d?q=80&w=100&auto=format&fit=crop', phone: '+256 701 987 654' },
    coordinates: { lat: 0.3330, lng: 32.5850 },
    isTrending: true
  },
  {
    id: '3',
    title: 'Family Home in Najjera',
    price: 180000,
    location: 'Najjera 2, Kampala',
    type: 'House',
    bedrooms: 4,
    bathrooms: 3,
    sqft: 2000,
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=2070&auto=format&fit=crop',
    images: [
        'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=2070&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1484154218962-a1c002085d2f?q=80&w=2071&auto=format&fit=crop'
    ],
    description: 'An affordable yet spacious family home in the fast-growing Najjera neighborhood. Features a paved compound, modern fittings, and close proximity to international schools and shopping centers.',
    features: ['Paved Compound', 'Secure Wall', 'Water Tank', 'Close to Schools'],
    agent: { name: 'John Okello', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100&auto=format&fit=crop', phone: '+256 753 222 333' },
    coordinates: { lat: 0.3800, lng: 32.6300 },
    isTrending: false
  },
  {
    id: '4',
    title: 'Commercial Space in Ntinda',
    price: 1500000,
    location: 'Ntinda Complex, Kampala',
    type: 'Commercial',
    bedrooms: 0,
    bathrooms: 4,
    sqft: 5000,
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop',
    images: [
        'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=2069&auto=format&fit=crop'
    ],
    description: 'Prime commercial office space available for sale or long-term lease. Strategic location with ample parking and high visibility. Ideal for corporate headquarters.',
    features: ['Ample Parking', 'High Visibility', 'Fiber Internet', 'Security'],
    agent: { name: 'Grace Nanteza', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=100&auto=format&fit=crop', phone: '+256 782 555 111' },
    coordinates: { lat: 0.3450, lng: 32.6100 },
    isTrending: true
  },
  {
    id: '5',
    title: 'Beachfront Land in Entebbe',
    price: 250000,
    location: 'Entebbe, Uganda',
    type: 'Villa',
    bedrooms: 0,
    bathrooms: 0,
    sqft: 15000,
    image: 'https://images.unsplash.com/photo-1499725170428-f608930d9283?q=80&w=2070&auto=format&fit=crop',
    images: ['https://images.unsplash.com/photo-1499725170428-f608930d9283?q=80&w=2070&auto=format&fit=crop'],
    description: 'Rare opportunity to acquire 0.5 acres of prime land near the shores of Lake Victoria in Entebbe. Perfect for a boutique hotel or luxury holiday home.',
    features: ['Lake Access', 'Titled Land', 'Quiet Neighborhood', 'Tourism Potential'],
    agent: { name: 'Robert Musisi', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100&auto=format&fit=crop', phone: '+256 702 444 888' },
    coordinates: { lat: 0.0512, lng: 32.4637 },
    isTrending: false
  },
  {
    id: '6',
    title: 'Executive Furnished Apartment',
    price: 2500,
    location: 'Naguru, Kampala',
    type: 'Apartment',
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1400,
    image: 'https://images.unsplash.com/photo-1502005229766-939760a9e1df?q=80&w=2073&auto=format&fit=crop',
    images: [
        'https://images.unsplash.com/photo-1502005229766-939760a9e1df?q=80&w=2073&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1556912173-3db9963ab028?q=80&w=2070&auto=format&fit=crop'
    ],
    description: 'Fully furnished apartment in the upscale Naguru hill. Offers panoramic city views, high-speed internet, and housekeeping services. Ideal for expatriates.',
    features: ['Furnished', 'City Views', 'Housekeeping', 'Gym Access'],
    agent: { name: 'Sarah Akello', image: 'https://images.unsplash.com/photo-1573496359-0933ca75018d?q=80&w=100&auto=format&fit=crop', phone: '+256 701 987 654' },
    coordinates: { lat: 0.3400, lng: 32.6000 },
    isTrending: true
  }
];

export const MOCK_USERS: User[] = [
  {
    id: 'u1',
    name: 'James Kato',
    email: 'james.kato@jinubify.ug',
    role: 'super_admin',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=100&auto=format&fit=crop',
    status: 'active',
    lastActive: 'Just now'
  },
  {
    id: 'u2',
    name: 'Grace Nanteza',
    email: 'grace@jinubify.ug',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1573496359-0933ca75018d?q=80&w=100&auto=format&fit=crop',
    status: 'active',
    lastActive: '2 hours ago'
  },
  {
    id: 'u3',
    name: 'Robert Musisi',
    email: 'robert@jinubify.ug',
    role: 'agent',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100&auto=format&fit=crop',
    status: 'active',
    lastActive: '5 hours ago'
  },
  {
    id: 'u4',
    name: 'Sarah Akello',
    email: 'sarah@jinubify.ug',
    role: 'manager',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=100&auto=format&fit=crop',
    status: 'active',
    lastActive: '1 day ago'
  },
  {
    id: 'u5',
    name: 'Guest Viewer',
    email: 'guest@example.com',
    role: 'viewer',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100&auto=format&fit=crop',
    status: 'suspended',
    lastActive: '1 week ago'
  }
];

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  interest: string;
  budget: string;
  status: 'New' | 'Contacted' | 'Viewing' | 'Closed' | 'Lost';
  date: string;
  assignedTo?: string;
}

export const MOCK_LEADS: Lead[] = [
  { id: 'l1', name: 'Peter Musoke', email: 'peter.m@gmail.com', phone: '0772 111 222', interest: 'Apartment in Naalya', budget: '$150k', status: 'New', date: '2023-11-20' },
  { id: 'l2', name: 'Aisha Namukwaya', email: 'aisha.n@yahoo.com', phone: '0701 333 444', interest: 'Land in Kira', budget: '$40k', status: 'Contacted', date: '2023-11-19', assignedTo: 'Robert Musisi' },
  { id: 'l3', name: 'John Smith', email: 'john.smith@uk-mail.com', phone: '+44 789 123 456', interest: 'Investment Villa', budget: '$400k', status: 'Viewing', date: '2023-11-18', assignedTo: 'James Kato' },
  { id: 'l4', name: 'Brenda Katusiime', email: 'brenda.k@gmail.com', phone: '0782 555 666', interest: 'Rental in Ntinda', budget: '$500/mo', status: 'Closed', date: '2023-11-15', assignedTo: 'Sarah Akello' },
  { id: 'l5', name: 'Godfrey Opondo', email: 'g.opondo@corp.ug', phone: '0753 777 888', interest: 'Office Space', budget: '$2000/mo', status: 'Lost', date: '2023-11-10' },
];

export interface Transaction {
  id: string;
  property: string;
  client: string;
  amount: string;
  type: 'Rent' | 'Sale' | 'Commission' | 'Fee';
  status: 'Paid' | 'Pending' | 'Overdue';
  date: string;
}

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 't1', property: 'Modern Apartment in Kololo', client: 'Brenda Katusiime', amount: 'UGX 3,500,000', type: 'Rent', status: 'Paid', date: '2023-11-20' },
  { id: 't2', property: 'Land in Kira', client: 'Aisha Namukwaya', amount: 'UGX 5,000,000', type: 'Fee', status: 'Pending', date: '2023-11-19' },
  { id: 't3', property: 'Villa in Muyenga', client: 'Embassy Staff', amount: '$4,500', type: 'Rent', status: 'Paid', date: '2023-11-15' },
  { id: 't4', property: 'Office Space Ntinda', client: 'Tech Corp Ltd', amount: '$1,200', type: 'Commission', status: 'Paid', date: '2023-11-12' },
];

export interface ActivityLog {
  id: string;
  user: string;
  action: string;
  details: string;
  time: string;
}

export const MOCK_LOGS: ActivityLog[] = [
  { id: 'a1', user: 'James Kato', action: 'System Login', details: 'Logged in from IP 192.168.1.1', time: '10 mins ago' },
  { id: 'a2', user: 'Grace Nanteza', action: 'Property Update', details: 'Updated price for "Family Home in Najjera"', time: '1 hour ago' },
  { id: 'a3', user: 'Robert Musisi', action: 'Lead Status', details: 'Changed Aisha Namukwaya to "Contacted"', time: '2 hours ago' },
  { id: 'a4', user: 'System', action: 'Backup', details: 'Daily database backup completed', time: '5 hours ago' },
  { id: 'a5', user: 'Sarah Akello', action: 'New User', details: 'Registered new tenant account', time: '1 day ago' },
];