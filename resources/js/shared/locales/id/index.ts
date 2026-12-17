import { appearance } from './appearance';
import { audit } from './audit';
import { auth } from './auth';
import { cashier } from './cashier';
import { common } from './common';
import { dashboard } from './dashboard';
import { diagnostics } from './diagnostics';
import { errors } from './errors';
import { inpatient } from './inpatient';
import { inventory } from './inventory';
import { masterData } from './master-data';
import { medicalRecord } from './medical-record';
import { navigation } from './navigation';
import { pharmacy } from './pharmacy';
import { rbac } from './rbac';
import { registration } from './registration';
import { settings } from './settings';
import { welcome } from './welcome';

export const id = {
    common,
    navigation,
    auth,
    welcome,
    errors,
    appearance,
    settings,
    dashboard,
    masterData,
    registration,
    medicalRecord,
    inpatient,
    diagnostics,
    pharmacy,
    inventory,
    cashier,
    rbac,
    audit,
} as const;
