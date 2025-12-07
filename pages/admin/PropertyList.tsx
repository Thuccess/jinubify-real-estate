import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { Button } from '../../components/ui/Button';
import { AccessGuard } from '../../components/auth/AccessGuard';
import { 
  Search, Filter, Plus, MoreHorizontal, 
  MapPin, Edit, Trash2, Eye 
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const PropertyList: React.FC = () => {
  const { properties } = useStore();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProperties = properties.filter(p => 
    p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Property Listings</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm">Manage your inventory across Kampala and Entebbe.</p>
        </div>
        <div className="flex items-center gap-2">
            <Button variant="outline" className="hidden sm:flex items-center gap-2">
                <Filter size={16} /> Filters
            </Button>
            <AccessGuard permission="edit_all_properties">
                <Link to="/admin/properties/new">
                    <Button className="flex items-center gap-2">
                        <Plus size={16} /> Add Property
                    </Button>
                </Link>
            </AccessGuard>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white dark:bg-gray-900 p-4 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm flex items-center gap-4">
         <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search properties by name or location..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-gray-50 dark:bg-gray-800 border-none rounded-lg text-sm focus:ring-2 focus:ring-primary-500"
            />
         </div>
      </div>

      {/* Property Table */}
      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
             <thead className="bg-gray-50 dark:bg-gray-800/50 text-xs uppercase text-gray-500 dark:text-gray-400 font-semibold">
                <tr>
                   <th className="px-6 py-4">Property</th>
                   <th className="px-6 py-4">Location</th>
                   <th className="px-6 py-4">Price</th>
                   <th className="px-6 py-4">Status</th>
                   <th className="px-6 py-4">Agent</th>
                   <th className="px-6 py-4 text-right">Actions</th>
                </tr>
             </thead>
             <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {filteredProperties.map((property) => (
                    <tr key={property.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                        <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                                <img src={property.image} alt="" className="w-12 h-12 rounded-lg object-cover bg-gray-100" />
                                <div>
                                    <p className="font-medium text-gray-900 dark:text-white line-clamp-1">{property.title}</p>
                                    <p className="text-xs text-gray-500">{property.type} • {property.bedrooms} Beds</p>
                                </div>
                            </div>
                        </td>
                        <td className="px-6 py-4">
                            <div className="flex items-center text-gray-500">
                                <MapPin size={14} className="mr-1.5" />
                                {property.location}
                            </div>
                        </td>
                        <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                            ${property.price.toLocaleString()}
                        </td>
                        <td className="px-6 py-4">
                            <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 border border-green-200 dark:border-green-800/50">
                                Active
                            </span>
                        </td>
                        <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                                <img src={property.agent.image} alt="" className="w-6 h-6 rounded-full" />
                                <span className="text-gray-600 dark:text-gray-300">{property.agent.name}</span>
                            </div>
                        </td>
                        <td className="px-6 py-4 text-right">
                             <div className="flex items-center justify-end gap-2">
                                 <Link to={`/properties/${property.id}`} target="_blank">
                                    <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg text-gray-500" title="View Live">
                                        <Eye size={16} />
                                    </button>
                                 </Link>
                                 <AccessGuard permission="edit_all_properties">
                                    <button className="p-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg text-blue-600 dark:text-blue-400" title="Edit">
                                        <Edit size={16} />
                                    </button>
                                 </AccessGuard>
                                 <AccessGuard permission="delete_property">
                                    <button className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg text-red-600 dark:text-red-400" title="Delete">
                                        <Trash2 size={16} />
                                    </button>
                                 </AccessGuard>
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