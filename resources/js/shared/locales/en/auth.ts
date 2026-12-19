import type { auth as idAuth } from '../id/auth';
import type { DeepStringRecord } from '../types';

export const auth: DeepStringRecord<typeof idAuth> = {
    login: {
        headTitle: 'Sign In',
        welcomeTitle: 'Sign in to SIMRS',
        description: 'Use your hospital staff account to continue.',
        emailLabel: 'Email',
        emailPlaceholder: 'name@hospital.org',
        passwordLabel: 'Password',
        showPassword: 'Show password',
        hidePassword: 'Hide password',
        forgotPassword: 'Forgot password?',
        rememberMe: 'Remember me on this device',
        submit: 'Sign In',
        submitting: 'Signing in...',
        watchTutorial: 'Watch Video Tutorial',
        brandTitle: 'Clear patient records, from registration to billing.',
        brandDescription:
            'Registration, medical records, inpatient care, pharmacy, and cashiering connect in one workflow.',
        featureRecordsTitle: 'Integrated medical records',
        featureRecordsDescription:
            'Visit history, diagnoses, and patient treatments stay in one record.',
        featureScheduleTitle: 'Queues and schedules',
        featureScheduleDescription:
            'Registration, doctor schedules, and unit queues follow the same data.',
        featureBillingTitle: 'Pharmacy and cashier',
        featureBillingDescription:
            'Prescriptions, medicine stock, and patient bills are recorded without re-entry.',
        secureNote:
            'For authorized hospital staff only. Every action is recorded in the audit log.',
        copyright: '© {{year}} {{app}}. All rights reserved.',
    },
    forgotPassword: {
        headTitle: 'Forgot Password',
        title: 'Forgot Password',
        description:
            'Enter your account email. We will send you a link to reset your password.',
        emailLabel: 'Email',
        emailPlaceholder: 'name@hospital.org',
        submit: 'Send Reset Link',
        submitting: 'Sending...',
        backToLogin: 'Back to sign in',
    },
    resetPassword: {
        headTitle: 'Reset Password',
        title: 'Reset Password',
        description: 'Set a new password for your hospital account',
        emailLabel: 'Email',
        passwordLabel: 'New Password',
        confirmPasswordLabel: 'Confirm New Password',
        submit: 'Save New Password',
        submitting: 'Saving...',
        backToLogin: 'Back to sign in',
    },
    tutorial: {
        headTitle: 'SIMRS Video Tutorial',
        badge: 'User Guide',
        title: 'Patient Care Workflow Video Tutorial',
        description:
            'Complete narrated walkthrough from patient intake at registration, clinical examination by the doctor (EMR), to cashier payment.',
        durationBadge: 'Duration 1:38 • 3 Key Roles',
        backToLogin: 'Back to Sign In',
        downloadLabel: 'Download Video (MP4)',
        unsupportedVideo: 'Your browser does not support HTML5 video playback.',
        stepsTitle: 'Workflow Summary',
        step1Title: '1. Registration Officer',
        step1Desc:
            'Register patient visit to the polyclinic, issue queue ticket, call the patient, and start service.',
        step2Title: '2. Polyclinic Doctor (EMR)',
        step2Desc:
            'Record vital signs & SOAP notes, finalize medical records, add ICD-10 diagnoses & ICD-9 procedures, and complete consultation.',
        step3Title: '3. Cashier & Billing',
        step3Desc:
            'Review itemized billing, process cash payment until settled, and inspect payment receipt history.',
    },
};
