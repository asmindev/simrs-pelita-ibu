import type { settings as idSettings } from '../id/settings';
import type { DeepStringRecord } from '../types';

export const settings: DeepStringRecord<typeof idSettings> = {
    headTitle: 'System Settings & Facility Profile — SIMRS',
    tabs: {
        branding: 'Branding & Appearance',
        facility: 'Facility Profile',
        print: 'Letterhead & Document Print',
    },
    branding: {
        cardTitle: 'Application Identity & Logo',
        appNameLabel: 'Application Name',
        appNamePlaceholder: 'Example: SIMRS Pelita Ibu',
        appNameHint:
            'Displayed in browser tab, top sidebar, and across the system.',
        appTaglineLabel: 'Application Tagline / Subtitle',
        appTaglinePlaceholder:
            'Example: Hospital Management Information System',
        appTaglineHint:
            'Short description shown below the sidebar application name.',
        logoLabel: 'Application & Document Logo',
        logoDescription:
            'PNG, JPG, or SVG format (Max 2MB). Shown in sidebar and printed receipts.',
        logoAlt: 'Logo Preview',
        chooseLogo: 'Choose Logo File',
        faviconLabel: 'Browser Tab Favicon',
        faviconDescription:
            'ICO, PNG, or SVG format (Max 1MB). Browser window tab icon.',
        faviconAlt: 'Favicon Preview',
        chooseFavicon: 'Choose Favicon File',
    },
    facility: {
        cardTitle: 'Facility Details & Official Contact',
        hospitalNameLabel: 'Hospital / Facility Name',
        hospitalNamePlaceholder: 'Example: Pelita Ibu Hospital',
        hospitalCodeLabel: 'Facility Code (MoH / BPJS)',
        hospitalCodePlaceholder: 'Example: 7371001',
        licenseNumberLabel: 'Operating License Number',
        licenseNumberPlaceholder: 'Example: 503/001/IO-RS/DPMPTSP',
        phoneLabel: 'Phone Number / Hotline',
        phonePlaceholder: 'Example: (0411) 872222',
        emailLabel: 'Official Email',
        emailPlaceholder: 'Example: info@pelita-ibu.ac.id',
        addressLabel: 'Full Address',
        addressPlaceholder: 'Street, number, district...',
        cityLabel: 'City / Regency',
        cityPlaceholder: 'Example: Makassar',
        provinceLabel: 'Province',
        provincePlaceholder: 'Example: South Sulawesi',
        postalCodeLabel: 'Postal Code',
        postalCodePlaceholder: 'Example: 90222',
    },
    print: {
        cardTitle: 'Letterhead & Print Document Format',
        headerLabel: 'Official Document Header',
        headerHint:
            'Top header text for printed receipts, prescriptions, and clinical reports.',
        headerPlaceholder:
            'PELITA IBU GENERAL HOSPITAL\nJl. Kemerdekaan KM. 12 No. 8, Phone. (0411) 872222',
        footerLabel: 'Document Footer Note',
        footerHint:
            'Closing note printed on cashier receipts or pharmacy dispensing slips.',
        footerPlaceholder:
            'Get well soon. Keep this receipt as valid proof of payment.',
    },
    submit: 'Save Settings Changes',
    submitting: 'Saving...',
};
