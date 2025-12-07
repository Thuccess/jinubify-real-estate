import React from 'react';
import { PageHeader } from '../components/ui/PageHeader';
import { PropertyCard } from '../components/PropertyCard';
import { useStore } from '../store/useStore';

export const Featured: React.FC = () => {
  const { properties } = useStore();
  // Filter for trending/featured properties
  const featuredProperties = properties.filter(p => p.isTrending);

  return (
    <div className="bg-white dark:bg-gray-950 min-h-screen">
      <PageHeader 
        title="Featured Homes" 
        subtitle="Explore our hand-picked collection of the most exclusive properties on the market."
        backgroundImage="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop"
      />
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProperties.map((property, idx) => (
             <PropertyCard key={property.id} property={property} index={idx} />
          ))}
        </div>
      </div>
    </div>
  );
};