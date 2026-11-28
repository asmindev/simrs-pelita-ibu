export type UnitType =
    | 'outpatient'
    | 'inpatient'
    | 'emergency'
    | 'laboratory'
    | 'radiology'
    | 'pharmacy'
    | 'other';

export const UNIT_TYPE_VALUES: readonly UnitType[] = [
    'outpatient',
    'inpatient',
    'emergency',
    'laboratory',
    'radiology',
    'pharmacy',
    'other',
] as const;

export type Unit = {
    id: number;
    code: string;
    name: string;
    description: string | null;
    type: UnitType;
    is_active: boolean;
    created_at: string;
    updated_at: string;
};

export type UnitInput = {
    code: string;
    name: string;
    description: string;
    type: UnitType;
    is_active: boolean;
};

export type UnitFilters = {
    search: string;
    type: string;
    status: string;
};

export type { Paginated, PaginationLink } from '@/shared/types/pagination';
