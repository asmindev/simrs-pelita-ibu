import type { dashboard as idDashboard } from '../id/dashboard';
import type { DeepStringRecord } from '../types';

export const dashboard: DeepStringRecord<typeof idDashboard> = {
    headTitle: 'Operational Dashboard — SIMRS',
    header: {
        title: 'Operational Dashboard',
        subtitle:
            'Monitor patient flow, unit workloads, and billing activity today.',
        revenue: 'Revenue',
        fullAccess: 'Full Access',
    },
    roles: {
        'super-admin': 'Super Admin',
        admin: 'Admin',
        registration: 'Registration',
        doctor: 'Doctor',
        nurse: 'Nurse',
        pharmacist: 'Pharmacist',
        cashier: 'Cashier',
        'lab-analyst': 'Lab Analyst',
        radiographer: 'Radiographer',
        management: 'Management',
        auditor: 'Auditor',
    },
    pipeline: {
        registration: 'Registration',
        registrationSub: 'visits today',
        doctorQueue: 'Doctor Queue',
        doctorQueueSub: '{{count}} in consultation',
        diagnostics: 'Diagnostics',
        diagnosticsSub: 'orders awaiting results',
        pharmacy: 'Pharmacy & Rx',
        pharmacySub: 'prescriptions to review',
        cashier: 'Cashier & Billing',
        cashierSub: 'unpaid invoices',
        inpatient: 'Inpatient (BOR)',
        inpatientSub: '{{occupied}}/{{total}} beds occupied',
        critical: 'Critical',
    },
    actionFeed: {
        title: 'Tasks & Patients Requiring Action',
        subtitle:
            'Queue ordered automatically by arrival time and your active role.',
        activeCount: '{{count}} active',
        emptyTitle: 'All tasks completed',
        emptyDescription:
            'There are no patients or queues currently awaiting your action.',
    },
    beds: {
        title: 'Inpatient Bed Occupancy',
        availableBadge: '{{count}} available',
        borLabel: 'BOR',
        total: 'Total',
        occupied: 'Occupied',
        available: 'Available',
    },
    doctors: {
        title: "Today's Active Doctors",
        scheduleCount: '{{count}} schedules',
        empty: 'No doctor schedules for today.',
    },
    unitQueue: {
        title: 'Queue & Clinic Workload Monitoring',
        description:
            "Today's outpatient clinic and emergency department queue status.",
        searchPlaceholder: 'Search clinic or doctor...',
        empty: 'No clinic queue activity recorded today.',
        columns: {
            unit: 'Unit / Clinic',
            doctor: 'Doctor on Duty',
            waiting: 'Waiting',
            serving: 'Serving',
            completed: 'Completed',
            total: 'Total Visits',
        },
    },
    financial: {
        title: "Today's Billing & Guarantor Summary",
        description:
            'Summary of outpatient and inpatient invoices grouped by guarantor.',
        searchPlaceholder: 'Search guarantor...',
        empty: 'No cashier invoice transactions recorded today.',
        columns: {
            guarantor: 'Guarantor',
            count: 'Invoices',
            billed: 'Total Billed',
            paid: 'Amount Paid',
            status: 'Status',
        },
    },
};
