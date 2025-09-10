import { NextResponse } from 'next/server';

import rawPatientData from '@/data.json';


interface RawPatient {
    medical_issue: string;
    
}


export async function GET() {
    try {
        const issues = (rawPatientData as RawPatient[]).map(
            p => p.medical_issue.charAt(0).toUpperCase() + p.medical_issue.slice(1)
        );

       
        const uniqueIssues = [...new Set(issues)];

        
        uniqueIssues.sort();

        return NextResponse.json({
            issues: uniqueIssues,
        });

    } catch (error) {
        console.error("Failed to generate filter options:", error);
        return NextResponse.json(
            { message: 'An error occurred while generating filter options.' },
            { status: 500 }
        );
    }
}
