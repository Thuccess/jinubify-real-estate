import React from 'react';
import { PageHeader } from '../components/ui/PageHeader';

export const Terms: React.FC = () => {
  return (
    <div className="bg-white dark:bg-gray-950 min-h-screen">
      <PageHeader title="Terms of Service" backgroundImage="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=2070&auto=format&fit=crop" />
      <div className="container mx-auto px-4 py-16 max-w-4xl text-gray-600 dark:text-gray-300">
        <div className="prose dark:prose-invert max-w-none">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">1. Agreement to Terms</h2>
          <p className="mb-6">
            By accessing or using our website, you agree to be bound by these Terms of Service. If you disagree with any part of the terms, then you may not access the service.
          </p>
          
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">2. Intellectual Property</h2>
          <p className="mb-6">
            The Service and its original content, features, and functionality are and will remain the exclusive property of Jinubify Real Estate and its licensors.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">3. User Accounts</h2>
          <p className="mb-6">
            When you create an account with us, you must provide us information that is accurate, complete, and current at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account on our Service.
          </p>
          
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">4. Limitation of Liability</h2>
          <p className="mb-6">
            In no event shall Jinubify Real Estate, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages.
          </p>

          <p className="text-sm text-gray-500 mt-12">Last updated: March 1, 2024</p>
        </div>
      </div>
    </div>
  );
};