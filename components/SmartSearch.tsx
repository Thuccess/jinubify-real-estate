import React, { useState } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import { Search, Sparkles, Command } from 'lucide-react';
import { useStore } from '../store/useStore';
import { useNavigate } from 'react-router-dom';

export const SmartSearch: React.FC = () => {
  const [query, setQuery] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const setFilters = useStore((state) => state.setFilters);
  const navigate = useNavigate();

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    if (!process.env.API_KEY) {
        setFilters({ search: query });
        navigate('/properties');
        return;
    }

    setIsAnalyzing(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const prompt = `
        Analyze this real estate search query: "${query}"
        Extract search filters.
        Return JSON matching this schema:
        {
          "minPrice": number (default 0),
          "maxPrice": number (default 10000000),
          "type": string (House, Apartment, Condo, Villa, Commercial, or All),
          "bedrooms": number (default 0 for Any),
          "locationKeyword": string (empty if none)
        }
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              minPrice: { type: Type.NUMBER },
              maxPrice: { type: Type.NUMBER },
              type: { type: Type.STRING },
              bedrooms: { type: Type.NUMBER },
              locationKeyword: { type: Type.STRING }
            }
          }
        }
      });

      const result = JSON.parse(response.text || '{}');
      
      setFilters({
        minPrice: result.minPrice || 0,
        maxPrice: result.maxPrice || 10000000,
        type: ['House', 'Apartment', 'Condo', 'Villa', 'Commercial'].includes(result.type) ? result.type : 'All',
        bedrooms: result.bedrooms > 0 ? result.bedrooms : 'Any',
        search: result.locationKeyword || ''
      });

      navigate('/properties');

    } catch (error) {
      console.error("Smart search failed, falling back to basic search", error);
      setFilters({ search: query });
      navigate('/properties');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="relative max-w-3xl w-full mx-auto">
      <form onSubmit={handleSearch} className="relative group">
        <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
          {isAnalyzing ? (
            <Sparkles className="h-6 w-6 text-primary-500 animate-pulse" />
          ) : (
            <Search className="h-6 w-6 text-gray-400 group-hover:text-primary-500 transition-colors" />
          )}
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={isAnalyzing ? "AI is analyzing your request..." : "Describe your dream home (e.g., 'Modern villa in Miami under 3M')"}
          className="block w-full pl-16 pr-32 py-5 bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl border border-gray-200 dark:border-gray-700 rounded-full shadow-xl shadow-primary-900/5 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 transition-all text-lg"
        />
        <div className="absolute right-2 top-2 bottom-2">
            <button
            type="submit"
            className="h-full bg-primary-600 hover:bg-primary-700 text-white px-8 rounded-full font-medium transition-all shadow-md hover:shadow-lg flex items-center justify-center"
            >
            {isAnalyzing ? 'Thinking...' : 'Search'}
            </button>
        </div>
      </form>
      <div className="mt-4 flex items-center justify-center gap-2 text-sm text-gray-200/80">
        <Command size={14} />
        <span>Try searching naturally: "3 bedroom apartment near downtown"</span>
      </div>
    </div>
  );
};