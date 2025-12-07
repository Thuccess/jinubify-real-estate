import React from 'react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Save, Lock, Bell, Globe } from 'lucide-react';

export const Settings: React.FC = () => {
  return (
    <div className="max-w-4xl space-y-8 animate-in fade-in">
       <div>
         <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Settings</h2>
         <p className="text-gray-500 text-sm">Manage system preferences and configurations.</p>
       </div>

       {/* General Settings */}
       <div className="bg-white dark:bg-gray-900 p-8 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm space-y-6">
          <div className="flex items-center gap-3 mb-2">
             <Globe className="text-primary-500" />
             <h3 className="text-lg font-bold text-gray-900 dark:text-white">General Information</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <Input label="Company Name" defaultValue="Jinubify Real Estate" />
             <Input label="Support Email" defaultValue="support@jinubify.ug" />
             <Input label="Contact Phone" defaultValue="+256 700 123 456" />
             <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Default Currency</label>
                <select className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900/50">
                    <option>UGX (Ugandan Shilling)</option>
                    <option>USD (US Dollar)</option>
                </select>
             </div>
          </div>
          <div className="flex justify-end">
              <Button>Save Changes</Button>
          </div>
       </div>

       {/* Security */}
       <div className="bg-white dark:bg-gray-900 p-8 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm space-y-6">
          <div className="flex items-center gap-3 mb-2">
             <Lock className="text-primary-500" />
             <h3 className="text-lg font-bold text-gray-900 dark:text-white">Security & Access</h3>
          </div>
          
          <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                  <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white">Maintenance Mode</h4>
                      <p className="text-sm text-gray-500">Disable access for non-admin users.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                  </label>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                  <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white">Public Registration</h4>
                      <p className="text-sm text-gray-500">Allow new users to create accounts.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                  </label>
              </div>
          </div>
       </div>

    </div>
  );
};