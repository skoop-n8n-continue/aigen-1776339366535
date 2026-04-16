import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin, Navigation, X } from 'lucide-react';
import { searchLocation } from '../services/weatherService';

const LocationSearch = ({ onSelect, onDetect }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const timer = setTimeout(async () => {
      if (query.length > 2) {
        const data = await searchLocation(query);
        setResults(data);
        setIsOpen(true);
      } else {
        setResults([]);
        setIsOpen(false);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div className="relative w-full max-w-md mx-auto z-50" ref={dropdownRef}>
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-white/40 group-focus-within:text-primary transition-colors" />
        </div>
        <input
          type="text"
          className="block w-full pl-10 pr-12 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all"
          placeholder="Search city (e.g. Islamabad)..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query.length > 2 && setIsOpen(true)}
        />
        <div className="absolute inset-y-0 right-0 pr-3 flex items-center gap-2">
          {query && (
            <button onClick={() => setQuery('')} className="p-1 hover:bg-white/10 rounded-full transition-colors">
              <X className="h-4 w-4 text-white/40" />
            </button>
          )}
          <button
            onClick={onDetect}
            className="p-1.5 bg-primary/20 hover:bg-primary/40 rounded-lg transition-all text-primary"
            title="Auto-detect location"
          >
            <Navigation className="h-4 w-4" />
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="absolute mt-2 w-full bg-slate-900/90 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden max-h-60 overflow-y-auto no-scrollbar">
          {results.length > 0 ? (
            results.map((res) => (
              <button
                key={`${res.latitude}-${res.longitude}`}
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/10 transition-colors text-left border-b border-white/5 last:border-0"
                onClick={() => {
                  onSelect(`${res.name}, ${res.country}`, res.latitude, res.longitude);
                  setQuery('');
                  setIsOpen(false);
                }}
              >
                <MapPin className="h-4 w-4 text-primary shrink-0" />
                <div>
                  <div className="font-medium">{res.name}</div>
                  <div className="text-xs text-white/40">{res.admin1 ? `${res.admin1}, ` : ''}{res.country}</div>
                </div>
              </button>
            ))
          ) : (
            <div className="px-4 py-3 text-white/40 text-sm text-center">No results found</div>
          )}
        </div>
      )}
    </div>
  );
};

export default LocationSearch;
