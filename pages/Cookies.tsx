import React from 'react';
import { PageHeader } from '../components/ui/PageHeader';

export const Cookies: React.FC = () => {
  return (
    <div className="bg-white dark:bg-gray-950 min-h-screen">
      <PageHeader title="Cookie Policy" backgroundImage="https://images.unsplash.com/photo-1481437156560-3205f6a55735?q=80&w=2095&auto=format&fit=crop" />
      <div className="container mx-auto px-4 py-16 max-w-4xl text-gray-600 dark:text-gray-300">
        <div className="prose dark:prose-invert max-w-none">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">1. What Are Cookies</h2>
          <p className="mb-6">
            As is common practice with almost all professional websites this site uses cookies, which are tiny files that are downloaded to your computer, to improve your experience.
          </p>
          
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">2. How We Use Cookies</h2>
          <p className="mb-6">
            We use cookies for a variety of reasons detailed below. Unfortunately in most cases there are no industry standard options for disabling cookies without completely disabling the functionality and features they add to this site.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">3. Disabling Cookies</h2>
          <p className="mb-6">
            You can prevent the setting of cookies by adjusting the settings on your browser (see your browser Help for how to do this). Be aware that disabling cookies will affect the functionality of this and many other websites that you visit.
          </p>
          
          <p className="text-sm text-gray-500 mt-12">Last updated: March 1, 2024</p>
        </div>
      </div>
    </div>
  );
};