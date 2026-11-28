import { useForm } from '@inertiajs/react';
import { AlertCircle, Lock, Plus, ShieldAlert } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { route } from '@/shared/lib/route';
import { Badge } from '@/shared/ui/badge';
import { Button } from '@/shared/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
import { Label } from '@/shared/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/shared/ui/select';
import { Textarea } from '@/shared/ui/textarea';

import type {
    EncounterWithEmr,
    SensitiveCategory,
} from '../../types/medical-record';

type Props = {
    encounter: EncounterWithEmr;
};

export function SensitiveNoteBox({ encounter }: Props) {
    const { t } = useTranslation('medicalRecord');
    const canView = encounter.can_view_sensitive;
    const sensitiveNotes = encounter.sensitive_notes || [];

    const { data, setData, post, processing, errors, reset } = useForm({
        category: 'psychiatry' as SensitiveCategory,
        content: '',
    });

    const handleAdd = (e: React.FormEvent) => {
        e.preventDefault();
        post(
            route(
                'medical-record.encounters.sensitive-notes.store',
                encounter.id,
            ),
            {
                preserveScroll: true,
                onSuccess: () => {
                    reset();
                },
            },
        );
    };

    const getCategoryLabel = (category: string) => {
        switch (category) {
            case 'psychiatry':
                return t('encounter.sensitiveNotes.categories.psychiatry');
            case 'hiv':
                return t('encounter.sensitiveNotes.categories.hiv');
            case 'substance_use':
                return t('encounter.sensitiveNotes.categories.substance_use');
            case 'domestic_violence':
                return t(
                    'encounter.sensitiveNotes.categories.domestic_violence',
                );
            case 'other':
                return t('encounter.sensitiveNotes.categories.other');
            default:
                return t('encounter.sensitiveNotes.categories.default');
        }
    };

    if (!canView) {
        return (
            <Card className="border-border bg-card">
                <CardContent className="flex flex-col items-center justify-center p-8 text-center">
                    <div className="mb-3 flex size-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
                        <Lock className="size-6" />
                    </div>
                    <h3 className="text-base font-semibold text-foreground">
                        {t('encounter.sensitiveNotes.restrictedTitle')}
                    </h3>
                    <p className="mt-1 max-w-md text-xs text-muted-foreground">
                        {t('encounter.sensitiveNotes.restrictedDesc')}
                    </p>
                </CardContent>
            </Card>
        );
    }

    return (
        <div className="space-y-6">
            {/* Banner Peringatan Kerahasiaan */}
            <div className="flex items-center gap-3 rounded-lg border border-border bg-muted/40 p-4">
                <ShieldAlert className="size-5 shrink-0 text-primary" />
                <div className="text-xs text-muted-foreground">
                    <strong className="text-foreground">
                        {t('encounter.sensitiveNotes.confidentialityTitle')}
                    </strong>{' '}
                    {t('encounter.sensitiveNotes.confidentialityDesc')}
                </div>
            </div>

            {/* Form Tambah Catatan Sensitif */}
            <Card className="border-border bg-card">
                <CardHeader className="pb-3">
                    <CardTitle className="text-base font-semibold text-foreground">
                        {t('encounter.sensitiveNotes.addCardTitle')}
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleAdd} className="space-y-4">
                        <div className="space-y-1">
                            <Label htmlFor="category">
                                {t('encounter.sensitiveNotes.categoryLabel')}
                            </Label>
                            <Select
                                value={data.category}
                                onValueChange={(val) =>
                                    setData(
                                        'category',
                                        val as SensitiveCategory,
                                    )
                                }
                            >
                                <SelectTrigger id="category">
                                    <SelectValue
                                        placeholder={t(
                                            'encounter.sensitiveNotes.categoryPlaceholder',
                                        )}
                                    />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="psychiatry">
                                        {t(
                                            'encounter.sensitiveNotes.categoryOptions.psychiatry',
                                        )}
                                    </SelectItem>
                                    <SelectItem value="hiv">
                                        {t(
                                            'encounter.sensitiveNotes.categoryOptions.hiv',
                                        )}
                                    </SelectItem>
                                    <SelectItem value="substance_use">
                                        {t(
                                            'encounter.sensitiveNotes.categoryOptions.substance_use',
                                        )}
                                    </SelectItem>
                                    <SelectItem value="domestic_violence">
                                        {t(
                                            'encounter.sensitiveNotes.categoryOptions.domestic_violence',
                                        )}
                                    </SelectItem>
                                    <SelectItem value="other">
                                        {t(
                                            'encounter.sensitiveNotes.categoryOptions.other',
                                        )}
                                    </SelectItem>
                                </SelectContent>
                            </Select>
                            {errors.category && (
                                <p className="text-xs text-destructive">
                                    {errors.category}
                                </p>
                            )}
                        </div>

                        <div className="space-y-1">
                            <Label htmlFor="sens_content">
                                {t('encounter.sensitiveNotes.contentLabel')}
                            </Label>
                            <Textarea
                                id="sens_content"
                                rows={4}
                                placeholder={t(
                                    'encounter.sensitiveNotes.contentPlaceholder',
                                )}
                                value={data.content}
                                onChange={(e) =>
                                    setData('content', e.target.value)
                                }
                            />
                            {errors.content && (
                                <p className="text-xs text-destructive">
                                    {errors.content}
                                </p>
                            )}
                        </div>

                        <div className="flex justify-end">
                            <Button type="submit" disabled={processing}>
                                <Plus className="mr-1.5 size-4" />
                                {processing
                                    ? t('encounter.sensitiveNotes.submitting')
                                    : t('encounter.sensitiveNotes.submit')}
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>

            {/* Daftar Catatan Sensitif */}
            <Card className="border-border bg-card">
                <CardHeader className="pb-3">
                    <CardTitle className="text-base font-semibold text-foreground">
                        {t('encounter.sensitiveNotes.listTitle', {
                            count: sensitiveNotes.length,
                        })}
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                    {sensitiveNotes.length === 0 ? (
                        <div className="py-6 text-center text-xs text-muted-foreground">
                            <AlertCircle className="mx-auto mb-1 size-5 text-muted-foreground" />
                            {t('encounter.sensitiveNotes.empty')}
                        </div>
                    ) : (
                        sensitiveNotes.map((note) => (
                            <div
                                key={note.id}
                                className="space-y-2 rounded-lg border border-border bg-background p-4"
                            >
                                <div className="flex items-center justify-between">
                                    <Badge
                                        variant="outline"
                                        className="text-xs"
                                    >
                                        {getCategoryLabel(note.category)}
                                    </Badge>
                                    <span className="text-xs text-muted-foreground">
                                        {new Date(
                                            note.created_at,
                                        ).toLocaleString('id-ID')}
                                    </span>
                                </div>
                                <p className="text-sm whitespace-pre-wrap text-foreground">
                                    {note.content}
                                </p>
                                {note.created_by_user && (
                                    <div className="text-xs text-muted-foreground">
                                        {t(
                                            'encounter.sensitiveNotes.recordedBy',
                                            {
                                                name: note.created_by_user.name,
                                            },
                                        )}
                                    </div>
                                )}
                            </div>
                        ))
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
