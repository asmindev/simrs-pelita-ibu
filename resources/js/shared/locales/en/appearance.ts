import type { appearance as idAppearance } from '../id/appearance';
import type { DeepStringRecord } from '../types';

export const appearance: DeepStringRecord<typeof idAppearance> = {
    global: {
        headTitle: 'System Appearance Theme — SIMRS',
        title: 'System Appearance Theme',
        description:
            'Choose the color palette used by all application users, including the login page.',
        cardTitle: 'Global Color Palette',
        cardDescription:
            'Changes apply to every user who follows the hospital theme.',
        submit: 'Save Global Theme',
    },
    account: {
        headTitle: 'Account Appearance — SIMRS',
        title: 'Account Appearance',
        description:
            'Set light/dark mode and a personal color palette for your account.',
        cardTitle: 'Appearance Preferences',
        cardDescription:
            'Preferences are stored in your account so they sync across devices.',
        modeTitle: 'Appearance mode',
        modeDescription: 'Choose light, dark, or follow your device setting.',
        paletteTitle: 'Account color palette',
        paletteDescription:
            'Pick a personal palette or follow the palette set by the hospital.',
        submit: 'Save Account Palette',
        inheritHint: 'Follow the hospital theme ({{preset}}).',
    },
    mode: {
        light: 'Light',
        dark: 'Dark',
        system: 'System',
        lightDescription: 'Always use light mode',
        darkDescription: 'Always use dark mode',
        systemDescription: 'Follow device preference',
    },
    presets: {
        title: 'Color Palette',
        description: 'Choose one of the available palettes.',
        inherit: 'Follow the hospital theme',
        inheritHint: 'Follow the global palette ({{preset}}).',
        selected: 'Selected',
        light: 'Light',
        dark: 'Dark',
    },
    custom: {
        optionLabel: 'Custom Colors',
        optionDescription: 'Set your own primary, accent, and background',
        title: 'Custom Colors',
        description:
            'Adjust the base colors for light and dark mode. Other colors are derived automatically to keep contrast accessible.',
        light: 'Light Mode',
        dark: 'Dark Mode',
        primary: 'Primary color',
        accent: 'Accent color',
        background: 'Background color',
        radius: 'Corner radius',
        radiusUnit: 'px',
        hexPlaceholder: '#RRGGBB',
    },
    preview: {
        title: 'Preview',
        description: 'Preview how the palette looks in light and dark mode.',
        light: 'Light Mode',
        dark: 'Dark Mode',
        sampleTitle: 'Visit Summary',
        sampleDescription: 'Example interface component preview.',
        sampleAction: 'Save',
        sampleSecondary: 'Cancel',
        sampleBadge: 'Scheduled',
        sampleLabel: 'Patient',
        sampleValue: 'Ani Lestari',
        navDashboard: 'Dashboard',
        navPatients: 'Patients',
        navSettings: 'Settings',
    },
};
