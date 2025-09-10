import React from 'react';
import { Patient } from '../../types';
import { getIssueTagColor } from '../../lib/utils';

const PatientTable = ({ patients }: { patients: Patient[] }) => (
    <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-black">
            <thead className="text-xs text-blue-600 uppercase bg-slate-50">
                <tr>
                    <th scope="col" className="px-6 py-3">ID</th>
                    <th scope="col" className="px-6 py-3">Name</th>
                    <th scope="col" className="px-6 py-3">Age</th>
                    <th scope="col" className="px-6 py-3">Medical Issue</th>
                    <th scope="col" className="px-6 py-3">Address</th>
                    <th scope="col" className="px-6 py-3">Phone Number</th>
                    <th scope="col" className="px-6 py-3">Email ID</th>
                </tr>
            </thead>
            <tbody>
                {patients.map((patient) => (
                    <tr key={patient.id} className="bg-white border-b hover:bg-slate-50">
                        <td className="px-6 py-4 font-medium text-slate-900">{patient.id}</td>
                        <td className="px-6 py-4 flex items-center gap-3">
                            <img className="w-8 h-8 rounded-full" src={patient.avatar} alt={`${patient.name}'s avatar`} />
                            <span>{patient.name}</span>
                        </td>
                        <td className="px-6 py-4">{patient.age}</td>
                        <td className="px-6 py-4">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getIssueTagColor(patient.medical_issue)}`}>
                                {patient.medical_issue}
                            </span>
                        </td>
                        <td className="px-6 py-4">{patient.address === 'N/A' ? <span className="text-slate-400">N/A</span> : patient.address}</td>
                        <td className="px-6 py-4">{patient.phone_number === 'N/A' ? <span className="text-red-500">N/A</span> : patient.phone_number}</td>
                        <td className="px-6 py-4">{patient.email === 'N/A' ? <span className="text-red-500">N/A</span> : patient.email}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);

export default PatientTable;