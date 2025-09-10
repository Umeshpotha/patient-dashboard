import {
    Filter, Check, Search, ArrowUpDown, X,
    ChevronLeft, ChevronRight, MapPin, Phone, Mail
} from 'lucide-react';

export const FilterIcon = () => <Filter size={20} className="text-blue-600" />;
export const CheckIcon = () => <Check size={16} strokeWidth={3} />;
export const SearchIcon = () => <Search size={20} className="text-slate-400" />;
export const SortIcon = () => <ArrowUpDown size={16} />;
export const CloseIcon = () => <X size={16} />;
export const ChevronLeftIcon = () => <ChevronLeft size={20} />;
export const ChevronRightIcon = () => <ChevronRight size={20} />;
export const LocationIcon = () => <MapPin size={20} className="text-slate-500" />;
export const PhoneIcon = () => <Phone size={20} className="text-slate-500" />;
export const EmailIcon = () => <Mail size={20} className="text-slate-500" />;