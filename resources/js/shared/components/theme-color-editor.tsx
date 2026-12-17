import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { isHexColor } from '@/shared/lib/theme';
import type { ThemeBaseTokens, ThemeMode } from '@/shared/types/theme';
import { Input } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';

type Props = {
    light: ThemeBaseTokens;
    dark: ThemeBaseTokens;
    onChange: (
        mode: ThemeMode,
        token: keyof ThemeBaseTokens,
        value: string | number,
    ) => void;
    errors?: Record<string, string | undefined>;
};

type FieldProps = {
    id: string;
    label: string;
    value: string;
    onChange: (value: string) => void;
    error?: string;
};

function HexColorField({ id, label, value, onChange, error }: FieldProps) {
    const { t } = useTranslation('appearance');
    const [text, setText] = useState(value);

    useEffect(() => {
        setText(value);
    }, [value]);

    function handleTextChange(next: string) {
        setText(next);

        if (isHexColor(next)) {
            onChange(next);
        }
    }

    function handleBlur() {
        if (!isHexColor(text)) {
            setText(value);
        }
    }

    return (
        <div className="space-y-1.5">
            <Label htmlFor={id}>{label}</Label>
            <div className="flex items-center gap-2">
                <span className="relative inline-flex size-8 shrink-0 overflow-hidden rounded-lg border border-input bg-muted">
                    <input
                        id={`${id}-picker`}
                        type="color"
                        value={value}
                        onChange={(event) => onChange(event.target.value)}
                        aria-label={label}
                        className="absolute inset-0 size-full cursor-pointer opacity-0"
                    />
                    <span
                        aria-hidden="true"
                        className="pointer-events-none size-full"
                        style={{ backgroundColor: value }}
                    />
                </span>
                <Input
                    id={id}
                    value={text}
                    onChange={(event) => handleTextChange(event.target.value)}
                    onBlur={handleBlur}
                    maxLength={7}
                    spellCheck={false}
                    placeholder={t('custom.hexPlaceholder')}
                    aria-invalid={Boolean(error)}
                    className="font-mono"
                />
            </div>
            {error && <p className="text-xs text-destructive">{error}</p>}
        </div>
    );
}

type RadiusFieldProps = {
    id: string;
    label: string;
    value: number;
    onChange: (value: number) => void;
    error?: string;
};

function RadiusField({ id, label, value, onChange, error }: RadiusFieldProps) {
    const { t } = useTranslation('appearance');

    return (
        <div className="space-y-1.5">
            <Label htmlFor={id}>{label}</Label>
            <div className="flex items-center gap-2">
                <input
                    id={id}
                    type="range"
                    min={0}
                    max={20}
                    step={1}
                    value={value}
                    onChange={(event) => onChange(Number(event.target.value))}
                    className="h-8 min-w-0 flex-1 cursor-pointer accent-primary"
                />
                <div className="flex shrink-0 items-center gap-1">
                    <Input
                        type="number"
                        min={0}
                        max={20}
                        step={1}
                        value={value}
                        onChange={(event) => {
                            const next = Number(event.target.value);

                            if (
                                Number.isInteger(next) &&
                                next >= 0 &&
                                next <= 20
                            ) {
                                onChange(next);
                            }
                        }}
                        aria-label={label}
                        className="w-16 text-center"
                    />
                    <span className="text-xs text-muted-foreground">
                        {t('custom.radiusUnit')}
                    </span>
                </div>
            </div>
            {error && <p className="text-xs text-destructive">{error}</p>}
        </div>
    );
}

type ModePanelProps = {
    mode: ThemeMode;
    title: string;
    tokens: ThemeBaseTokens;
    onChange: (
        mode: ThemeMode,
        token: keyof ThemeBaseTokens,
        value: string | number,
    ) => void;
    errors?: Record<string, string | undefined>;
};

function ModePanel({ mode, title, tokens, onChange, errors }: ModePanelProps) {
    const { t } = useTranslation('appearance');

    return (
        <fieldset className="space-y-3 rounded-xl border border-border bg-muted/30 p-3">
            <legend className="px-1 text-xs font-semibold tracking-wide text-foreground uppercase">
                {title}
            </legend>
            <div className="grid gap-3 sm:grid-cols-2">
                <HexColorField
                    id={`theme-${mode}-primary`}
                    label={t('custom.primary')}
                    value={tokens.primary}
                    onChange={(value) => onChange(mode, 'primary', value)}
                    error={errors?.[`theme_overrides.${mode}.primary`]}
                />
                <HexColorField
                    id={`theme-${mode}-accent`}
                    label={t('custom.accent')}
                    value={tokens.accent}
                    onChange={(value) => onChange(mode, 'accent', value)}
                    error={errors?.[`theme_overrides.${mode}.accent`]}
                />
                <HexColorField
                    id={`theme-${mode}-background`}
                    label={t('custom.background')}
                    value={tokens.background}
                    onChange={(value) => onChange(mode, 'background', value)}
                    error={errors?.[`theme_overrides.${mode}.background`]}
                />
                <RadiusField
                    id={`theme-${mode}-radius`}
                    label={t('custom.radius')}
                    value={tokens.radius}
                    onChange={(value) => onChange(mode, 'radius', value)}
                    error={errors?.[`theme_overrides.${mode}.radius`]}
                />
            </div>
        </fieldset>
    );
}

export function ThemeColorEditor({ light, dark, onChange, errors }: Props) {
    const { t } = useTranslation('appearance');

    return (
        <section className="space-y-3">
            <div className="space-y-1">
                <h3 className="text-sm font-medium text-foreground">
                    {t('custom.title')}
                </h3>
                <p className="text-xs text-muted-foreground">
                    {t('custom.description')}
                </p>
            </div>
            <div className="grid gap-3 lg:grid-cols-2">
                <ModePanel
                    mode="light"
                    title={t('custom.light')}
                    tokens={light}
                    onChange={onChange}
                    errors={errors}
                />
                <ModePanel
                    mode="dark"
                    title={t('custom.dark')}
                    tokens={dark}
                    onChange={onChange}
                    errors={errors}
                />
            </div>
        </section>
    );
}
