import React from 'react';
import { MOCK_TRANSACTIONS } from '../../services/mockData';
import { Button } from '../../components/ui/Button';
import { Download, Filter, DollarSign } from 'lucide-react';

export const Finance: React.FC = () => {
  return (
    <div className="space-y-6 animate-in fade-in">
       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
         <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Financial Overview</h2>
            <p className="text-gray-500 text-sm">Track rent payments, commissions, and expenses.</p>
         </div>
         <div className="flex gap-2">
             <Button variant="outline" className="flex items-center gap-2"><Filter size={16}/> Filter</Button>
             <Button variant="outline" className="flex items-center gap-2"><Download size={16}/> Export CSV</Button>
         </div>
       </div>

       {/* Summary Cards */}
       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm">
             <p className="text-sm text-gray-500 mb-1">Total Revenue (Month)</p>
             <h3 className="text-2xl font-bold text-gray-900 dark:text-white">UGX 45.2M</h3>
          </div>
          <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm">
             <p className="text-sm text-gray-500 mb-1">Pending Payments</p>
             <h3 className="text-2xl font-bold text-orange-600">UGX 8.5M</h3>
          </div>
          <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm">
             <p className="text-sm text-gray-500 mb-1">Commissions Earned</p>
             <h3 className="text-2xl font-bold text-green-600">UGX 12.1M</h3>
          </div>
       </div>

       {/* Transaction List */}
       <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden shadow-sm">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-800">
             <h3 className="font-bold text-gray-900 dark:text-white">Recent Transactions</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 dark:bg-gray-800/50 text-xs uppercase text-gray-500 dark:text-gray-400 font-semibold">
                    <tr>
                        <th className="px-6 py-4">Transaction ID</th>
                        <th className="px-6 py-4">Property</th>
                        <th className="px-6 py-4">Client</th>
                        <th className="px-6 py-4">Type</th>
                        <th className="px-6 py-4">Amount</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4">Date</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                    {MOCK_TRANSACTIONS.map((tx) => (
                        <tr key={tx.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                            <td className="px-6 py-4 font-mono text-gray-500 text-xs">#{tx.id.toUpperCase()}</td>
                            <td className="px-6 py-4 font-medium text-gray-900 dark:text-white truncate max-w-[200px]">{tx.property}</td>
                            <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{tx.client}</td>
                            <td className="px-6 py-4">{tx.type}</td>
                            <td className="px-6 py-4 font-bold">{tx.amount}</td>
                            <td className="px-6 py-4">
                                <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                                    tx.status === 'Paid' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                                    tx.status === 'Pending' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
                                    'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                                }`}>
                                    {tx.status}
                                </span>
                            </td>
                            <td className="px-6 py-4 text-gray-500">{tx.date}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
          </div>
       </div>
    </div>
  );
};