import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { PropertyCard } from '../components/PropertyCard';
import { Filter, X, Search, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export const Properties: React.FC = () => {
  const { properties, filters, setFilters, resetFilters } = useStore();
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

  // Client-side filtering logic
  const filteredProperties = properties.filter((property) => {
    const matchesSearch = property.location.toLowerCase().includes(filters.search.toLowerCase()) || 
                          property.title.toLowerCase().includes(filters.search.toLowerCase());
    const matchesPrice = property.price >= filters.minPrice && property.price <= filters.maxPrice;
    const matchesType = filters.type === 'All' || property.type === filters.type;
    const matchesBeds = filters.bedrooms === 'Any' || property.bedrooms >= filters.bedrooms;
    return matchesSearch && matchesPrice && matchesType && matchesBeds;
  });

  const FilterSidebar = () => (
    <div className="space-y-8">
      <div>
        <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-4">Location & Search</h3>
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="e.g. Muyenga, Kololo..." 
            value={filters.search}
            onChange={(e) => setFilters({ search: e.target.value })}
            className="w-full pl-9 pr-3 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg text-sm focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all"
          />
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-4">Price Range (USD)</h3>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Min Price</label>
            <input 
              type="number" 
              value={filters.minPrice}
              onChange={(e) => setFilters({ minPrice: Number(e.target.value) })}
              className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg text-sm outline-none focus:border-primary-500 transition-all"
            />
          </div>
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Max Price</label>
            <input 
              type="number" 
              value={filters.maxPrice}
              onChange={(e) => setFilters({ maxPrice: Number(e.target.value) })}
              className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg text-sm outline-none focus:border-primary-500 transition-all"
            />
          </div>
        </div>
        <div className="mt-4">
           <input 
             type="range" 
             min="0" 
             max="2000000" 
             step="10000"
             value={filters.maxPrice}
             onChange={(e) => setFilters({ maxPrice: Number(e.target.value) })}
             className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-primary-600"
           />
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-4">Property Type</h3>
        <div className="space-y-2.5">
          {['All', 'House', 'Apartment', 'Condo', 'Villa', 'Commercial'].map((type) => (
            <label key={type} className="flex items-center space-x-3 cursor-pointer group">
              <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${filters.type === type ? 'bg-primary-600 border-primary-600' : 'border-gray-300 dark:border-gray-600 group-hover:border-primary-500'}`}>
                {filters.type === type && <div className="w-2 h-2 bg-white rounded-full" />}
              </div>
              <input 
                type="radio" 
                checked={filters.type === type}
                onChange={() => setFilters({ type: type as any })}
                className="hidden"
              />
              <span className={`text-sm ${filters.type === type ? 'text-gray-900 dark:text-white font-medium' : 'text-gray-600 dark:text-gray-400'}`}>{type}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-4">Bedrooms</h3>
         <div className="grid grid-cols-3 gap-2">
            {['Any', 1, 2, 3, 4, 5].map((num) => (
              <button
                key={num}
                onClick={() => setFilters({ bedrooms: num === 'Any' ? 'Any' : Number(num) })}
                className={`py-2 px-1 text-sm rounded-md border transition-all ${
                  filters.bedrooms === num 
                    ? 'bg-primary-600 text-white border-primary-600' 
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 text-gray-700 dark:text-gray-300'
                }`}
              >
                {num === 'Any' ? 'Any' : `${num}+`}
              </button>
            ))}
         </div>
      </div>

      <div className="pt-6 border-t border-gray-100 dark:border-gray-800">
        <Button variant="outline" className="w-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600" onClick={resetFilters}>
            Reset Filters
        </Button>
      </div>
    </div>
  );

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col lg:flex-row gap-8 xl:gap-12">
        
        {/* Desktop Sidebar */}
        <div className="hidden lg:block w-72 flex-shrink-0">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white dark:bg-gray-950 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 sticky top-28"
          >
            <FilterSidebar />
          </motion.div>
        </div>

        {/* Mobile Filter Toggle */}
        <div className="lg:hidden mb-6 sticky top-24 z-30">
          <Button onClick={() => setShowFiltersMobile(true)} variant="outline" className="w-full flex justify-between bg-white dark:bg-gray-900 shadow-md">
            <span className="font-medium">Filters & Sort</span>
            <Filter size={18} />
          </Button>
        </div>

        {/* Mobile Filter Modal */}
        <AnimatePresence>
          {showFiltersMobile && (
            <>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowFiltersMobile(false)}
                className="fixed inset-0 bg-black z-40 lg:hidden"
              />
              <motion.div 
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="fixed inset-y-0 right-0 z-50 w-full max-w-xs bg-white dark:bg-gray-950 p-6 overflow-y-auto lg:hidden shadow-2xl border-l border-gray-200 dark:border-gray-800"
              >
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">Filters</h2>
                  <button onClick={() => setShowFiltersMobile(false)} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
                    <X size={24} className="text-gray-500" />
                  </button>
                </div>
                <FilterSidebar />
                <div className="mt-8 pt-4 border-t border-gray-100 dark:border-gray-800">
                  <Button onClick={() => setShowFiltersMobile(false)} className="w-full py-3">Show {filteredProperties.length} Homes</Button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Property Grid */}
        <div className="flex-grow">
          <motion.div 
            initial={{ opacity: 0, y: -10 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.5 }}
            className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
             <div>
                <h1 className="text-3xl font-bold font-heading text-gray-900 dark:text-white mb-2">
                    Available Properties
                </h1>
                <p className="text-gray-500 dark:text-gray-400">
                    {filters.search ? `Showing results for "${filters.search}"` : 'Browse our curated list of premium properties in Kampala and Entebbe.'}
                </p>
             </div>
             
             <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400 bg-white dark:bg-gray-900 px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-800">
                 <span>Sort by:</span>
                 <select className="bg-transparent border-none font-medium text-gray-900 dark:text-white focus:ring-0 cursor-pointer">
                    <option>Recommended</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                    <option>Newest</option>
                 </select>
             </div>
          </motion.div>

          {filteredProperties.length > 0 ? (
            <motion.div 
                className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
              {filteredProperties.map((property, idx) => (
                <motion.div key={property.id} variants={itemVariants}>
                    <PropertyCard property={property} index={idx} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }}
                className="text-center py-24 bg-white dark:bg-gray-950 rounded-2xl border border-dashed border-gray-200 dark:border-gray-800"
            >
              <div className="mx-auto w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4">
                <Search className="text-gray-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No properties found</h3>
              <p className="text-gray-500 mb-6 max-w-sm mx-auto">We couldn't find any properties matching your current criteria. Try adjusting your filters or location.</p>
              <Button onClick={resetFilters} variant="outline">Clear All Filters</Button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};