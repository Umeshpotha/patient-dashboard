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

export interface TabProps {
    viewName: string;
    label: string;
    activeView: string;
    setActiveView: (view: string) => void;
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