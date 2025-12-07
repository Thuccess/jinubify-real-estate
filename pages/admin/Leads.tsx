import React from 'react';
import { MOCK_LEADS } from '../../services/mockData';
import { Button } from '../../components/ui/Button';
import { MoreHorizontal, Phone, Mail, MessageSquare } from 'lucide-react';

export const Leads: React.FC = () => {
  return (
    <div className="space-y-6 animate-in fade-in">
       <div className="flex justify-between items-center">
         <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Lead Management</h2>
            <p className="text-gray-500 text-sm">Track inquiries and potential clients.</p>
         </div>
         <Button>Add New Lead</Button>
       </div>

       {/* Kanban / List Board */}
       <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden shadow-sm">
         <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 dark:bg-gray-800/50 text-xs uppercase text-gray-500 dark:text-gray-400 font-semibold">
                    <tr>
                        <th className="px-6 py-4">Client</th>
                        <th className="px-6 py-4">Interest</th>
                        <th className="px-6 py-4">Budget</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4">Date</th>
                        <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                    {MOCK_LEADS.map((lead) => (
                        <tr key={lead.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                            <td className="px-6 py-4">
                                <div>
                                    <p className="font-medium text-gray-900 dark:text-white">{lead.name}</p>
                                    <div className="flex gap-2 text-xs text-gray-500 mt-1">
                                        <span className="flex items-center gap-1"><Mail size={10} /> {lead.email}</span>
                                    </div>
                                </div>
                            </td>
                            <td className="px-6 py-4 text-gray-600 dark:text-gray-300">{lead.interest}</td>
                            <td className="px-6 py-4 font-medium">{lead.budget}</td>
                            <td className="px-6 py-4">
                                <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${
                                    lead.status === 'New' ? 'bg-blue-50 text-blue-700 border-blue-100 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-900' :
                                    lead.status === 'Closed' ? 'bg-green-50 text-green-700 border-green-100 dark:bg-green-900/30 dark:text-green-300 dark:border-green-900' :
                                    'bg-gray-100 text-gray-700 border-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700'
                                }`}>
                                    {lead.status}
                                </span>
                            </td>
                            <td className="px-6 py-4 text-gray-500">{lead.date}</td>
                            <td className="px-6 py-4 text-right">
                                <div className="flex items-center justify-end gap-2">
                                    <button className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg" title="Call">
                                        <Phone size={16} />
                                    </button>
                                    <button className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg" title="Email">
                                        <Mail size={16} />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
         </div>
       </div>
    </div>
  );
};