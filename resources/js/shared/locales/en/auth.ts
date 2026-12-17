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
};
