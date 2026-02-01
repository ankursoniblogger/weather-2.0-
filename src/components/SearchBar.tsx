import React, { useState, useEffect, useRef } from 'react';
import { Search } from 'lucide-react';
import { weatherApi } from '../services/weatherApi';

interface SearchBarProps {
    onSelect: (city: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSelect }) => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<any[]>([]);
    const [isOpen, setIsOpen] = useState(false);
    const wrapperRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
        if (query.length < 3) {
            setResults([]);
            return;
        }
        const delayDebounceFn = setTimeout(async () => {
            try {
                const data = await weatherApi.searchCity(query);
                setResults(data);
                setIsOpen(true);
            } catch (error) {
                console.error("Search failed", error);
            }
        }, 500);

        return () => clearTimeout(delayDebounceFn);
    }, [query]);

    return (
        <div ref={wrapperRef} className="relative w-full max-w-md">
            <div className="relative">
                <input
                    type="text"
                    className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/80 backdrop-blur-sm"
                    placeholder="Search city..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onFocus={() => setIsOpen(true)}
                />
                <Search className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
            </div>

            {isOpen && results.length > 0 && (
                <ul className="absolute z-10 w-full mt-1 bg-white rounded-lg shadow-lg max-h-60 overflow-auto">
                    {results.map((city) => (
                        <li
                            key={city.id}
                            className="px-4 py-2 hover:bg-slate-100 cursor-pointer text-slate-700"
                            onClick={() => {
                                onSelect(city.url || city.name);
                                setQuery('');
                                setIsOpen(false);
                            }}
                        >
                            <span className="font-medium">{city.name}</span>
                            <span className="text-sm text-slate-500 ml-2">{city.region}, {city.country}</span>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default SearchBar;
