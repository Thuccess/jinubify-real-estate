import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { Button } from '../components/ui/Button';
import { AccessGuard } from '../components/auth/AccessGuard';
import { ROLES, getRoleBadgeColor } from '../config/permissions';
import { MOCK_USERS } from '../services/mockData';
import { User, Role } from '../types';
import { 
  BarChart, Users, Building, DollarSign, 
  MoreHorizontal, ArrowUpRight, Search, 
  Shield, CheckCircle, XCircle, LayoutDashboard,
  Settings, FileText, Trash2, Edit
} from 'lucide-react';

export const Admin: React.FC = () => {
  const { user } = useStore();
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'properties' | 'settings'>('overview');
  
  // Local state for User Management (Simulating DB operations)
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const handleRoleChange = (userId: string, newRole: Role) => {
    setUsers(users.map(u => u.id === userId ? { ...u, role: newRole } : u));
    setEditingUser(null);
  };

  const deleteUser = (userId: string) => {
    if (confirm('Are you sure you want to remove this user? This action cannot be undone.')) {
      setUsers(users.filter(u => u.id !== userId));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 pb-20">
      
      {/* Header */}
      <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 sticky top-20 z-30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between py-6 gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Shield className="text-secondary-500" />
                Admin Portal
              </h1>
              <p className="text-gray-500 dark:text-gray-400 mt-1">
                Welcome back, {user?.name}. You are logged in as <span className="capitalize font-semibold text-primary-600">{user?.role.replace('_', ' ')}</span>.
              </p>
            </div>
            
            <div className="flex gap-3">
               <AccessGuard permission="export_data" showRestrictedBadge>
                  <Button variant="outline">Export Reports</Button>
               </AccessGuard>
               <AccessGuard permission="edit_all_properties">
                  <Button>+ New Property</Button>
               </AccessGuard>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex space-x-1 overflow-x-auto pb-1">
             <button 
               onClick={() => setActiveTab('overview')}
               className={`px-4 py-2.5 text-sm font-medium rounded-t-lg border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap ${activeTab === 'overview' ? 'border-primary-600 text-primary-600 bg-primary-50 dark:bg-primary-900/10' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
             >
               <LayoutDashboard size={16} /> Overview
             </button>
             
             <button 
               onClick={() => setActiveTab('properties')}
               className={`px-4 py-2.5 text-sm font-medium rounded-t-lg border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap ${activeTab === 'properties' ? 'border-primary-600 text-primary-600 bg-primary-50 dark:bg-primary-900/10' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
             >
               <Building size={16} /> Properties
             </button>

             <AccessGuard permission="manage_users">
                <button 
                  onClick={() => setActiveTab('users')}
                  className={`px-4 py-2.5 text-sm font-medium rounded-t-lg border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap ${activeTab === 'users' ? 'border-primary-600 text-primary-600 bg-primary-50 dark:bg-primary-900/10' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
                >
                  <Users size={16} /> User Management
                </button>
             </AccessGuard>

             <AccessGuard permission="manage_settings">
                <button 
                  onClick={() => setActiveTab('settings')}
                  className={`px-4 py-2.5 text-sm font-medium rounded-t-lg border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap ${activeTab === 'settings' ? 'border-primary-600 text-primary-600 bg-primary-50 dark:bg-primary-900/10' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
                >
                  <Settings size={16} /> Settings
                </button>
             </AccessGuard>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
             {/* Stats Widgets - Conditional visibility */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <AccessGuard permission="view_analytics" fallback={
                    <div className="col-span-full p-8 bg-white dark:bg-gray-900 rounded-2xl text-center border border-dashed border-gray-300">
                        <p className="text-gray-500">You do not have permission to view high-level analytics.</p>
                    </div>
                }>
                    {[
                        { label: 'Total Revenue', value: '$1.2M', icon: DollarSign, color: 'text-green-600', bg: 'bg-green-50 dark:bg-green-900/20', trend: '+12%' },
                        { label: 'Total Users', value: users.length.toString(), icon: Users, color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-900/20', trend: '+5%' },
                        { label: 'Properties', value: '142', icon: Building, color: 'text-indigo-600', bg: 'bg-indigo-50 dark:bg-indigo-900/20', trend: '+8%' },
                        { label: 'Active Visits', value: '45.2k', icon: BarChart, color: 'text-orange-600', bg: 'bg-orange-50 dark:bg-orange-900/20', trend: '+24%' }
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
                                <span className="text-green-500 font-medium flex items-center bg-green-50 dark:bg-green-900/20 px-1.5 py-0.5 rounded">
                                    <ArrowUpRight size={14} className="mr-1" /> {stat.trend}
                                </span>
                                <span className="text-gray-400 ml-2">vs last month</span>
                            </div>
                        </div>
                    ))}
                </AccessGuard>
            </div>

            {/* Recent Activity Log - Available to all admins/agents but limited content */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 p-6">
                <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-4">System Activity</h3>
                <div className="space-y-4">
                    {[
                        { action: 'User Login', user: 'James Kato', time: '2 mins ago', role: 'Super Admin' },
                        { action: 'Property Updated', user: 'Grace Nanteza', time: '1 hour ago', role: 'Admin' },
                        { action: 'New Lead Generated', user: 'System', time: '3 hours ago', role: 'Bot' },
                    ].map((log, idx) => (
                        <div key={idx} className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-800 last:border-0">
                             <div className="flex items-center gap-3">
                                 <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-500">
                                     <FileText size={14} />
                                 </div>
                                 <div>
                                     <p className="text-sm font-medium text-gray-900 dark:text-white">{log.action}</p>
                                     <p className="text-xs text-gray-500">by {log.user}</p>
                                 </div>
                             </div>
                             <div className="text-right">
                                 <span className="text-xs text-gray-400 block">{log.time}</span>
                                 <span className="text-[10px] uppercase tracking-wider text-gray-500 bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded">{log.role}</span>
                             </div>
                        </div>
                    ))}
                </div>
            </div>
          </div>
        )}

        {/* USERS TAB - PROTECTED */}
        {activeTab === 'users' && (
           <AccessGuard permission="manage_users">
              <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden animate-in fade-in">
                  <div className="px-6 py-5 border-b border-gray-200 dark:border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <h3 className="font-bold text-lg text-gray-900 dark:text-white">User Management</h3>
                        <p className="text-sm text-gray-500">Manage access and permissions for the platform.</p>
                      </div>
                      <div className="relative">
                          <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                          <input 
                              type="text" 
                              placeholder="Search users..." 
                              className="pl-9 pr-4 py-2 bg-gray-50 dark:bg-gray-800 border-none rounded-lg text-sm focus:ring-2 focus:ring-primary-500 w-full sm:w-64"
                          />
                      </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-gray-50 dark:bg-gray-800/50 text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">
                        <tr>
                            <th className="px-6 py-4 font-semibold">User</th>
                            <th className="px-6 py-4 font-semibold">Role</th>
                            <th className="px-6 py-4 font-semibold">Status</th>
                            <th className="px-6 py-4 font-semibold">Last Active</th>
                            <th className="px-6 py-4 font-semibold text-right">Actions</th>
                        </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 dark:divide-gray-800 text-sm">
                        {users.map((u) => (
                            <tr key={u.id} className="group hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <img src={u.avatar} alt={u.name} className="w-10 h-10 rounded-full object-cover" />
                                        <div>
                                            <p className="font-medium text-gray-900 dark:text-white">{u.name}</p>
                                            <p className="text-gray-500 text-xs">{u.email}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    {editingUser?.id === u.id ? (
                                        <select 
                                            value={u.role}
                                            onChange={(e) => handleRoleChange(u.id, e.target.value as Role)}
                                            className="bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-md text-xs py-1 px-2 focus:ring-2 focus:ring-primary-500"
                                        >
                                            {Object.entries(ROLES).map(([key, val]) => (
                                                <option key={key} value={val}>{val.replace('_', ' ').toUpperCase()}</option>
                                            ))}
                                        </select>
                                    ) : (
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium uppercase tracking-wide border ${getRoleBadgeColor(u.role)}`}>
                                            {u.role.replace('_', ' ')}
                                        </span>
                                    )}
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex items-center gap-1.5 ${u.status === 'active' ? 'text-green-600' : 'text-red-500'}`}>
                                        {u.status === 'active' ? <CheckCircle size={14} /> : <XCircle size={14} />}
                                        <span className="capitalize">{u.status || 'Active'}</span>
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-gray-500">{u.lastActive}</td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        {editingUser?.id === u.id ? (
                                            <Button size="sm" variant="ghost" onClick={() => setEditingUser(null)}>Cancel</Button>
                                        ) : (
                                            <>
                                                <AccessGuard permission="manage_roles">
                                                    <button onClick={() => setEditingUser(u)} className="p-1.5 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded text-blue-600 transition-colors" title="Edit Role">
                                                        <Edit size={16} />
                                                    </button>
                                                </AccessGuard>
                                                <AccessGuard permission="manage_users">
                                                    {user?.id !== u.id && ( // Prevent deleting self
                                                        <button onClick={() => deleteUser(u.id)} className="p-1.5 hover:bg-red-100 dark:hover:bg-red-900/30 rounded text-red-600 transition-colors" title="Delete User">
                                                            <Trash2 size={16} />
                                                        </button>
                                                    )}
                                                </AccessGuard>
                                            </>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                  </div>
              </div>
           </AccessGuard>
        )}
        
        {/* SETTINGS TAB */}
        {activeTab === 'settings' && (
            <AccessGuard permission="manage_settings">
                 <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in">
                    <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800">
                        <h3 className="text-xl font-bold mb-6">System Configuration</h3>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
                                <div>
                                    <h4 className="font-semibold">Maintenance Mode</h4>
                                    <p className="text-sm text-gray-500">Disable access for all non-admin users.</p>
                                </div>
                                <div className="relative inline-block w-12 h-6 transition duration-200 ease-in-out bg-gray-200 rounded-full cursor-pointer">
                                    <span className="absolute left-0 inline-block w-6 h-6 bg-white border-2 border-gray-200 rounded-full shadow transform translate-x-0 transition-transform"></span>
                                </div>
                            </div>
                             <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
                                <div>
                                    <h4 className="font-semibold">Public Registration</h4>
                                    <p className="text-sm text-gray-500">Allow new users to sign up.</p>
                                </div>
                                <div className="relative inline-block w-12 h-6 transition duration-200 ease-in-out bg-green-500 rounded-full cursor-pointer">
                                    <span className="absolute left-0 inline-block w-6 h-6 bg-white border-2 border-green-500 rounded-full shadow transform translate-x-6 transition-transform"></span>
                                </div>
                            </div>
                        </div>
                    </div>
                 </div>
            </AccessGuard>
        )}

        {/* PROPERTIES TAB (Placeholder) */}
        {activeTab === 'properties' && (
             <div className="bg-white dark:bg-gray-900 p-12 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 text-center animate-in fade-in">
                <Building size={48} className="mx-auto text-gray-300 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Property Management</h3>
                <p className="text-gray-500 mb-6">Admins and Managers can moderate listings here.</p>
                <AccessGuard permission="edit_all_properties" showRestrictedBadge>
                     <Button>Manage Listings</Button>
                </AccessGuard>
             </div>
        )}

      </div>
    </div>
  );
};