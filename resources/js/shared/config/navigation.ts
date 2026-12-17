import {
    ArrowLeftRight,
    BedDouble,
    Blocks,
    Boxes,
    Building2,
    ClipboardList,
    Database,
    FileText,
    FlaskConical,
    Key,
    Layers,
    LayoutDashboard,
    Package,
    Palette,
    Pill,
    Receipt,
    Settings,
    ShieldAlert,
    ShieldCheck,
    Stethoscope,
    Users,
} from 'lucide-react';

import type { NavItem, NavSection } from '@/shared/types/navigation';

export const navigation: NavItem[] = [
    {
        titleKey: 'items.dashboard',
        routeName: 'dashboard',
        icon: LayoutDashboard,
    },
    {
        titleKey: 'items.masterData',
        routeName: 'master-data.index',
        icon: Database,
        permission: [
            'master-data.patient.view',
            'master-data.doctor.view',
            'master-data.unit.view',
            'master-data.guarantor.view',
            'master-data.tariff.view',
        ] as const,
    },
    {
        titleKey: 'items.registration',
        routeName: 'registration.index',
        icon: ClipboardList,
        permission: 'registration.visit.view',
    },
    {
        titleKey: 'items.medicalRecord',
        routeName: 'medical-record.index',
        icon: Stethoscope,
        permission: 'medical-record.encounter.view',
    },
    {
        titleKey: 'items.pharmacy',
        routeName: 'pharmacy.index',
        icon: Pill,
        permission: 'pharmacy.prescription.view',
    },
    {
        titleKey: 'items.products',
        routeName: 'inventory.warehouses.index',
        icon: Blocks,
        permission: [
            'pharmacy.stock.view',
            'master-data.product.view',
        ] as const,
    },
    {
        titleKey: 'items.cashier',
        routeName: 'cashier.index',
        icon: Receipt,
        permission: 'cashier.invoice.view',
    },
    {
        titleKey: 'items.diagnostics',
        routeName: 'diagnostics.index',
        icon: FlaskConical,
        permission: 'diagnostics.order.view',
    },
    {
        titleKey: 'items.inpatient',
        routeName: 'inpatient.index',
        icon: BedDouble,
        permission: 'inpatient.admission.view',
    },
    {
        titleKey: 'items.rolesPermissions',
        routeName: 'rbac.index',
        icon: ShieldCheck,
        permission: 'rbac.user.view',
    },
];

