
export interface Patient {
    id: string;
    name: string;
    age: number;
    medical_issue: string;
    address: string;
    phone_number: string;
    email: string;
    avatar: string;
}

export interface RawPatient {
    patient_id: number;
    patient_name: string;
    age: number;
    photo_url: string;
    contact: {
        address: string;
        number: string;
        email: string;
    }[];
    medical_issue: string;
}


export interface PatientsApiResponse {
    patients: Patient[];
    total: number;
}

export interface FiltersApiResponse {
    issues: string[];
}

export interface TabProps {
    viewName: 'table' | 'card';
    label: string;
    activeView: 'table' | 'card';
    onViewChange: (view: 'table' | 'card') => void;
}

export interface FilterDropdownProps {
    medicalIssues: string[];
    activeFilters: string[];
    onFilterChange: (issue: string) => void;
}

export interface SortOption {
    field: keyof Patient;
    direction: 'asc' | 'desc';
}

export interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}

export interface PatientTableProps {
    patients: Patient[];
}

export interface CardViewProps {
    patients: Patient[];
}

export interface ViewControlsProps {
    activeView: 'table' | 'card';
    onViewChange: (view: 'table' | 'card') => void;
    activeFilters: string[];
    onFilterChange: (issue: string) => void;
    isFilterOpen: boolean;
    onFilterToggle: () => void;
    allMedicalIssues: string[];
    searchTerm: string;
    onSearchChange: (term: string) => void;
    onSort: (field: keyof Patient) => void;
}

