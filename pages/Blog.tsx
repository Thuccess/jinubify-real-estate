import React from 'react';
import { motion } from 'framer-motion';
import { PageHeader } from '../components/ui/PageHeader';
import { Calendar, User } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Blog: React.FC = () => {
  const posts = [
    {
      id: 1,
      title: "Understanding Land Titles in Uganda: Mailo vs Freehold",
      excerpt: "A comprehensive guide to the different land tenure systems in Uganda and what you need to know before signing any agreement.",
      image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2070&auto=format&fit=crop", // Legal documents / signing
      author: "James Kato",
      date: "Oct 15, 2023",
      category: "Legal"
    },
    {
      id: 2,
      title: "Why Najjera is the New Hotspot for Rentals",
      excerpt: "With improved roads and amenities, Najjera has become the preferred choice for young professionals and families. Here is why.",
      image: "https://images.unsplash.com/photo-1543716627-802c7f4e1f70?q=80&w=2069&auto=format&fit=crop", // African suburban street/houses
      author: "Grace Nanteza",
      date: "Nov 02, 2023",
      category: "Market Trends"
    },
    {
      id: 3,
      title: "Diaspora Guide: Building Your Dream Home Remotely",
      excerpt: "Tips for Ugandans living abroad on how to manage construction projects back home without getting cheated.",
      image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2089&auto=format&fit=crop", // Construction / Architecture
      author: "Robert Musisi",
      date: "Nov 20, 2023",
      category: "Construction"
    }
  ];

  return (
    <div className="bg-white dark:bg-gray-950 min-h-screen">
      <PageHeader 
        title="Real Estate Insights" 
        subtitle="Expert advice, market trends, and legal guides for the Ugandan property market."
        backgroundImage="https://images.unsplash.com/photo-1512403754473-27835f7b9984?q=80&w=2000&auto=format&fit=crop"
      />
      
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <motion.div 
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-gray-900 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
            >
              <div className="h-48 overflow-hidden relative">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute top-4 left-4 bg-white/90 dark:bg-black/80 px-3 py-1 rounded-full text-xs font-bold text-primary-900 dark:text-white uppercase tracking-wider">
                    {post.category}
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold font-heading text-gray-900 dark:text-white mb-3 hover:text-secondary-600 transition-colors cursor-pointer">
                  {post.title}
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm mb-4 line-clamp-3 flex-grow leading-relaxed">{post.excerpt}</p>
                <div className="flex items-center justify-between text-xs text-gray-400 mt-auto pt-4 border-t border-gray-100 dark:border-gray-800">
                  <div className="flex items-center gap-1 font-medium">
                    <User size={12} className="text-secondary-500" /> {post.author}
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar size={12} /> {post.date}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};