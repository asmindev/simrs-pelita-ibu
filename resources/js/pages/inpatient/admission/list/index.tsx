import { Head, Link } from '@inertiajs/react';
import { BedDouble, Plus } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { DataTable } from '@/shared/components/data-table';
import { Pagination } from '@/shared/components/pagination';
import { route } from '@/shared/lib/route';
import { Button } from '@/shared/ui/button';

import type {
    Admission,
    AdmissionEncounter,
    Bed,
    PaginatedData,
} from '../../types/inpatient';
import { getAdmissionColumns } from './components/admission-columns';
import { AdmissionFilters } from './components/admission-filters';
import { AdmissionStatistics } from './components/admission-statistics';
import { NewAdmissionDialog } from './components/new-admission-dialog';

type Props = {
    admissions: PaginatedData<Admission>;
    availableBeds: Bed[];
    activeEncounters: AdmissionEncounter[];
    filters: {
        search: string;
        status: string;
    };
    statistics: {
        active_patients: number;
        discharged_today: number;
        available_beds: number;
        bed_occupancy_rate: number;
    };
};

export default function AdmissionIndexPage({
    admissions,
    availableBeds,
    activeEncounters,
    filters,
    statistics,
}: Props) {
    const { t } = useTranslation('inpatient');
    const [newAdmissionOpen, setNewAdmissionOpen] = useState(false);
    const columns = useMemo(() => getAdmissionColumns(t), [t]);

    return (
        <div className="space-y-4">
            <Head title={t('head.admissionsTitle')} />

            <AdmissionStatistics statistics={statistics} />

            <DataTable<Admission>
                columns={columns}
                rows={admissions.data}
                rowKey={(adm) => adm.id}
                empty={t('admissions.list.empty')}
                toolbar={
                    <AdmissionFilters
                        filters={filters}
                        current={admissions.data.length}
                        total={admissions.total}
                        actions={
                            <div className="flex items-center gap-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="h-8 gap-1.5 text-xs font-medium"
                                    asChild
                                >
                                    <Link href={route('inpatient.beds.index')}>
                                        <BedDouble className="size-3.5" />
                                        {t('admissions.list.bedCatalogButton')}
                                    </Link>
                                </Button>
                                <Button
                                    size="sm"
                                    onClick={() => setNewAdmissionOpen(true)}
                                    className="h-8 gap-1.5 text-xs font-medium"
                                >
                                    <Plus className="size-3.5" />
                                    {t('admissions.list.newAdmissionButton')}
                                </Button>
                            </div>
                        }
                    />
                }
                footer={
                    <Pagination
                        links={admissions.links}
                        from={admissions.from}
                        to={admissions.to}
                        total={admissions.total}
                    />
                }
            />

            <NewAdmissionDialog
                open={newAdmissionOpen}
                onOpenChange={setNewAdmissionOpen}
                availableBeds={availableBeds}
                activeEncounters={activeEncounters}
            />
        </div>
    );
}
