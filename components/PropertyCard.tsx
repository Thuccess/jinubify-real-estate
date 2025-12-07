import React from 'react';
import { motion } from 'framer-motion';
import { Property } from '../types';
import { MapPin, Bed, Bath, Maximize, Heart, ArrowRight } from 'lucide-react';
import { useStore } from '../store/useStore';
import { Link } from 'react-router-dom';

interface PropertyCardProps {
  property: Property;
  index?: number;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property, index = 0 }) => {
  const { toggleFavorite, favorites } = useStore();
  const isFav = favorites.includes(property.id);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-white dark:bg-gray-900 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-xl hover:shadow-gray-200/50 dark:hover:shadow-black/50 transition-all duration-300 flex flex-col h-full"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Link to={`/properties/${property.id}`} className="block h-full w-full">
          <motion.img 
            src={property.image} 
            alt={property.title} 
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.7 }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </Link>
        
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="bg-white/90 dark:bg-black/80 backdrop-blur-sm text-gray-900 dark:text-white text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm">
            {property.type}
          </span>
          {property.isTrending && (
            <span className="bg-primary-600/90 backdrop-blur-sm text-white text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm">
              Trending
            </span>
          )}
        </div>

        <motion.button 
          whileTap={{ scale: 0.9 }}
          onClick={(e) => {
            e.preventDefault();
            toggleFavorite(property.id);
          }}
          className="absolute top-4 right-4 p-2.5 rounded-full bg-white/90 dark:bg-gray-900/90 backdrop-blur-md hover:scale-110 transition-all duration-200 shadow-lg"
        >
          <Heart 
            size={18} 
            className={`${isFav ? 'fill-red-500 text-red-500' : 'text-gray-600 dark:text-gray-300'}`} 
          />
        </motion.button>
      </div>

      <div className="p-5 flex-grow flex flex-col">
        <div className="mb-4">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white line-clamp-1 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
              {property.title}
            </h3>
          </div>
          <div className="flex items-center text-gray-500 dark:text-gray-400 text-sm">
            <MapPin size={14} className="mr-1.5 flex-shrink-0" />
            <span className="truncate">{property.location}</span>
          </div>
        </div>

        <div className="flex items-center justify-between py-4 border-t border-gray-100 dark:border-gray-800 mt-auto">
           <div className="flex space-x-4 text-sm text-gray-600 dark:text-gray-300">
            <div className="flex items-center gap-1.5" title={`${property.bedrooms} Bedrooms`}>
              <Bed size={16} className="text-gray-400" />
              <span className="font-medium">{property.bedrooms}</span>
            </div>
            <div className="flex items-center gap-1.5" title={`${property.bathrooms} Bathrooms`}>
              <Bath size={16} className="text-gray-400" />
              <span className="font-medium">{property.bathrooms}</span>
            </div>
            <div className="flex items-center gap-1.5" title={`${property.sqft} Square Feet`}>
              <Maximize size={16} className="text-gray-400" />
              <span className="font-medium">{property.sqft}</span>
            </div>
          </div>
        </div>

        <div className="pt-4 flex justify-between items-center">
          <span className="text-2xl font-bold text-primary-600 dark:text-primary-400">
            ${property.price.toLocaleString()}
          </span>
          <Link 
            to={`/properties/${property.id}`}
            className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white group-hover:bg-primary-600 group-hover:text-white transition-all duration-300"
          >
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};