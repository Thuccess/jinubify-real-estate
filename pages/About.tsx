import React from 'react';
import { motion, Variants } from 'framer-motion';
import { PageHeader } from '../components/ui/PageHeader';
import { Users, Target, Award, CheckCircle } from 'lucide-react';

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

export const About: React.FC = () => {
  return (
    <div className="bg-white dark:bg-gray-950 min-h-screen">
      <PageHeader 
        title="Who We Are" 
        subtitle="Leading the way in professional, transparent real estate services in Uganda."
        backgroundImage="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2070&auto=format&fit=crop"
      />
      
      <div className="container mx-auto px-4 py-16">
        {/* Story Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl font-bold font-heading text-gray-900 dark:text-white mb-6">Our Story</h2>
            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-6">
              Founded in 2010, Jinubify Real Estate began with a simple mission: to bring transparency and professionalism to the Kampala real estate market. We recognized the challenges many faced—from unclear land titles to unprofessional agents—and set out to build a company grounded in integrity.
            </p>
            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-6">
              Today, we are proud to be one of Uganda's most trusted agencies, serving locally based clients and the Ugandan diaspora. We specialize in verified property sales, rental management, and investment consultancy in Kampala and Entebbe.
            </p>
            <div className="flex flex-col gap-3">
               {[
                 "Registered & Licensed Company", 
                 "15+ Years of Market Experience", 
                 "Diaspora-Friendly Services"
               ].map((item, idx) => (
                 <motion.div 
                    key={idx} 
                    initial={{ opacity: 0, x: -10 }} 
                    whileInView={{ opacity: 1, x: 0 }} 
                    transition={{ delay: 0.5 + (idx * 0.1) }}
                    className="flex items-center text-gray-700 dark:text-gray-200 font-medium"
                 >
                    <CheckCircle className="text-secondary-500 mr-3" size={20} /> {item}
                 </motion.div>
               ))}
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop" 
              alt="Our Team Meeting" 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </motion.div>
        </div>

        {/* Values */}
        <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24"
        >
          {[
            { icon: Users, title: "Client First", desc: "We listen to your unique needs, whether you want a quiet home in Naguru or a busy commercial plot in downtown." },
            { icon: Target, title: "Transparency", desc: "No hidden fees, no ambiguous titles. We conduct thorough due diligence on every property we list." },
            { icon: Award, title: "Excellence", desc: "Our team of certified agents delivers premium service, from property viewing to final signature." }
          ].map((item, index) => (
            <motion.div 
              key={index}
              variants={fadeInUp}
              className="bg-gray-50 dark:bg-gray-900 p-8 rounded-2xl text-center border border-gray-100 dark:border-gray-800 hover:border-primary-200 transition-colors hover:shadow-lg"
            >
              <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center mx-auto mb-6 text-primary-900 dark:text-primary-400">
                <item.icon size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{item.title}</h3>
              <p className="text-gray-500 dark:text-gray-400">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Team Section */}
        <div className="text-center mb-16">
            <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-secondary-600 font-bold uppercase tracking-wider text-sm mb-2 block">Our Experts</motion.span>
            <motion.h2 initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} className="text-3xl font-bold font-heading text-gray-900 dark:text-white mb-12">Meet the Team</motion.h2>
            
            <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={staggerContainer}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
            >
               {[
                  { name: "James Kato", role: "Managing Director", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop" },
                  { name: "Grace Nanteza", role: "Head of Sales", img: "https://images.unsplash.com/photo-1573496359-0933ca75018d?q=80&w=400&auto=format&fit=crop" },
                  { name: "Robert Musisi", role: "Senior Agent", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&auto=format&fit=crop" },
                  { name: "Sarah Akello", role: "Property Manager", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&auto=format&fit=crop" }
               ].map((member, idx) => (
                  <motion.div 
                    key={idx}
                    variants={fadeInUp}
                    className="group"
                  >
                     <div className="relative overflow-hidden rounded-xl mb-4 aspect-[3/4]">
                        <img src={member.img} alt={member.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-6">
                           <div className="flex gap-3 text-white">
                              {/* Social icons placeholder */}
                           </div>
                        </div>
                     </div>
                     <h3 className="text-lg font-bold text-gray-900 dark:text-white">{member.name}</h3>
                     <p className="text-primary-600 font-medium text-sm">{member.role}</p>
                  </motion.div>
               ))}
            </motion.div>
        </div>
      </div>
    </div>
  );
};