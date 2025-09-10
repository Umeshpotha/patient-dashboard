"use client";
import React, { useState, useEffect } from 'react';

const Infobar = () => {
    
    const [count, setCount] = useState<number | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    
    useEffect(() => {
        const fetchPatientCount = async () => {
            try {
                
                const response = await fetch('/api/count');
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                const data = await response.json();
                setCount(data.count); 
            } catch (error) {
                console.error("Failed to fetch patient count:", error);
                setCount(0); 
            } finally {
                setIsLoading(false);
            }
        };

        fetchPatientCount();
    }, []); 
    return (
        <header className="bg-blue-600 text-white p-8 relative overflow-hidden rounded-t-lg">
          
            <div className="absolute top-0 right-0 h-full w-full z-0 opacity-20">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" className="overflow-visible">
                    <defs>
                        <pattern id="crosses" patternUnits="userSpaceOnUse" width="80" height="80">
                            <path d="M10 -5 v25 M-10 10 h30" stroke="white" strokeWidth="8" />
                            <path d="M40 25 v30 M25 40 h30" stroke="white" strokeWidth="10" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#crosses)" />
                </svg>
            </div>

            
            <div className="relative z-10">
                <h1 className="text-3xl font-bold">Patient Directory</h1>
                <p className="text-blue-200 mt-1 h-6"> 
                    {isLoading
                        ? 'Loading count...'
                        : `${count} Patients Found`
                    }
                </p>
            </div>
        </header>
    );
}

export default Infobar;
