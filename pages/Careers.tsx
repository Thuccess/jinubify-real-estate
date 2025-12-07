import React from 'react';
import { motion } from 'framer-motion';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import { Briefcase, ArrowRight } from 'lucide-react';

export const Careers: React.FC = () => {
  const positions = [
    { title: "Senior Sales Agent", department: "Sales", location: "Kololo HQ", type: "Full-time" },
    { title: "Property Manager", department: "Operations", location: "Kampala", type: "Full-time" },
    { title: "Digital Marketing Specialist", department: "Marketing", location: "Hybrid", type: "Full-time" },
  ];

  return (
    <div className="bg-white dark:bg-gray-950 min-h-screen">
      <PageHeader 
        title="Join Our Team" 
        subtitle="Build a career with Uganda's premier real estate agency."
        backgroundImage="https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2070&auto=format&fit=crop" // Professional office
      />
      
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold font-heading text-gray-900 dark:text-white mb-4">Open Positions</h2>
            <p className="text-gray-500 dark:text-gray-400">We are always looking for driven individuals to join our growing family.</p>
          </div>

          <div className="space-y-4">
            {positions.map((job, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-secondary-500 dark:hover:border-secondary-500 transition-colors shadow-sm hover:shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
              >
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-secondary-600 transition-colors">{job.title}</h3>
                  <div className="flex items-center gap-4 mt-2 text-sm text-gray-500 dark:text-gray-400">
                    <span className="flex items-center gap-1"><Briefcase size={14} /> {job.department}</span>
                    <span>•</span>
                    <span>{job.location}</span>
                    <span>•</span>
                    <span>{job.type}</span>
                  </div>
                </div>
                <Button variant="outline" className="shrink-0 group-hover:bg-primary-50 dark:group-hover:bg-primary-900/10">
                  Apply Now <ArrowRight size={16} className="ml-2" />
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};