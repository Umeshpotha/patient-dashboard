import React from 'react';
import { FilterDropdownProps } from '../../types';
import { CheckIcon } from '../ui/Icons';

const FilterDropdown = ({ medicalIssues, activeFilters, onFilterChange }: FilterDropdownProps) => (
    <div className="absolute top-full right-0 mt-2 w-56 bg-white border border-slate-200 rounded-lg shadow-xl z-20">
        <div className="p-4 space-y-3">
            <p className="font-semibold text-slate-700">Filter by Issue</p>
            {medicalIssues.map((issue) => (
                <label key={issue} className="flex items-center space-x-3 cursor-pointer">
                    <div className="relative flex items-center">
                        <input type="checkbox" checked={activeFilters.includes(issue)} onChange={() => onFilterChange(issue)} className="appearance-none h-5 w-5 border-2 border-slate-300 rounded-md checked:bg-blue-600 checked:border-transparent focus:outline-none transition duration-200" />
                        {activeFilters.includes(issue) && (<div className="absolute left-0 top-0 h-5 w-5 flex items-center justify-center text-white"><CheckIcon /></div>)}
                    </div>
                    <span className="text-slate-600">{issue}</span>
                </label>
            ))}
        </div>
    </div>
);

export default FilterDropdown;