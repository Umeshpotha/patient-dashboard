import React from 'react';
import { Patient } from '../../types';
import { getIssueTagColor } from '../../lib/utils';
import { LocationIcon, PhoneIcon, EmailIcon } from '../ui/Icons';

const CardView = ({ patients }: { patients: Patient[] }) => (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {patients.map(patient => (
            <div key={patient.id} className="bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden">
                <div className="bg-slate-50 p-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <img className="w-14 h-14 rounded-full" src={patient.avatar} alt={`${patient.name}'s avatar`} />
                        <div>
                            <p className="font-bold text-slate-800 text-lg">{patient.name}</p>
                            <p className="text-sm text-slate-500">{patient.id}</p>
                        </div>
                    </div>
                    <div className="bg-blue-500 text-white text-sm font-semibold px-4 py-1.5 rounded-full"> Age: {patient.age} </div>
                </div>
                <div className="p-4 space-y-3">
                    <div><span className={`inline-block px-3 py-1 rounded-md text-sm font-medium ${getIssueTagColor(patient.medical_issue)}`}>{patient.medical_issue}</span></div>
                    <div className="space-y-2 text-slate-700">
                        <div className="flex items-center gap-3"><LocationIcon /><span>{patient.address === 'N/A' ? <span className="text-slate-400">N/A</span> : patient.address}</span></div>
                        <div className="flex items-center gap-3"><PhoneIcon /><span>{patient.phone_number === 'N/A' ? <span className="text-red-500">N/A</span> : patient.phone_number}</span></div>
                        <div className="flex items-center gap-3"><EmailIcon /><span>{patient.email === 'N/A' ? <span className="text-red-500">N/A</span> : patient.email}</span></div>
                    </div>
                </div>
            </div>
        ))}
    </div>
);

export default CardView;