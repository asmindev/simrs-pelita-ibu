import type { errors as idErrors } from '../id/errors';
import type { DeepStringRecord } from '../types';

export const errors: DeepStringRecord<typeof idErrors> = {
    forbidden: {
        title: 'Access denied',
        description: 'You do not have permission to view this page.',
    },
    notFound: {
        title: 'Page not found',
        description: 'The page you are looking for is unavailable.',
    },
    serverError: {
        title: 'Something went wrong',
        description: 'A server error occurred. Please try again.',
    },
};
