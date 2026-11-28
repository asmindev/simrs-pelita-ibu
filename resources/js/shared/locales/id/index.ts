import { auth } from './auth';
import { common } from './common';
import { dashboard } from './dashboard';
import { diagnostics } from './diagnostics';
import { errors } from './errors';
import { inpatient } from './inpatient';
import { masterData } from './master-data';
import { medicalRecord } from './medical-record';
import { navigation } from './navigation';
import { registration } from './registration';
import { settings } from './settings';
import { welcome } from './welcome';

export const id = {
    common,
    navigation,
    auth,
    welcome,
    errors,
    settings,
    dashboard,
    masterData,
    registration,
    medicalRecord,
    inpatient,
    diagnostics,
} as const;
