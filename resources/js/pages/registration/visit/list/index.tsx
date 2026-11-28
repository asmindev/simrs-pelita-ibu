import { Head, Link, router } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

import { Can } from '@/shared/components/can';
import { DataTable } from '@/shared/components/data-table';
import { Pagination } from '@/shared/components/pagination';
import { route } from '@/shared/lib/route';
import { Button } from '@/shared/ui/button';

import type {
    Encounter,
    EncounterFilters,
    PaginatedEncounters,
} from '../../types/registration';
import { getEncounterColumns } from './components/encounter-columns';
import { EncounterFiltersComponent } from './components/encounter-filters';

type Props = {
    encounters: PaginatedEncounters;
    units: Array<{ id: number; name: string; code: string }>;
    filters: EncounterFilters;
};

export default function EncounterList({ encounters, units, filters }: Props) {
    const { t } = useTranslation(['registration', 'common']);
    const columns = useMemo(() => getEncounterColumns(t), [t]);

    return (
        <div className="space-y-4">
            <Head title={t('list.headTitle')} />

            <DataTable<Encounter>
                columns={columns}
                rows={encounters.data}
                rowKey={(e) => e.id}
                onRowClick={(encounter) =>
                    router.visit(
                        route('registration.visits.show', encounter.id),
                    )
                }
                empty={t('list.empty')}
                toolbar={
                    <EncounterFiltersComponent
                        filters={filters}
                        units={units}
                        current={encounters.data.length}
                        total={encounters.total}
                        actions={
                            <Can permission="registration.visit.create">
                                <Button
                                    asChild
                                    size="sm"
                                    className="h-8 gap-1.5 text-xs font-medium"
                                >
                                    <Link
                                        href={route(
                                            'registration.visits.create',
                                        )}
                                    >
                                        <Plus className="size-3.5" />
                                        {t('list.registerPatient')}
                                    </Link>
                                </Button>
                            </Can>
                        }
                    />
                }
                footer={
                    <Pagination
                        links={encounters.links}
                        from={encounters.from}
                        to={encounters.to}
                        total={encounters.total}
                    />
                }
            />
        </div>
    );
}
