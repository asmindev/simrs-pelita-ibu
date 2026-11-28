export type TariffCategory =
    | 'consultation'
    | 'procedure'
    | 'laboratory'
    | 'radiology'
    | 'administration'
    | 'other';

export const TARIFF_CATEGORY_VALUES: readonly TariffCategory[] = [
    'consultation',
    'procedure',
    'laboratory',
    'radiology',
    'administration',
    'other',
] as const;

export type UnitOption = {
    id: number;
    code: string;
    name: string;
};

export type Tariff = {
    id: number;
    code: string;
    name: string;
    category: TariffCategory;
    price: number;
    unit_id: number | null;
    description: string | null;
    is_active: boolean;
    created_at: string;
    updated_at: string;
    unit?: UnitOption | null;
};

export type TariffInput = {
    code: string;
    name: string;
    category: TariffCategory;
    price: number | '';
    unit_id: number | null;
    description: string;
    is_active: boolean;
};

export type TariffFilters = {
    search: string;
    category: string;
    unit_id: string;
    status: string;
};

export type { Paginated, PaginationLink } from '@/shared/types/pagination';
