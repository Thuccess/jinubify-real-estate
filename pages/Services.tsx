import React from 'react';
import { motion, Variants } from 'framer-motion';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import { Building, Map, Key, Briefcase, Hammer, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

const cardVariant: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const containerVariant: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

export const Services: React.FC = () => {
  const services = [
    {
      icon: Key,
      title: "Property Sales & Rentals",
      desc: "Whether you are looking to buy a family home in Munyonyo or rent an apartment in Naguru, we have a vast portfolio of verified listings.",
      features: ["Verified Land Titles", "Negotiation Support", "Legal Documentation"]
    },
    {
      icon: Building,
      title: "Property Management",
      desc: "We take the headache out of being a landlord. Our team handles everything from tenant sourcing to maintenance and rent collection.",
      features: ["Tenant Vetting", "Rent Collection", "Maintenance & Repairs"]
    },
    {
      icon: Globe,
      title: "Diaspora Investment Support",
      desc: "Living abroad? We provide a trusted bridge for Ugandans in the diaspora to invest securely back home without fear of fraud.",
      features: ["Virtual Tours", "Progress Reports", "Secure Transactions"]
    },
    {
      icon: Map,
      title: "Land Acquisition & Surveying",
      desc: "Investing in land requires diligence. We help you identify prime land, verify ownership, and conduct professional topographic surveys.",
      features: ["Title Search", "Boundary Opening", "Land Valuation"]
    },
    {
      icon: Hammer,
      title: "Construction Project Management",
      desc: "From architectural plans to finishing touches, we oversee your construction projects to ensure quality and timely delivery.",
      features: ["Contractor Supervision", "Cost Management", "Site Updates"]
    },
    {
      icon: Briefcase,
      title: "Commercial Real Estate",
      desc: "Find the perfect office space, warehouse, or retail location for your business in Kampala's prime commercial districts.",
      features: ["Office Leasing", "Warehouse Sales", "Investment Analysis"]
    }
  ];

  return (
    <div className="bg-white dark:bg-gray-950 min-h-screen">
      <PageHeader 
        title="Our Services" 
        subtitle="Comprehensive real estate solutions tailored to the Ugandan market."
        backgroundImage="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop" // Professional planning/consulting
      />
      
      <div className="container mx-auto px-4 py-16">
        <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={containerVariant}
        >
          {services.map((service, index) => (
            <motion.div 
              key={index}
              variants={cardVariant}
              className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-8 border border-gray-100 dark:border-gray-800 hover:shadow-lg hover:border-primary-200 transition-all group"
            >
              <div className="w-14 h-14 bg-white dark:bg-gray-800 rounded-xl flex items-center justify-center shadow-sm text-primary-900 dark:text-primary-400 mb-6 group-hover:bg-primary-900 group-hover:text-white transition-colors">
                <service.icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{service.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                {service.desc}
              </p>
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                    <div className="w-1.5 h-1.5 rounded-full bg-secondary-500 mr-2"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div 
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
           className="mt-24 bg-primary-900 rounded-3xl p-12 text-center text-white relative overflow-hidden"
        >
           <div className="relative z-10">
             <h2 className="text-3xl font-bold font-heading mb-4">Ready to work with us?</h2>
             <p className="text-primary-100 max-w-2xl mx-auto mb-8 text-lg">
               Contact us today for a free consultation. Whether you are buying, selling, or building, we have the expertise to help.
             </p>
             <Link to="/contact">
               <Button size="lg" className="bg-secondary-500 hover:bg-secondary-600 text-white border-none">
                 Get in Touch
               </Button>
             </Link>
           </div>
           {/* Decorative circles */}
           <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute top-0 left-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-x-1/2 -translate-y-1/2 border border-white/10"></motion.div>
           <div className="absolute bottom-0 right-0 w-64 h-64 bg-secondary-500 opacity-10 rounded-full translate-x-1/2 translate-y-1/2"></div>
        </motion.div>
      </div>
    </div>
  );
};