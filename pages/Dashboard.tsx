import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { PropertyCard } from '../components/PropertyCard';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { 
  Settings, User, Heart, Bell, LogOut, Camera, 
  Mail, Smartphone, Shield, Moon, Sun, Globe, DollarSign 
} from 'lucide-react';

type Tab = 'saved' | 'profile' | 'notifications' | 'preferences';

export const Dashboard: React.FC = () => {
  const { user, favorites, properties, logout, theme, toggleTheme } = useStore();
  const [activeTab, setActiveTab] = useState<Tab>('saved');
  const [isLoading, setIsLoading] = useState(false);

  // Mock form states
  const [notificationSettings, setNotificationSettings] = useState({
    emailAlerts: true,
    priceDrops: true,
    newListings: false,
    newsletter: true
  });

  if (!user) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-950">
        <div className="text-center p-8 max-w-md bg-white dark:bg-gray-900 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800">
            <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <User size={32} className="text-primary-600 dark:text-primary-400" />
            </div>
            <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">Sign in required</h2>
            <p className="text-gray-500 mb-6">Please log in to access your dashboard and saved properties.</p>
            <Link to="/login"><Button className="w-full">Login to Dashboard</Button></Link>
        </div>
      </div>
    );
  }

  const savedProperties = properties.filter(p => favorites.includes(p.id));

  const handleSave = () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      // In a real app, you'd show a toast here
    }, 1000);
  };

  const SidebarItem = ({ id, icon: Icon, label, count }: { id: Tab; icon: any; label: string; count?: number }) => (
    <button 
      onClick={() => setActiveTab(id)}
      className={`flex items-center space-x-3 w-full px-4 py-3 rounded-xl transition-colors font-medium ${
        activeTab === id 
          ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 shadow-sm' 
          : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'
      }`}
    >
      <Icon size={20} />
      <span>{label}</span>
      {count !== undefined && (
        <span className={`ml-auto text-xs px-2 py-0.5 rounded-full ${
          activeTab === id 
            ? 'bg-primary-200 dark:bg-primary-800 text-primary-900 dark:text-primary-100' 
            : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
        }`}>
          {count}
        </span>
      )}
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
        <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
            <div className="container mx-auto px-4 py-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <div className="relative">
                          <img src={user.avatar} alt="Profile" className="w-16 h-16 rounded-full border-2 border-white dark:border-gray-800 shadow-md object-cover" />
                          <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-white dark:border-gray-900 rounded-full"></div>
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Welcome, {user.name}</h1>
                            <p className="text-gray-500 dark:text-gray-400 text-sm">{user.email} • <span className="capitalize">{user.role.replace('_', ' ')}</span></p>
                        </div>
                    </div>
                    <Button variant="outline" size="sm" onClick={logout} className="self-start md:self-center">
                        <LogOut size={16} className="mr-2" /> Sign Out
                    </Button>
                </div>
            </div>
        </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar Nav */}
          <div className="lg:col-span-3">
            <div className="bg-white dark:bg-gray-900 p-2 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 sticky top-24">
              <nav className="space-y-1">
                <SidebarItem id="saved" icon={Heart} label="Saved Homes" count={savedProperties.length} />
                <SidebarItem id="profile" icon={User} label="Profile Settings" />
                <SidebarItem id="notifications" icon={Bell} label="Notifications" count={3} />
                <SidebarItem id="preferences" icon={Settings} label="Preferences" />
              </nav>
            </div>
          </div>

          {/* Content Area */}
          <div className="lg:col-span-9 space-y-6">
            
            {/* SAVED HOMES TAB */}
            {activeTab === 'saved' && (
              <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 min-h-[500px] animate-in fade-in">
                <div className="flex justify-between items-center mb-8">
                   <h2 className="text-xl font-bold flex items-center text-gray-900 dark:text-white">
                      <Heart className="mr-2 text-red-500 fill-red-500" size={24} /> Saved Properties
                   </h2>
                   {savedProperties.length > 0 && <span className="text-sm text-gray-500">Sorted by newest</span>}
                </div>

                {savedProperties.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {savedProperties.map((property, idx) => (
                      <PropertyCard key={property.id} property={property} index={idx} />
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-20 bg-gray-50 dark:bg-gray-950/50 rounded-2xl border-2 border-dashed border-gray-200 dark:border-gray-800">
                    <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4">
                       <Heart size={28} className="text-gray-400" />
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No saved homes yet</h3>
                    <p className="text-gray-500 mb-6 max-w-xs text-center">Start exploring properties and save your favorites to view them here.</p>
                    <Link to="/properties">
                      <Button>Browse Properties</Button>
                    </Link>
                  </div>
                )}
              </div>
            )}

            {/* PROFILE SETTINGS TAB */}
            {activeTab === 'profile' && (
              <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 animate-in fade-in">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Profile Information</h2>
                
                <div className="flex flex-col md:flex-row gap-8 mb-8 pb-8 border-b border-gray-100 dark:border-gray-800">
                   <div className="flex flex-col items-center gap-4">
                      <div className="relative group cursor-pointer">
                         <img src={user.avatar} alt={user.name} className="w-32 h-32 rounded-full object-cover ring-4 ring-gray-100 dark:ring-gray-800" />
                         <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <Camera className="text-white" />
                         </div>
                      </div>
                      <Button variant="outline" size="sm">Change Avatar</Button>
                   </div>
                   
                   <div className="flex-1 space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <Input label="Full Name" defaultValue={user.name} />
                          <Input label="Email Address" defaultValue={user.email} />
                          <Input label="Phone Number" defaultValue="+256 700 000000" />
                          <Input label="Location" defaultValue="Kampala, Uganda" />
                      </div>
                      <div>
                         <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Bio</label>
                         <textarea className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900/50 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none h-24" placeholder="Tell us a bit about yourself..."></textarea>
                      </div>
                   </div>
                </div>

                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Security</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <Input type="password" label="Current Password" placeholder="••••••••" />
                    <Input type="password" label="New Password" placeholder="••••••••" />
                </div>

                <div className="flex justify-end pt-4 border-t border-gray-100 dark:border-gray-800">
                   <Button onClick={handleSave} isLoading={isLoading}>Save Changes</Button>
                </div>
              </div>
            )}

            {/* NOTIFICATIONS TAB */}
            {activeTab === 'notifications' && (
              <div className="space-y-6 animate-in fade-in">
                 <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Notification Preferences</h2>
                    
                    <div className="space-y-6">
                        {[
                           { key: 'emailAlerts', title: 'Email Alerts', desc: 'Receive updates about your account activity via email.', icon: Mail },
                           { key: 'newListings', title: 'New Listings', desc: 'Get notified when new properties matching your search are added.', icon: Heart },
                           { key: 'priceDrops', title: 'Price Drops', desc: 'Be the first to know when a saved property price decreases.', icon: DollarSign },
                           { key: 'newsletter', title: 'Weekly Newsletter', desc: 'Receive our weekly digest of real estate trends in Uganda.', icon: Shield }
                        ].map((item) => (
                           <div key={item.key} className="flex items-center justify-between py-4 border-b border-gray-100 dark:border-gray-800 last:border-0">
                              <div className="flex items-start gap-4">
                                 <div className="p-2 bg-primary-50 dark:bg-primary-900/20 rounded-lg text-primary-600">
                                    <item.icon size={20} />
                                 </div>
                                 <div>
                                    <h4 className="font-semibold text-gray-900 dark:text-white">{item.title}</h4>
                                    <p className="text-sm text-gray-500 max-w-sm">{item.desc}</p>
                                 </div>
                              </div>
                              <label className="relative inline-flex items-center cursor-pointer">
                                <input 
                                   type="checkbox" 
                                   className="sr-only peer" 
                                   checked={(notificationSettings as any)[item.key]}
                                   onChange={() => setNotificationSettings(prev => ({ ...prev, [item.key]: !(prev as any)[item.key] }))}
                                />
                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                              </label>
                           </div>
                        ))}
                    </div>
                 </div>

                 {/* Recent Notifications List */}
                 <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Recent Notifications</h3>
                    <div className="space-y-4">
                       {[
                          { title: "Price Drop Alert", msg: "The Villa in Muyenga has dropped by $50k.", time: "2 hours ago", read: false },
                          { title: "New Login", msg: "New login detected from Chrome on Windows.", time: "1 day ago", read: true },
                          { title: "Newsletter", msg: "Weekly Real Estate trends in Kampala.", time: "3 days ago", read: true }
                       ].map((notif, i) => (
                          <div key={i} className={`p-4 rounded-xl border ${notif.read ? 'bg-white dark:bg-gray-900 border-gray-100 dark:border-gray-800' : 'bg-primary-50 dark:bg-primary-900/10 border-primary-100 dark:border-primary-900/20'}`}>
                             <div className="flex justify-between items-start">
                                <h4 className={`font-semibold ${notif.read ? 'text-gray-700 dark:text-gray-300' : 'text-primary-900 dark:text-primary-400'}`}>{notif.title}</h4>
                                <span className="text-xs text-gray-400">{notif.time}</span>
                             </div>
                             <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{notif.msg}</p>
                          </div>
                       ))}
                    </div>
                 </div>
              </div>
            )}

            {/* PREFERENCES TAB */}
            {activeTab === 'preferences' && (
               <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 animate-in fade-in">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Account Preferences</h2>
                  
                  <div className="space-y-6">
                     {/* Theme Toggle */}
                     <div className="flex items-center justify-between py-4 border-b border-gray-100 dark:border-gray-800">
                        <div className="flex items-center gap-4">
                           <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-gray-600 dark:text-gray-300">
                              {theme === 'light' ? <Sun size={20} /> : <Moon size={20} />}
                           </div>
                           <div>
                              <h4 className="font-semibold text-gray-900 dark:text-white">Appearance</h4>
                              <p className="text-sm text-gray-500">Customize how LuxeEstate looks on your device.</p>
                           </div>
                        </div>
                        <div className="flex items-center bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
                           <button 
                              onClick={() => theme === 'dark' && toggleTheme()}
                              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${theme === 'light' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500'}`}
                           >
                              Light
                           </button>
                           <button 
                              onClick={() => theme === 'light' && toggleTheme()}
                              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${theme === 'dark' ? 'bg-gray-700 text-white shadow-sm' : 'text-gray-500'}`}
                           >
                              Dark
                           </button>
                        </div>
                     </div>

                     {/* Currency */}
                     <div className="flex items-center justify-between py-4 border-b border-gray-100 dark:border-gray-800">
                        <div className="flex items-center gap-4">
                           <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-gray-600 dark:text-gray-300">
                              <DollarSign size={20} />
                           </div>
                           <div>
                              <h4 className="font-semibold text-gray-900 dark:text-white">Currency</h4>
                              <p className="text-sm text-gray-500">Select your preferred display currency.</p>
                           </div>
                        </div>
                        <select className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg text-sm px-3 py-2 outline-none focus:ring-2 focus:ring-primary-500">
                           <option>USD ($)</option>
                           <option>UGX (USh)</option>
                           <option>EUR (€)</option>
                           <option>GBP (£)</option>
                        </select>
                     </div>

                     {/* Language */}
                     <div className="flex items-center justify-between py-4 border-b border-gray-100 dark:border-gray-800">
                        <div className="flex items-center gap-4">
                           <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-gray-600 dark:text-gray-300">
                              <Globe size={20} />
                           </div>
                           <div>
                              <h4 className="font-semibold text-gray-900 dark:text-white">Language</h4>
                              <p className="text-sm text-gray-500">Select your preferred language.</p>
                           </div>
                        </div>
                        <select className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg text-sm px-3 py-2 outline-none focus:ring-2 focus:ring-primary-500">
                           <option>English (UK)</option>
                           <option>English (US)</option>
                           <option>Luganda</option>
                           <option>Swahili</option>
                        </select>
                     </div>
                  </div>
                  
                  <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-800">
                     <h4 className="text-red-600 font-semibold mb-2">Danger Zone</h4>
                     <p className="text-sm text-gray-500 mb-4">Once you delete your account, there is no going back. Please be certain.</p>
                     <Button variant="danger" size="sm">Delete Account</Button>
                  </div>
               </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};
