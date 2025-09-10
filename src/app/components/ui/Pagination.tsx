import React from 'react';
import { PaginationProps } from '../../types';
import { ChevronLeftIcon, ChevronRightIcon } from './Icons';

const Pagination = ({ currentPage, totalPages, onPageChange }: PaginationProps) => {
    const handlePrevious = () => { if (currentPage > 1) onPageChange(currentPage - 1); };
    const handleNext = () => { if (currentPage < totalPages) onPageChange(currentPage + 1); };

    return (
        <div className="flex justify-center items-center gap-4 mt-4">
            <button onClick={handlePrevious} disabled={currentPage === 1} className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-black bg-white border border-slate-300 rounded-lg hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed">
                <ChevronLeftIcon /> Previous
            </button>
            <span className="text-sm text-black"> Page {currentPage} of {totalPages} </span>
            <button onClick={handleNext} disabled={currentPage === totalPages} className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-black bg-white border border-slate-300 rounded-lg hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed">
                Next <ChevronRightIcon />
            </button>
        </div>
    );
};

export default Pagination;