import React from 'react';
import { PageHeader } from '../components/ui/PageHeader';

export const Privacy: React.FC = () => {
  return (
    <div className="bg-white dark:bg-gray-950 min-h-screen">
      <PageHeader title="Privacy Policy" backgroundImage="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop" />
      <div className="container mx-auto px-4 py-16 max-w-4xl text-gray-600 dark:text-gray-300">
        <div className="prose dark:prose-invert max-w-none">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">1. Introduction</h2>
          <p className="mb-6">
            At Jinubify Real Estate, we respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website and tell you about your privacy rights and how the law protects you.
          </p>
          
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">2. The Data We Collect</h2>
          <p className="mb-6">
            We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows: Identity Data, Contact Data, Financial Data, and Technical Data.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">3. How We Use Your Data</h2>
          <p className="mb-6">
            We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>Where we need to perform the contract we are about to enter into or have entered into with you.</li>
              <li>Where it is necessary for our legitimate interests (or those of a third party) and your interests and fundamental rights do not override those interests.</li>
            </ul>
          </p>
          
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">4. Data Security</h2>
          <p className="mb-6">
            We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorized way, altered or disclosed.
          </p>

          <p className="text-sm text-gray-500 mt-12">Last updated: March 1, 2024</p>
        </div>
      </div>
    </div>
  );
};