export type GuarantorType = 'bpjs' | 'general' | 'insurance' | 'company';

export const GUARANTOR_TYPE_VALUES: readonly GuarantorType[] = [
    'bpjs',
    'general',
    'insurance',
    'company',
] as const;

export type Guarantor = {
    id: number;
    code: string;
    name: string;
    description: string | null;
    type: GuarantorType;
    is_active: boolean;
    created_at: string;
    updated_at: string;
};

export type GuarantorInput = {
    code: string;
    name: string;
    description: string;
    type: GuarantorType;
    is_active: boolean;
};

export type GuarantorFilters = {
    search: string;
    type: string;
    status: string;
};

export type { Paginated, PaginationLink } from '@/shared/types/pagination';
