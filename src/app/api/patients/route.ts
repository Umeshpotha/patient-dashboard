import { NextResponse } from 'next/server';

import rawPatientData from '@/data.json';


interface RawContact {
    address: string;
    number: string;
    email: string;
}

interface RawPatient {
    patient_id: number;
    patient_name: string;
    age: number;
    photo_url: string;
    contact: RawContact[];
    medical_issue: string;
}


interface Patient {
    id: string;
    name: string;
    age: number;
    medical_issue: string;
    address: string;
    phone_number: string;
    email: string;
    avatar: string;
}


const transformPatients = (rawData: RawPatient[]): Patient[] => {
    return rawData.map(p => ({
        id: `ID-${String(p.patient_id).padStart(4, '0')}`,
        name: p.patient_name,
        age: p.age,
        avatar: p.photo_url,
       
        medical_issue: p.medical_issue.charAt(0).toUpperCase() + p.medical_issue.slice(1),
      
        address: p.contact[0]?.address || 'N/A',
        phone_number: p.contact[0]?.number || 'N/A',
        email: p.contact[0]?.email || 'N/A',
    }));
};

const allPatients: Patient[] = transformPatients(rawPatientData as RawPatient[]);


export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);

        
        const page = parseInt(searchParams.get('page') || '1', 10);
        const limit = parseInt(searchParams.get('limit') || '8', 10);
        const searchTerm = searchParams.get('searchTerm')?.toLowerCase() || '';
        const filters = searchParams.get('filters')?.split(',') || [];
        const sortBy = searchParams.get('sortBy') as keyof Patient | null;
        const sortDirection = searchParams.get('sortDirection') as 'asc' | 'desc' | null;

        let filteredPatients: Patient[] = allPatients;

        
        if (searchTerm) {
            filteredPatients = filteredPatients.filter(p =>
                p.name.toLowerCase().includes(searchTerm)
            );
        }
        if (filters.length > 0 && filters[0]) {
            filteredPatients = filteredPatients.filter(p =>
                filters.includes(p.medical_issue)
            );
        }

       
        if (sortBy && sortDirection) {
            filteredPatients.sort((a, b) => {
                if (a[sortBy] < b[sortBy]) return sortDirection === 'asc' ? -1 : 1;
                if (a[sortBy] > b[sortBy]) return sortDirection === 'asc' ? 1 : -1;
                return 0;
            });
        }

        
        const totalItems = filteredPatients.length;
        const offset = (page - 1) * limit;
        const paginatedPatients = filteredPatients.slice(offset, offset + limit);

        return NextResponse.json({
            total: totalItems,
            patients: paginatedPatients,
        });

    } catch (error) {
        console.error("Failed to fetch patient data:", error);
        return NextResponse.json(
            { message: 'An error occurred while fetching patient data.' },
            { status: 500 }
        );
    }
}

