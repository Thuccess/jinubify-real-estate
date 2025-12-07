import React from 'react';
import { motion } from 'framer-motion';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <div className="bg-white dark:bg-gray-950 min-h-screen">
      <PageHeader 
        title="Contact Us" 
        subtitle="We'd love to hear from you. Visit our office in Kololo or send us a message."
        backgroundImage="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop" // Modern office exterior
      />
      
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Contact Info - Slide In Left */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h2 className="text-3xl font-bold font-heading text-gray-900 dark:text-white mb-6">Get in Touch</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-8 text-lg">
              Have questions about a property or need advice on investing in Uganda? Our team is ready to assist you.
            </p>

            <div className="space-y-6">
              {[
                  { icon: MapPin, title: "Head Office", desc: "Plot 45, Acacia Avenue, Kololo", desc2: "Kampala, Uganda" },
                  { icon: Phone, title: "Phone", desc: "+256 700 123 456", desc2: "+256 772 987 654" },
                  { icon: Mail, title: "Email", desc: "info@jinubify.ug", desc2: "sales@jinubify.ug" },
                  { icon: Clock, title: "Working Hours", desc: "Mon - Fri: 8:00 AM - 6:00 PM", desc2: "Sat: 9:00 AM - 2:00 PM" }
              ].map((item, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + (index * 0.1) }}
                    className="flex items-start"
                  >
                    <div className="bg-primary-50 dark:bg-primary-900/20 p-3 rounded-lg text-primary-900 dark:text-primary-400 mr-4">
                      <item.icon size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 dark:text-white">{item.title}</h3>
                      <p className="text-gray-600 dark:text-gray-400">{item.desc}<br/>{item.desc2}</p>
                    </div>
                  </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Contact Form - Slide In Right */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800"
          >
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Send us a Message</h3>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input placeholder="First Name" />
                <Input placeholder="Last Name" />
              </div>
              <Input type="email" placeholder="Email Address" />
              <Input placeholder="Phone Number" />
              <Input placeholder="Subject" />
              <div>
                <textarea 
                  className="w-full px-4 py-3 rounded-lg border bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all h-32 resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>
              <Button type="submit" className="w-full bg-primary-900 hover:bg-primary-800">
                Send Message
              </Button>
            </form>
          </motion.div>

        </div>

        {/* Map Section */}
        <motion.div 
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
           className="mt-16 h-80 bg-gray-100 dark:bg-gray-800 rounded-2xl overflow-hidden relative"
        >
           <img 
            src="https://maps.googleapis.com/maps/api/staticmap?center=0.333,32.585&zoom=14&size=1200x400&key=YOUR_API_KEY_PLACEHOLDER" 
            alt="Map of Kololo, Kampala" 
            className="w-full h-full object-cover opacity-80"
            onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop';
            }}
           />
           <div className="absolute inset-0 flex items-center justify-center bg-black/10">
              <Button variant="outline" className="bg-white/90 backdrop-blur-sm text-gray-900">
                 View on Google Maps
              </Button>
           </div>
        </motion.div>
      </div>
    </div>
  );
};