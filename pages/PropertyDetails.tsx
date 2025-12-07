import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { Button } from '../components/ui/Button';
import { MapPin, Bed, Bath, Maximize, Heart, CheckCircle, Phone, ArrowLeft, Share2 } from 'lucide-react';
import { motion } from 'framer-motion';

export const PropertyDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { properties, toggleFavorite, favorites } = useStore();
  const property = properties.find(p => p.id === id);

  if (!property) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Property Not Found</h2>
          <Link to="/properties"><Button>Back to Listings</Button></Link>
        </div>
      </div>
    );
  }

  const isFav = favorites.includes(property.id);

  return (
    <div className="bg-white dark:bg-gray-950 min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <Link to="/properties" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-primary-600 mb-6 transition-colors">
          <ArrowLeft size={16} className="mr-1" /> Back to listings
        </Link>
        
        {/* Header */}
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4"
        >
          <div>
            <div className="flex items-center gap-2 mb-2">
                <span className="bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-xs font-bold px-2 py-1 rounded-md uppercase tracking-wider">
                    {property.type}
                </span>
                {property.isTrending && (
                    <span className="bg-secondary-50 dark:bg-secondary-900/30 text-secondary-700 dark:text-secondary-300 text-xs font-bold px-2 py-1 rounded-md uppercase tracking-wider">
                        Featured
                    </span>
                )}
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold font-heading text-gray-900 dark:text-white mb-2">{property.title}</h1>
            <div className="flex items-center text-gray-500 dark:text-gray-400 text-lg">
              <MapPin size={18} className="mr-1.5 text-secondary-500" />
              {property.location}
            </div>
          </div>
          <div className="flex gap-3">
             <button className="p-2.5 rounded-full border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                <Share2 size={20} />
             </button>
             <button 
                onClick={() => toggleFavorite(property.id)}
                className={`p-2.5 rounded-full border transition-colors ${
                    isFav 
                    ? 'border-red-200 bg-red-50 text-red-500 dark:bg-red-900/20 dark:border-red-900' 
                    : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'
                }`}
             >
                <Heart size={20} className={isFav ? 'fill-current' : ''} />
             </button>
          </div>
        </motion.div>

        {/* Modern Bento Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-2 h-[500px] mb-12 rounded-2xl overflow-hidden shadow-sm">
            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="md:col-span-2 md:row-span-2 h-full relative group cursor-pointer"
            >
                <img src={property.image} alt="Main view" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
            </motion.div>
            {property.images.slice(0, 3).map((img, idx) => (
                <motion.div 
                    key={idx} 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 + (idx * 0.1) }}
                    className="md:col-span-1 md:row-span-1 h-full relative group cursor-pointer hidden md:block"
                >
                    <img src={img} alt={`Detail ${idx+1}`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </motion.div>
            ))}
            {property.images.length < 3 && (
                 <div className="md:col-span-1 md:row-span-1 h-full relative group cursor-pointer hidden md:block bg-gray-100 dark:bg-gray-800"></div>
            )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-10"
          >
            {/* Specs */}
            <div className="flex flex-wrap justify-between p-6 bg-gray-50 dark:bg-gray-900/50 rounded-2xl border border-gray-100 dark:border-gray-800 gap-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-white dark:bg-gray-800 rounded-full shadow-sm text-primary-600">
                    <Bed size={24} />
                </div>
                <div>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{property.bedrooms}</p>
                    <p className="text-sm text-gray-500">Bedrooms</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="p-3 bg-white dark:bg-gray-800 rounded-full shadow-sm text-primary-600">
                    <Bath size={24} />
                </div>
                <div>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{property.bathrooms}</p>
                    <p className="text-sm text-gray-500">Bathrooms</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="p-3 bg-white dark:bg-gray-800 rounded-full shadow-sm text-primary-600">
                    <Maximize size={24} />
                </div>
                <div>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{property.sqft.toLocaleString()}</p>
                    <p className="text-sm text-gray-500">Square Feet</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">About this property</h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
                {property.description}
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Key Features</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-8">
                {property.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center text-gray-700 dark:text-gray-300">
                    <CheckCircle size={18} className="text-secondary-500 mr-3 flex-shrink-0" />
                    <span className="font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Map Placeholder */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Location</h3>
              <div className="bg-gray-100 dark:bg-gray-900 rounded-2xl h-80 w-full relative overflow-hidden group">
                 <img src={`https://maps.googleapis.com/maps/api/staticmap?center=${property.coordinates.lat},${property.coordinates.lng}&zoom=14&size=800x400&key=YOUR_API_KEY_PLACEHOLDER`} 
                      alt="Map Location" 
                      className="w-full h-full object-cover opacity-80"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?q=80&w=2000&auto=format&fit=crop'; // Kampala aerial view
                      }}
                 />
                 <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                    <Button variant="outline" className="bg-white/90 backdrop-blur pointer-events-auto text-gray-900">
                        View on Google Maps
                    </Button>
                 </div>
              </div>
            </div>
          </motion.div>

          {/* Sticky Sidebar */}
          <div className="lg:col-span-1">
            <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="sticky top-28 space-y-6"
            >
                {/* Price Card */}
                <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-lg shadow-gray-200/50 dark:shadow-black/20 border border-gray-100 dark:border-gray-800">
                    <div className="mb-6">
                        <span className="text-sm text-gray-500 block mb-1 uppercase tracking-wide">Listing Price</span>
                        <div className="text-4xl font-bold text-primary-900 dark:text-white tracking-tight">
                            ${property.price.toLocaleString()}
                        </div>
                    </div>
                    
                    <div className="space-y-3">
                        <Button size="lg" className="w-full justify-center bg-secondary-500 hover:bg-secondary-600 text-white shadow-md">
                            Schedule a Viewing
                        </Button>
                        <Button variant="outline" size="lg" className="w-full justify-center border-gray-300">
                           <Phone size={18} className="mr-2" /> Call Agent
                        </Button>
                    </div>
                </div>

                {/* Agent Card */}
                <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-800">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Listing Agent</h3>
                    <div className="flex items-center space-x-4">
                        <img src={property.agent.image} alt={property.agent.name} className="w-14 h-14 rounded-full object-cover ring-2 ring-gray-100 dark:ring-gray-800" />
                        <div>
                        <h4 className="font-bold text-gray-900 dark:text-white">{property.agent.name}</h4>
                        <p className="text-secondary-600 text-sm font-medium">Senior Realtor</p>
                        </div>
                    </div>
                    <div className="mt-6">
                        <Button variant="ghost" size="sm" className="w-full text-gray-500">View Agent Profile</Button>
                    </div>
                </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};