import { Monitor, Moon, Sun } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { useAppearance, type Appearance } from '@/shared/hooks/use-appearance';
import { cn } from '@/shared/lib/utils';

export function AppearanceModePicker() {
    const { t } = useTranslation('appearance');
    const { appearance, updateAppearance } = useAppearance();

    const options: Array<{
        value: Appearance;
        label: string;
        description: string;
        icon: typeof Sun;
    }> = [
        {
            value: 'light',
            label: t('mode.light'),
            description: t('mode.lightDescription'),
            icon: Sun,
        },
        {
            value: 'dark',
            label: t('mode.dark'),
            description: t('mode.darkDescription'),
            icon: Moon,
        },
        {
            value: 'system',
            label: t('mode.system'),
            description: t('mode.systemDescription'),
            icon: Monitor,
        },
    ];

    return (
        <div
            role="radiogroup"
            aria-label={t('account.modeTitle')}
            className="grid gap-3 sm:grid-cols-3"
        >
            {options.map((option) => {
                const Icon = option.icon;
                const isActive = appearance === option.value;

                return (
                    <button
                        key={option.value}
                        type="button"
                        role="radio"
                        aria-checked={isActive}
                        onClick={() => updateAppearance(option.value)}
                        className={cn(
                            'flex flex-col items-start gap-2 rounded-xl border bg-card p-3 text-left transition-colors focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none',
                            isActive
                                ? 'border-primary ring-2 ring-primary/20'
                                : 'border-border hover:border-primary/40 hover:bg-muted/40',
                        )}
                    >
                        <span
                            className={cn(
                                'flex size-8 items-center justify-center rounded-lg',
                                isActive
                                    ? 'bg-primary text-primary-foreground'
                                    : 'bg-muted text-muted-foreground',
                            )}
                        >
                            <Icon className="size-4" />
                        </span>
                        <span className="text-sm font-medium text-foreground">
                            {option.label}
                        </span>
                        <span className="text-xs text-muted-foreground">
                            {option.description}
                        </span>
                    </button>
                );
            })}
        </div>
    );
}
