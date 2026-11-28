export type Locale = 'id' | 'en';

export const SUPPORTED_LOCALES: readonly Locale[] = ['id', 'en'] as const;

export const DEFAULT_LOCALE: Locale = 'id';

export type DeepStringRecord<T> = {
    [K in keyof T]: T[K] extends string ? string : DeepStringRecord<T[K]>;
};
