import React from 'react';
import { motion } from 'framer-motion';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import { Download, ExternalLink } from 'lucide-react';

export const Press: React.FC = () => {
  return (
    <div className="bg-white dark:bg-gray-950 min-h-screen">
      <PageHeader 
        title="Press Room" 
        subtitle="Latest news, media resources, and brand assets."
        backgroundImage="https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=2070&auto=format&fit=crop"
      />
      
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          <div className="md:col-span-2 space-y-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Recent Coverage</h2>
            {[1, 2, 3].map((item) => (
              <motion.div 
                key={item}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="p-6 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800"
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="text-sm text-gray-500">TechCrunch • Feb 28, 2024</span>
                  <ExternalLink size={16} className="text-gray-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Jinubify revolutionizes property search with new AI engine</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Jinubify's latest update introduces a generative AI search capability that understands natural language queries...
                </p>
              </motion.div>
            ))}
          </div>

          <div className="space-y-8">
            <div className="p-6 bg-primary-50 dark:bg-primary-900/10 rounded-xl border border-primary-100 dark:border-primary-900/20">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Media Kit</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-6">
                Download our official logos, executive bios, and high-resolution product screenshots.
              </p>
              <Button className="w-full">
                <Download size={16} className="mr-2" /> Download Assets
              </Button>
            </div>

            <div className="p-6 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Press Contact</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">For media inquiries, please contact:</p>
              <a href="mailto:press@jinubify.com" className="text-primary-600 font-medium hover:underline">press@jinubify.com</a>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};