export const navigationSections: NavSection[] = [
    {
        labelKey: 'sections.main',
        items: [
            {
                titleKey: 'items.dashboard',
                routeName: 'dashboard',
                icon: LayoutDashboard,
            },
        ],
    },
    {
        labelKey: 'sections.masterData',
        items: [
            {
                titleKey: 'items.patients',
                routeName: 'master-data.patients.index',
                icon: Users,
                permission: 'master-data.patient.view',
            },
            {
                titleKey: 'items.doctors',
                routeName: 'master-data.doctors.index',
                icon: Stethoscope,
                permission: 'master-data.doctor.view',
            },
            {
                titleKey: 'items.units',
                routeName: 'master-data.units.index',
                icon: Building2,
                permission: 'master-data.unit.view',
            },
            {
                titleKey: 'items.guarantors',
                routeName: 'master-data.guarantors.index',
                icon: ShieldCheck,
                permission: 'master-data.guarantor.view',
            },
            {
                titleKey: 'items.tariffs',
                routeName: 'master-data.tariffs.index',
                icon: Receipt,
                permission: 'master-data.tariff.view',
            },
        ],
    },
    {
        labelKey: 'sections.service',
        items: [
            {
                titleKey: 'items.registration',
                routeName: 'registration.index',
                icon: ClipboardList,
                permission: 'registration.visit.view',
                items: [
                    {
                        titleKey: 'items.newRegistration',
                        routeName: 'registration.visits.create',
                        permission: 'registration.visit.create',
                    },
                    {
                        titleKey: 'items.visitHistory',
                        routeName: 'registration.visits.index',
                        permission: 'registration.visit.view',
                    },
                ],
            },
            {
                titleKey: 'items.medicalRecord',
                routeName: 'medical-record.index',
                icon: Stethoscope,
                permission: 'medical-record.encounter.view',
                items: [
                    {
                        titleKey: 'items.emrExamination',
                        routeName: 'medical-record.index',
                        permission: 'medical-record.encounter.view',
                    },
                    {
                        titleKey: 'items.specialReports',
                        routeName: 'medical-record.reports.index',
                        permission: 'medical-record.report.view',
                    },
                ],
            },
            {
                titleKey: 'items.inpatient',
                routeName: 'inpatient.index',
                icon: BedDouble,
                permission: 'inpatient.admission.view',
                items: [
                    {
                        titleKey: 'items.patientAdmission',
                        routeName: 'inpatient.admissions.index',
                        permission: 'inpatient.admission.view',
                    },
                    {
                        titleKey: 'items.bedAvailability',
                        routeName: 'inpatient.beds.index',
                        permission: 'inpatient.bed.view',
                    },
                ],
            },
        ],
    },
    {
        labelKey: 'sections.operations',
        items: [
            {
                titleKey: 'items.pharmacy',
                routeName: 'pharmacy.index',
                icon: Pill,
                permission: 'pharmacy.prescription.view',
                items: [
                    {
                        titleKey: 'items.prescriptions',
                        routeName: 'pharmacy.prescriptions.index',
                        permission: 'pharmacy.prescription.view',
                    },
                ],
            },
            {
                titleKey: 'items.cashier',
                routeName: 'cashier.index',
                icon: Receipt,
                permission: 'cashier.invoice.view',
            },
            {
                titleKey: 'items.diagnostics',
                routeName: 'diagnostics.index',
                icon: FlaskConical,
                permission: 'diagnostics.order.view',
            },
        ],
    },
    {
        labelKey: 'sections.inventory',
        items: [
            {
                titleKey: 'items.products',
                routeName: 'master-data.products.index',
                icon: Package,
                permission: 'master-data.product.view',
            },
            {
                titleKey: 'items.warehouses',
                routeName: 'inventory.warehouses.index',
                icon: Blocks,
                permission: 'pharmacy.stock.view',
            },
            {
                titleKey: 'items.productStock',
                routeName: 'inventory.stock.index',
                icon: Boxes,
                permission: 'pharmacy.stock.view',
            },
            {
                titleKey: 'items.stockMoves',
                routeName: 'inventory.moves.index',
                icon: ArrowLeftRight,
                permission: 'pharmacy.stock.view',
            },
            {
                titleKey: 'items.stockValuation',
                routeName: 'inventory.valuation.index',
                icon: Layers,
                permission: 'pharmacy.stock.view',
            },
        ],
    },
    {
        labelKey: 'sections.administration',
        items: [
            {
                titleKey: 'items.usersStaff',
                routeName: 'rbac.users.index',
                icon: Users,
                permission: 'rbac.user.view',
            },
            {
                titleKey: 'items.rolesPermissions',
                routeName: 'rbac.roles.index',
                icon: Key,
                permission: 'rbac.role.view',
            },
            {
                titleKey: 'items.breakGlass',
                routeName: 'rbac.break-glass.index',
                icon: ShieldAlert,
                permission: 'rbac.break-glass.review',
            },
            {
                titleKey: 'items.auditTrail',
                routeName: 'audit.index',
                icon: FileText,
                permission: [
                    'audit.log.view',
                    'audit.patient-access.view',
                ] as const,
                items: [
                    {
                        titleKey: 'items.activityLogs',
                        routeName: 'audit.logs.index',
                        permission: 'audit.log.view',
                    },
                    {
                        titleKey: 'items.medicalRecordAccess',
                        routeName: 'audit.patient-access.index',
                        permission: 'audit.patient-access.view',
                    },
                ],
            },
            {
                titleKey: 'items.systemSettings',
                routeName: 'settings.edit',
                icon: Settings,
                permission: 'rbac.setting.manage',
            },
            {
                titleKey: 'items.themeSettings',
                routeName: 'settings.theme.edit',
                icon: Palette,
                permission: 'rbac.setting.theme',
            },
        ],
    },
];
