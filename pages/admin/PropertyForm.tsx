import React from 'react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { ArrowLeft, Upload, Check, User } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export const PropertyForm: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in">
       {/* Header */}
       <div className="flex items-center gap-4">
          <Link to="/admin/properties">
             <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
                 <ArrowLeft size={20} className="text-gray-500" />
             </button>
          </Link>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Add New Property</h1>
       </div>

       <form className="space-y-8" onSubmit={(e) => { e.preventDefault(); navigate('/admin/properties'); }}>
          {/* Basic Info */}
          <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm space-y-6">
             <h3 className="font-semibold text-lg border-b border-gray-100 dark:border-gray-800 pb-4">Basic Information</h3>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input label="Property Title" placeholder="e.g. Modern Villa in Muyenga" required />
                <div className="space-y-1.5">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Property Type</label>
                    <select className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900/50">
                        <option>House</option>
                        <option>Apartment</option>
                        <option>Condo</option>
                        <option>Villa</option>
                        <option>Commercial</option>
                        <option>Land</option>
                    </select>
                </div>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Input label="Price (USD)" type="number" placeholder="0.00" required />
                <Input label="Bedrooms" type="number" placeholder="0" />
                <Input label="Bathrooms" type="number" placeholder="0" />
             </div>

             <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Description</label>
                <textarea 
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900/50 h-32 focus:ring-2 focus:ring-primary-500 focus:outline-none"
                    placeholder="Describe the property features, nearby amenities, etc..."
                ></textarea>
             </div>
          </div>

          {/* Location */}
          <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm space-y-6">
             <h3 className="font-semibold text-lg border-b border-gray-100 dark:border-gray-800 pb-4">Location</h3>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input label="Address / Area" placeholder="e.g. Tank Hill Road, Muyenga" />
                <div className="space-y-1.5">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">City / District</label>
                    <select className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900/50">
                        <option>Kampala</option>
                        <option>Entebbe</option>
                        <option>Wakiso</option>
                        <option>Mukono</option>
                        <option>Jinja</option>
                    </select>
                </div>
             </div>
          </div>

          {/* Agent Information */}
          <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm space-y-6">
             <div className="flex items-center gap-2 border-b border-gray-100 dark:border-gray-800 pb-4">
                 <User className="text-primary-500" size={20} />
                 <h3 className="font-semibold text-lg">Agent Assignment</h3>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input label="Agent Name" placeholder="e.g. Sarah Akello" />
                <Input label="Agent Phone" placeholder="e.g. +256 700 123 456" />
             </div>
             <Input label="Agent Profile Image URL" placeholder="https://..." />
          </div>

          {/* Media */}
          <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm space-y-6">
             <h3 className="font-semibold text-lg border-b border-gray-100 dark:border-gray-800 pb-4">Images</h3>
             <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl p-8 text-center hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors cursor-pointer">
                <div className="w-12 h-12 bg-primary-50 dark:bg-primary-900/20 text-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Upload size={24} />
                </div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Click to upload or drag and drop</p>
                <p className="text-xs text-gray-500 mt-1">SVG, PNG, JPG or GIF (max. 800x400px)</p>
             </div>
          </div>

          <div className="flex justify-end gap-4">
             <Button variant="ghost" type="button" onClick={() => navigate('/admin/properties')}>Cancel</Button>
             <Button type="submit">Publish Property</Button>
          </div>
       </form>
    </div>
  );
};