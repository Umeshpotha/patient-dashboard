import React from 'react';
import { TabProps } from '../../types';

const Tab = ({ viewName, label, activeView, setActiveView }: TabProps) => {
    const isActive = activeView === viewName;
    return (
        <button
            onClick={() => setActiveView(viewName)}
            className={`px-4 py-2 text-sm font-medium relative transition-colors duration-300 ease-in-out ${isActive ? 'text-blue-600' : 'text-slate-500 hover:text-slate-800'}`}
        >
            {label}
            {isActive && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600"></span>}
            <span className="absolute bottom-0 left-0 w-full h-0.5 bg-slate-200 -z-10"></span>
        </button>
    );
};

export default Tab;