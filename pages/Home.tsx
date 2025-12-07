import React, { useRef } from 'react';
import { motion, useScroll, useTransform, Variants } from 'framer-motion';
import { SmartSearch } from '../components/SmartSearch';
import { PropertyCard } from '../components/PropertyCard';
import { useStore } from '../store/useStore';
import { ArrowRight, Star, Shield, TrendingUp, MapPin, Building, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';

// Animation Variants
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
};

export const Home: React.FC = () => {
  const { properties } = useStore();
  const featuredProperties = properties.filter(p => p.isTrending).slice(0, 3);
  
  // Parallax Effect
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div className="w-full overflow-hidden">
      {/* Hero Section */}
      <section ref={heroRef} className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <motion.div style={{ y, opacity }} className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop" 
            alt="Kampala Luxury Home" 
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary-900/80 via-primary-900/60 to-primary-900/90 backdrop-blur-[1px]"></div>
        </motion.div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp}>
              <span className="inline-block py-1.5 px-4 rounded-full bg-secondary-500/20 border border-secondary-500/50 backdrop-blur-md text-secondary-100 text-sm font-semibold tracking-wide uppercase mb-6">
                #1 Trusted Real Estate Agency in Uganda
              </span>
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-bold font-heading text-white mb-6 tracking-tight leading-tight drop-shadow-lg">
              Find Your Place in <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary-400 to-secondary-200">The Pearl of Africa</span>
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-lg md:text-xl text-gray-200 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
              From luxury villas in Muyenga to investment land in Entebbe. Jinubify connects you with verified properties and trustworthy landlords across Kampala.
            </motion.p>
          </motion.div>
          
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8, delay: 0.4 }}
             className="w-full"
          >
            <SmartSearch />
          </motion.div>

          {/* Quick tags */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-8 flex flex-wrap justify-center gap-3 text-sm text-gray-300"
          >
            {['Apartments in Kololo', 'Land in Entebbe', 'Rentals in Najjera', 'Office Space'].map((tag, i) => (
                <span key={i} className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-secondary-500/50 cursor-pointer transition-colors">
                    {tag}
                </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white dark:bg-gray-950 border-b border-gray-100 dark:border-gray-800 relative z-20 -mt-10 rounded-t-[2.5rem] mx-4 shadow-[0_-20px_40px_-15px_rgba(0,0,0,0.1)]">
        <div className="container mx-auto px-4">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-4 gap-8 divide-y md:divide-y-0 md:divide-x divide-gray-100 dark:divide-gray-800"
          >
            {[
              { icon: Building, value: "500+", label: "Properties Sold" },
              { icon: Users, value: "2k+", label: "Happy Clients" },
              { icon: Shield, value: "100%", label: "Verified Titles" },
              { icon: Star, value: "15", label: "Years Experience" }
            ].map((stat, idx) => (
                <motion.div key={idx} variants={fadeInUp} className="flex flex-col items-center text-center p-4">
                    <div className="bg-primary-50 dark:bg-primary-900/20 p-3 rounded-full mb-4 text-primary-900 dark:text-primary-400">
                        <stat.icon size={24} />
                    </div>
                    <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{stat.value}</h3>
                    <p className="text-gray-500 dark:text-gray-400 font-medium">{stat.label}</p>
                </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-24 container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <span className="text-secondary-600 font-bold tracking-wider text-sm uppercase mb-2 block">Exclusive Listings</span>
            <h2 className="text-4xl font-bold font-heading text-gray-900 dark:text-white mb-3">Featured Properties</h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg max-w-xl">
              Discover our hand-picked selection of premium homes and investment opportunities in Kampala's most sought-after neighborhoods.
            </p>
          </motion.div>
          <Link to="/properties">
            <Button variant="outline" className="hidden sm:inline-flex items-center group border-primary-900 text-primary-900 hover:bg-primary-900 hover:text-white">
              View All Listings <ArrowRight size={20} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>

        <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
        >
          {featuredProperties.map((property, index) => (
            <motion.div key={property.id} variants={scaleIn}>
                <PropertyCard property={property} index={index} />
            </motion.div>
          ))}
        </motion.div>
        
        <div className="mt-12 text-center sm:hidden">
           <Link to="/properties" className="inline-flex items-center justify-center w-full px-6 py-3 bg-primary-900 rounded-lg text-white font-medium hover:bg-primary-800 transition-colors">
            View All Properties <ArrowRight size={16} className="ml-2" />
          </Link>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
           <motion.div 
             initial="hidden"
             whileInView="visible"
             viewport={{ once: true }}
             variants={fadeInUp}
             className="text-center max-w-3xl mx-auto mb-16"
           >
              <h2 className="text-3xl md:text-4xl font-bold font-heading text-gray-900 dark:text-white mb-4">Comprehensive Real Estate Services</h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg">We go beyond just buying and selling. We offer a full suite of services to ensure your real estate journey is seamless.</p>
           </motion.div>
           
           <motion.div 
             initial="hidden"
             whileInView="visible"
             viewport={{ once: true, margin: "-50px" }}
             variants={staggerContainer}
             className="grid grid-cols-1 md:grid-cols-3 gap-8"
           >
              {[
                { title: 'Property Management', icon: Building, desc: 'Stress-free management for landlords. We handle tenant vetting, rent collection, and maintenance.' },
                { title: 'Land Acquisition', icon: MapPin, desc: 'Secure verified land titles in developing areas. We conduct due diligence to protect your investment.' },
                { title: 'Diaspora Services', icon: TrendingUp, desc: 'Specialized support for Ugandans living abroad. Invest back home with transparency and confidence.' }
              ].map((service, idx) => (
                <motion.div 
                  key={idx}
                  variants={fadeInUp}
                  className="bg-white dark:bg-gray-950 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 hover:border-secondary-500/50 hover:shadow-lg transition-all"
                >
                  <div className="w-14 h-14 bg-primary-50 dark:bg-primary-900/20 rounded-xl flex items-center justify-center text-primary-900 dark:text-primary-400 mb-6">
                    <service.icon size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{service.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">{service.desc}</p>
                  <Link to="/services" className="text-primary-600 font-semibold hover:text-primary-700 inline-flex items-center">
                    Learn More <ArrowRight size={16} className="ml-1" />
                  </Link>
                </motion.div>
              ))}
           </motion.div>
        </div>
      </section>
      
      {/* Call to Action */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary-900">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          {/* Animated Glows */}
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.3, 0.2] }} 
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 right-0 -mr-20 -mt-20 w-[500px] h-[500px] rounded-full bg-secondary-600 opacity-20 blur-[100px]"
          />
          <motion.div 
            animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.3, 0.2] }} 
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[500px] h-[500px] rounded-full bg-blue-600 opacity-20 blur-[100px]"
          />
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
            >
                <h2 className="text-4xl md:text-5xl font-bold font-heading text-white mb-6">Invest in Uganda's Future Today</h2>
                <p className="text-primary-100 mb-10 max-w-2xl mx-auto text-lg leading-relaxed">
                  Whether you are looking for a family home in Kampala or agricultural land in the countryside, let our experts guide you to the perfect property.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Link to="/contact">
                    <Button size="lg" className="bg-secondary-500 hover:bg-secondary-600 text-white font-bold px-8 shadow-lg shadow-secondary-500/30">
                      Schedule a Consultation
                    </Button>
                  </Link>
                  <Link to="/properties">
                    <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-primary-900">
                      Browse Properties
                    </Button>
                  </Link>
                </div>
            </motion.div>
        </div>
      </section>
    </div>
  );
};