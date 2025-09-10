import { NextResponse } from 'next/server';

import rawPatientData from '@/data.json';

export async function GET() {
    try {
      
        const patients: any[] = rawPatientData;


        return NextResponse.json({ count: patients.length });

    } catch (error) {
        console.error("API Error processing patient count:", error);
        
        return NextResponse.json(
            { message: "Internal Server Error" },
            { status: 500 }
        );
    }
}

