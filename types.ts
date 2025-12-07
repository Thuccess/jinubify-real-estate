export type PropertyType = 'House' | 'Apartment' | 'Condo' | 'Villa' | 'Commercial';

export interface Property {
  id: string;
  title: string;
  price: number;
  location: string;
  type: PropertyType;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  image: string;
  images: string[];
  description: string;
  features: string[];
  agent: {
    name: string;
    image: string;
    phone: string;
  };
  coordinates: { lat: number; lng: number };
  isTrending?: boolean;
}

export type Role = 'super_admin' | 'admin' | 'manager' | 'agent' | 'viewer';

export type Permission = 
  | 'manage_users'
  | 'manage_roles'
  | 'manage_settings'
  | 'delete_property'
  | 'approve_property'
  | 'edit_all_properties'
  | 'edit_own_property'
  | 'view_analytics'
  | 'view_leads'
  | 'export_data';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar: string;
  status?: 'active' | 'suspended';
  lastActive?: string;
}

export interface FilterState {
  search: string;
  minPrice: number;
  maxPrice: number;
  type: PropertyType | 'All';
  bedrooms: number | 'Any';
}