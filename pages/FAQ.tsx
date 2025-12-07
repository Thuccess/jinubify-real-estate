import React from 'react';
import { motion } from 'framer-motion';
import { PageHeader } from '../components/ui/PageHeader';
import { ChevronDown, ChevronUp } from 'lucide-react';

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  const faqs = [
    {
      question: "Can foreigners own land in Uganda?",
      answer: "Yes, foreigners can own land in Uganda, but only under a Leasehold tenure system, usually for 49 or 99 years. Only Ugandan citizens can hold Mailo or Freehold land titles. We can help you navigate the legal process to secure a long-term lease."
    },
    {
      question: "What is the difference between Mailo Land and Freehold?",
      answer: "Mailo Land is a unique tenure system in Buganda region involving perpetual ownership but often with tenants (Bibanja holders). Freehold implies complete ownership without time limit. We always recommend conducting a thorough search to understand the tenure of any property you wish to buy."
    },
    {
      question: "How do you verify land titles?",
      answer: "We conduct a comprehensive search at the Ministry of Lands to confirm ownership, check for encumbrances (mortgages, caveats), and verify the history of the title. We also visit the site to resolve any boundary disputes."
    },
    {
      question: "Do you help with mortgage financing?",
      answer: "While we do not provide loans directly, we have partnerships with major banks in Uganda (like Stanbic, Centenary, Housing Finance) and can guide you on the requirements to secure a mortgage."
    },
    {
      question: "I live abroad. How can I manage my property in Kampala?",
      answer: "We offer full property management services for diaspora clients. We handle tenant sourcing, rent collection, repairs, and provide you with monthly financial reports and photos, so you don't have to rely on relatives."
    },
    {
      question: "What are the taxes involved in buying property?",
      answer: "Buyers typically pay for Stamp Duty (usually 1-1.5% of value), registration fees, and legal fees. Sellers may be liable for capital gains tax if it's a business transaction. We advise consulting a tax expert for specific calculations."
    }
  ];

  return (
    <div className="bg-white dark:bg-gray-950 min-h-screen">
      <PageHeader 
        title="Frequently Asked Questions" 
        subtitle="Answers to common questions about buying, selling, and renting real estate in Uganda."
        backgroundImage="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2070&auto=format&fit=crop"
      />
      
      <div className="container mx-auto px-4 py-16 max-w-3xl">
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden bg-white dark:bg-gray-900"
            >
              <button 
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="flex items-center justify-between w-full p-6 text-left"
              >
                <span className="font-bold text-gray-900 dark:text-white text-lg">{faq.question}</span>
                {openIndex === index ? <ChevronUp className="text-secondary-500" /> : <ChevronDown className="text-gray-400" />}
              </button>
              
              <motion.div 
                initial={false}
                animate={{ height: openIndex === index ? 'auto' : 0, opacity: openIndex === index ? 1 : 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="p-6 pt-0 text-gray-600 dark:text-gray-300 leading-relaxed border-t border-gray-100 dark:border-gray-800">
                  {faq.answer}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};