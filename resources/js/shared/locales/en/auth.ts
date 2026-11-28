import type { auth as idAuth } from '../id/auth';
import type { DeepStringRecord } from '../types';

export const auth: DeepStringRecord<typeof idAuth> = {
    login: {
        headTitle: 'Sign In',
        title: 'Sign In to SIMRS',
        description: 'Use your hospital account credentials',
        emailLabel: 'Email',
        emailPlaceholder: 'name@hospital.org',
        passwordLabel: 'Password',
        forgotPassword: 'Forgot password?',
        rememberMe: 'Remember me on this device',
        submit: 'Sign In',
        submitting: 'Signing in...',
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
