import React from 'react';
import { PageHeader } from '../components/ui/PageHeader';
import { PropertyCard } from '../components/PropertyCard';
import { useStore } from '../store/useStore';

export const NewListings: React.FC = () => {
  const { properties } = useStore();
  // Simulate new listings by just taking the last few or specific ones
  // In a real app this would sort by date
  const newProperties = properties.slice(0, 3); 

  return (
    <div className="bg-white dark:bg-gray-950 min-h-screen">
      <PageHeader 
        title="New Listings" 
        subtitle="Be the first to see the latest properties hitting the market."
        backgroundImage="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop"
      />
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newProperties.map((property, idx) => (
             <PropertyCard key={property.id} property={property} index={idx} />
          ))}
        </div>
      </div>
    </div>
  );
};