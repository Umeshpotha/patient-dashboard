"use client"
import React, { useState, useEffect, useRef } from 'react';

// Types
import { Patient, SortOption } from '../../types';

// Hooks
import useDebounce from '../../hooks/useDebounce';

// UI Components
import { FilterIcon, CloseIcon, SearchIcon, SortIcon } from '../ui/Icons';
import Tab from '../ui/Tab';
import Pagination from '../ui/Pagination';

// Dashboard Components
import FilterDropdown from './FilterDropdown';
import PatientTable from './PatientTable';
import CardView from './CardView';

const Pdashboard = () => {
    // --- STATE MANAGEMENT ---
    const [patients, setPatients] = useState<Patient[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [totalPages, setTotalPages] = useState(0);
    const [activeView, setActiveView] = useState('table');
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [activeFilters, setActiveFilters] = useState<string[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [sortConfig, setSortConfig] = useState<SortOption | null>({ field: 'name', direction: 'asc' });
    const [currentPage, setCurrentPage] = useState(1);
    const [allMedicalIssues, setAllMedicalIssues] = useState<string[]>([]);
    const itemsPerPage = 8;
    const filterRef = useRef<HTMLDivElement>(null);

    const debouncedSearchTerm = useDebounce(searchTerm, 300);

    // --- DATA FETCHING ---
    useEffect(() => {
        const fetchFilterOptions = async () => {
            try {
                const response = await fetch('/api/filters');
                if (!response.ok) throw new Error('Could not fetch filter options');
                const data = await response.json();
                setAllMedicalIssues(data.issues || []);
            } catch (err) {
                console.error("Failed to load filter options:", err);
            }
        };
        fetchFilterOptions();
    }, []);

    useEffect(() => {
        const fetchPatients = async () => {
            setIsLoading(true);
            setError(null);
            const params = new URLSearchParams();
            params.append('page', String(currentPage));
            params.append('limit', String(itemsPerPage));
            if (debouncedSearchTerm) params.append('searchTerm', debouncedSearchTerm);
            if (activeFilters.length > 0) params.append('filters', activeFilters.join(','));
            if (sortConfig) {
                params.append('sortBy', sortConfig.field);
                params.append('sortDirection', sortConfig.direction);
            }

            try {
                const response = await fetch(`/api/patients?${params.toString()}`);
                if (!response.ok) throw new Error('Failed to fetch data from the server.');
                const data = await response.json();
                setPatients(data.patients);
                setTotalPages(Math.ceil(data.total / itemsPerPage));
            } catch (err: any) {
                setError(err.message);
            } finally {
                setIsLoading(false);
            }
        };
        fetchPatients();
    }, [currentPage, debouncedSearchTerm, activeFilters, sortConfig]);

    // --- EVENT HANDLERS & LOGIC ---
    const handleFilterChange = (issue: string) => {
        setActiveFilters(prev => prev.includes(issue) ? prev.filter(f => f !== issue) : [...prev, issue]);
    };

    const handleSort = (field: keyof Patient) => {
        let direction: 'asc' | 'desc' = 'asc';
        if (sortConfig && sortConfig.field === field && sortConfig.direction === 'asc') direction = 'desc';
        setSortConfig({ field, direction });
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (filterRef.current && !filterRef.current.contains(event.target as Node)) setIsFilterOpen(false);
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    useEffect(() => {
        setCurrentPage(1);
    }, [debouncedSearchTerm, activeFilters]);

    // --- RENDER ---
    return (
        <div className="bg-white p-4 font-sans w-full space-y-4 rounded-lg border">
            <div className="flex justify-between items-center">
                <div className="flex items-center">
                    <Tab viewName="table" label="Table View" activeView={activeView} setActiveView={setActiveView} />
                    <Tab viewName="card" label="Card View" activeView={activeView} setActiveView={setActiveView} />
                </div>
                <div className="relative" ref={filterRef}>
                    <button onClick={() => setIsFilterOpen(!isFilterOpen)} className="flex items-center gap-2 text-sm text-blue-600 font-medium p-2 rounded-lg hover:bg-blue-50 transition-colors">
                        <FilterIcon />
                        <span>Active Filters: {activeFilters.length}</span>
                    </button>
                    {isFilterOpen && <FilterDropdown medicalIssues={allMedicalIssues} activeFilters={activeFilters} onFilterChange={handleFilterChange} />}
                </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-grow">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><SearchIcon /></div>
                    <input type="text" placeholder="Search by name..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-blue-500 focus:border-blue-500" />
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-slate-600">Sort by:</span>
                    <button onClick={() => handleSort('name')} className="px-3 py-1.5 text-sm border border-slate-300 rounded-md flex items-center gap-1 hover:bg-slate-50">Name <SortIcon /></button>
                    <button onClick={() => handleSort('age')} className="px-3 py-1.5 text-sm border border-slate-300 rounded-md flex items-center gap-1 hover:bg-slate-50">Age <SortIcon /></button>
                </div>
            </div>

            {activeFilters.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-200">
                    {activeFilters.map(filter => (
                        <div key={filter} className="flex items-center gap-2 bg-slate-100 rounded-full px-3 py-1 text-sm text-slate-700">
                            <span>{filter}</span>
                            <button onClick={() => handleFilterChange(filter)} className="text-slate-500 hover:text-slate-800"><CloseIcon /></button>
                        </div>
                    ))}
                </div>
            )}

            <div className="pt-2">
                {isLoading ? (
                    <div className="text-center p-10">Loading patients...</div>
                ) : error ? (
                    <div className="text-center p-10 text-red-500">Error: {error}</div>
                ) : (
                    <>
                        {activeView === 'table'
                            ? <PatientTable patients={patients} />
                            : <CardView patients={patients} />
                        }
                    </>
                )}
            </div>

            {!isLoading && !error && totalPages > 1 && (
                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                />
            )}
        </div>
    );
};

export default Pdashboard;