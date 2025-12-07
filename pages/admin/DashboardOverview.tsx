import React from 'react';
import { 
  BarChart, Users, Building, DollarSign, 
  ArrowUpRight, ArrowDownRight, Clock
} from 'lucide-react';
import { MOCK_LOGS, MOCK_TRANSACTIONS } from '../../services/mockData';
import { AccessGuard } from '../../components/auth/AccessGuard';

export const DashboardOverview: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
            { label: 'Total Revenue', value: 'UGX 4.2B', icon: DollarSign, color: 'text-green-600', bg: 'bg-green-50 dark:bg-green-900/20', trend: '+12%', trendUp: true },
            { label: 'Total Users', value: '1,240', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-900/20', trend: '+5%', trendUp: true },
            { label: 'Properties', value: '142', icon: Building, color: 'text-indigo-600', bg: 'bg-indigo-50 dark:bg-indigo-900/20', trend: '+8%', trendUp: true },
            { label: 'Pending Leads', value: '38', icon: Clock, color: 'text-orange-600', bg: 'bg-orange-50 dark:bg-orange-900/20', trend: '-2%', trendUp: false }
        ].map((stat, i) => (
            <div key={i} className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{stat.label}</p>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stat.value}</h3>
                    </div>
                    <div className={`p-2.5 rounded-lg ${stat.bg} ${stat.color}`}>
                        <stat.icon size={20} />
                    </div>
                </div>
                <div className="flex items-center text-sm">
                    <span className={`${stat.trendUp ? 'text-green-500 bg-green-50 dark:bg-green-900/20' : 'text-red-500 bg-red-50 dark:bg-red-900/20'} font-medium flex items-center px-1.5 py-0.5 rounded`}>
                        {stat.trendUp ? <ArrowUpRight size={14} className="mr-1" /> : <ArrowDownRight size={14} className="mr-1" />} 
                        {stat.trend}
                    </span>
                    <span className="text-gray-400 ml-2">vs last month</span>
                </div>
            </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Recent Transactions */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 p-6">
           <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-lg text-gray-900 dark:text-white">Recent Transactions</h3>
              <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">View All</button>
           </div>
           <div className="overflow-x-auto">
             <table className="w-full text-sm text-left">
                <thead className="text-xs text-gray-500 uppercase bg-gray-50 dark:bg-gray-800/50">
                    <tr>
                        <th className="px-4 py-3 rounded-l-lg">Property</th>
                        <th className="px-4 py-3">Client</th>
                        <th className="px-4 py-3">Amount</th>
                        <th className="px-4 py-3">Date</th>
                        <th className="px-4 py-3 rounded-r-lg">Status</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                    {MOCK_TRANSACTIONS.map((tx) => (
                        <tr key={tx.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                            <td className="px-4 py-3 font-medium text-gray-900 dark:text-white truncate max-w-[150px]">{tx.property}</td>
                            <td className="px-4 py-3 text-gray-600 dark:text-gray-400">{tx.client}</td>
                            <td className="px-4 py-3 text-gray-900 dark:text-white font-medium">{tx.amount}</td>
                            <td className="px-4 py-3 text-gray-500">{tx.date}</td>
                            <td className="px-4 py-3">
                                <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                    tx.status === 'Paid' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                                    tx.status === 'Pending' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
                                    'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                                }`}>
                                    {tx.status}
                                </span>
                            </td>
                        </tr>
                    ))}
                </tbody>
             </table>
           </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 p-6">
           <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-lg text-gray-900 dark:text-white">Recent Activity</h3>
           </div>
           <div className="space-y-6">
              {MOCK_LOGS.map((log) => (
                  <div key={log.id} className="relative pl-6 border-l border-gray-200 dark:border-gray-700">
                      <div className="absolute -left-1.5 top-0 w-3 h-3 bg-primary-500 rounded-full border-2 border-white dark:border-gray-900"></div>
                      <div className="flex flex-col">
                          <span className="text-sm font-semibold text-gray-900 dark:text-white">{log.action}</span>
                          <span className="text-xs text-gray-500 mb-1">{log.time} by {log.user}</span>
                          <p className="text-xs text-gray-600 dark:text-gray-400">{log.details}</p>
                      </div>
                  </div>
              ))}
           </div>
        </div>

      </div>
    </div>
  );
};