import { Head, Link } from '@inertiajs/react';
import { Key, Users } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { DataTable } from '@/shared/components/data-table';
import { Pagination } from '@/shared/components/pagination';
import { route } from '@/shared/lib/route';
import { Button } from '@/shared/ui/button';

import type { BreakGlassGrant, PaginatedData } from '../../types/rbac';
import { getBreakGlassColumns } from './components/break-glass-columns';
import { BreakGlassFilters } from './components/break-glass-filters';
import { BreakGlassReviewDialog } from './components/break-glass-review-dialog';
import { BreakGlassStatistics } from './components/break-glass-statistics';

type Props = {
    grants: PaginatedData<BreakGlassGrant>;
    filters: {
        search: string;
        status: string;
    };
    statistics: {
        total_grants: number;
        active_grants: number;
        pending_review: number;
        reviewed_grants: number;
    };
};

export default function BreakGlassListIndex({
    grants,
    filters,
    statistics,
}: Props) {
    const { t } = useTranslation('rbac');
    const [reviewOpen, setReviewOpen] = useState(false);
    const [selectedGrant, setSelectedGrant] = useState<BreakGlassGrant | null>(
        null,
    );

    function handleReview(grant: BreakGlassGrant) {
        setSelectedGrant(grant);
        setReviewOpen(true);
    }

    const columns = useMemo(
        () => getBreakGlassColumns({ onReview: handleReview, t }),
        [t],
    );

    return (
        <div className="space-y-4">
            <Head title={t('breakGlass.pageTitle')} />

            <BreakGlassStatistics statistics={statistics} />

            <DataTable<BreakGlassGrant>
                columns={columns}
                rows={grants.data}
                rowKey={(g) => g.id}
                empty={t('breakGlass.empty')}
                toolbar={
                    <BreakGlassFilters
                        filters={filters}
                        current={grants.data.length}
                        total={grants.total}
                        actions={
                            <div className="flex flex-wrap items-center gap-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="h-8 gap-1.5 text-xs font-medium"
                                    asChild
                                >
                                    <Link href={route('rbac.users.index')}>
                                        <Users className="size-3.5" />
                                        {t('breakGlass.usersLink')}
                                    </Link>
                                </Button>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="h-8 gap-1.5 text-xs font-medium"
                                    asChild
                                >
                                    <Link href={route('rbac.roles.index')}>
                                        <Key className="size-3.5" />
                                        {t('breakGlass.roleMatrixLink')}
                                    </Link>
                                </Button>
                            </div>
                        }
                    />
                }
                footer={
                    <Pagination
                        links={grants.links}
                        from={grants.from}
                        to={grants.to}
                        total={grants.total}
                    />
                }
            />

            <BreakGlassReviewDialog
                grant={selectedGrant}
                open={reviewOpen}
                onOpenChange={setReviewOpen}
            />
        </div>
    );
}
