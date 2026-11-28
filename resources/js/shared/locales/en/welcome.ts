import type { welcome as idWelcome } from '../id/welcome';
import type { DeepStringRecord } from '../types';

export const welcome: DeepStringRecord<typeof idWelcome> = {
    headTitle: 'Welcome',
    description:
        'Integrated Hospital Management Information System for clinical care, medical records, and administration.',
    enterSystem: 'Sign In to System',
    staffOnlyNotice:
        'Restricted to authorized hospital medical and administrative staff',
};
