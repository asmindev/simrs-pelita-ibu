import { Check, Globe } from 'lucide-react';

import { cn } from '@/shared/lib/utils';
import type { ThemePreset, ThemeVariables } from '@/shared/types/theme';

type Props = {
    name: string;
    legend: string;
    description?: string;
    presets: ThemePreset[];
    value: string | null;
    onChange: (value: string | null) => void;
    allowInherit?: boolean;
    inheritLabel?: string;
    inheritDescription?: string;
    error?: string;
};

function PresetSwatches({ variables }: { variables: ThemeVariables }) {
    const background = variables['--background'];
    const primary = variables['--primary'];
    const accent = variables['--accent'];

    return (
        <div
            aria-hidden="true"
            className="flex h-9 overflow-hidden rounded-lg border border-border"
        >
            <span className="w-1/2" style={{ backgroundColor: background }} />
            <span className="w-1/4" style={{ backgroundColor: primary }} />
            <span className="w-1/4" style={{ backgroundColor: accent }} />
        </div>
    );
}

export function ThemePresetPicker({
    name,
    legend,
    description,
    presets,
    value,
    onChange,
    allowInherit = false,
    inheritLabel,
    inheritDescription,
    error,
}: Props) {
    return (
        <fieldset className="space-y-3">
            <div className="space-y-1">
                <legend className="text-sm font-medium text-foreground">
                    {legend}
                </legend>
                {description && (
                    <p className="text-xs text-muted-foreground">
                        {description}
                    </p>
                )}
            </div>

            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {allowInherit && (
                    <label
                        className={cn(
                            'relative flex cursor-pointer flex-col gap-2 rounded-xl border bg-card p-3 transition-colors focus-within:ring-2 focus-within:ring-ring/50',
                            value === null
                                ? 'border-primary ring-2 ring-primary/20'
                                : 'border-border hover:border-primary/40 hover:bg-muted/40',
                        )}
                    >
                        <input
                            type="radio"
                            name={name}
                            value=""
                            className="sr-only"
                            checked={value === null}
                            onChange={() => onChange(null)}
                        />
                        <div className="flex items-center justify-between gap-2">
                            <span className="flex size-8 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                                <Globe className="size-4" />
                            </span>
                            {value === null && (
                                <Check className="size-4 text-primary" />
                            )}
                        </div>
                        <div className="space-y-0.5">
                            <span className="block text-sm font-medium text-foreground">
                                {inheritLabel}
                            </span>
                            {inheritDescription && (
                                <span className="block text-xs text-muted-foreground">
                                    {inheritDescription}
                                </span>
                            )}
                        </div>
                    </label>
                )}

                {presets.map((preset) => {
                    const isSelected = value === preset.key;

                    return (
                        <label
                            key={preset.key}
                            className={cn(
                                'relative flex cursor-pointer flex-col gap-2 rounded-xl border bg-card p-3 transition-colors focus-within:ring-2 focus-within:ring-ring/50',
                                isSelected
                                    ? 'border-primary ring-2 ring-primary/20'
                                    : 'border-border hover:border-primary/40 hover:bg-muted/40',
                            )}
                        >
                            <input
                                type="radio"
                                name={name}
                                value={preset.key}
                                className="sr-only"
                                checked={isSelected}
                                onChange={() => onChange(preset.key)}
                            />
                            <div className="grid grid-cols-2 gap-1.5">
                                <PresetSwatches variables={preset.light} />
                                <PresetSwatches variables={preset.dark} />
                            </div>
                            <div className="flex items-center justify-between gap-2">
                                <span className="text-sm font-medium text-foreground">
                                    {preset.label}
                                </span>
                                {isSelected && (
                                    <Check className="size-4 shrink-0 text-primary" />
                                )}
                            </div>
                        </label>
                    );
                })}
            </div>

            {error && <p className="text-xs text-destructive">{error}</p>}
        </fieldset>
    );
}
