import { router, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { useTranslation } from 'react-i18next';

import { FormField } from '@/shared/components/form-field';
import { route } from '@/shared/lib/route';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/shared/ui/select';

import {
    DAY_VALUES,
    type DayValue,
    type DoctorSchedule,
    type DoctorScheduleInput,
    type UnitOption,
} from '../types/doctor';

type Props = {
    doctorId: number;
    schedules: DoctorSchedule[];
    units: UnitOption[];
};

export function DoctorScheduleManager({ doctorId, schedules, units }: Props) {
    const { t } = useTranslation(['masterData', 'common']);
    const { data, setData, post, processing, errors, reset } =
        useForm<DoctorScheduleInput>({
            unit_id: units[0] ? String(units[0].id) : '',
            day_of_week: '1',
            start_time: '08:00',
            end_time: '12:00',
            quota: '',
        });

    function dayLabel(day: number): string {
        return DAY_VALUES.includes(day as DayValue)
            ? t(`enums.days.${day as DayValue}`, { ns: 'common' })
            : String(day);
    }

    function submit(event: FormEvent) {
        event.preventDefault();

        post(route('master-data.doctors.schedules.store', doctorId), {
            preserveScroll: true,
            onSuccess: () => reset(),
        });
    }

    function remove(schedule: DoctorSchedule) {
        if (
            !window.confirm(
                t('doctors.schedule.confirmDelete', {
                    ns: 'masterData',
                    day: dayLabel(schedule.day_of_week),
                    start: schedule.start_time.slice(0, 5),
                    end: schedule.end_time.slice(0, 5),
                }),
            )
        ) {
            return;
        }

        router.delete(
            route('master-data.doctors.schedules.destroy', {
                doctor: doctorId,
                schedule: schedule.id,
            }),
            { preserveScroll: true },
        );
    }

    return (
        <section className="mt-8 max-w-4xl space-y-4">
            <div>
                <h2 className="text-base font-semibold">
                    {t('doctors.schedule.title', { ns: 'masterData' })}
                </h2>
                <p className="text-sm text-muted-foreground">
                    {t('doctors.schedule.description', { ns: 'masterData' })}
                </p>
            </div>

            {units.length === 0 ? (
                <p className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
                    {t('doctors.schedule.noActiveUnits', { ns: 'masterData' })}
                </p>
            ) : (
                <form
                    onSubmit={submit}
                    className="grid gap-3 rounded-lg border p-4 sm:grid-cols-2 lg:grid-cols-6"
                >
                    <FormField
                        label={t('doctors.schedule.unitLabel', {
                            ns: 'masterData',
                        })}
                        htmlFor="schedule-unit"
                        error={errors.unit_id}
                    >
                        <Select
                            value={data.unit_id}
                            onValueChange={(value) => setData('unit_id', value)}
                        >
                            <SelectTrigger id="schedule-unit">
                                <SelectValue
                                    placeholder={t(
                                        'doctors.schedule.unitPlaceholder',
                                        { ns: 'masterData' },
                                    )}
                                />
                            </SelectTrigger>
                            <SelectContent>
                                {units.map((unit) => (
                                    <SelectItem
                                        key={unit.id}
                                        value={String(unit.id)}
                                    >
                                        {unit.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </FormField>

                    <FormField
                        label={t('doctors.schedule.dayLabel', {
                            ns: 'masterData',
                        })}
                        htmlFor="schedule-day"
                        error={errors.day_of_week}
                    >
                        <Select
                            value={data.day_of_week}
                            onValueChange={(value) =>
                                setData('day_of_week', value)
                            }
                        >
                            <SelectTrigger id="schedule-day">
                                <SelectValue
                                    placeholder={t(
                                        'doctors.schedule.dayPlaceholder',
                                        { ns: 'masterData' },
                                    )}
                                />
                            </SelectTrigger>
                            <SelectContent>
                                {DAY_VALUES.map((day) => (
                                    <SelectItem key={day} value={String(day)}>
                                        {dayLabel(day)}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </FormField>

                    <FormField
                        label={t('doctors.schedule.startLabel', {
                            ns: 'masterData',
                        })}
                        htmlFor="schedule-start"
                        error={errors.start_time}
                    >
                        <Input
                            id="schedule-start"
                            type="time"
                            value={data.start_time}
                            onChange={(event) =>
                                setData('start_time', event.target.value)
                            }
                        />
                    </FormField>

                    <FormField
                        label={t('doctors.schedule.endLabel', {
                            ns: 'masterData',
                        })}
                        htmlFor="schedule-end"
                        error={errors.end_time}
                    >
                        <Input
                            id="schedule-end"
                            type="time"
                            value={data.end_time}
                            onChange={(event) =>
                                setData('end_time', event.target.value)
                            }
                        />
                    </FormField>

                    <FormField
                        label={t('doctors.schedule.quotaLabel', {
                            ns: 'masterData',
                        })}
                        htmlFor="schedule-quota"
                        error={errors.quota}
                    >
                        <Input
                            id="schedule-quota"
                            type="number"
                            min={1}
                            max={999}
                            value={data.quota}
                            onChange={(event) =>
                                setData('quota', event.target.value)
                            }
                            placeholder={t(
                                'doctors.schedule.quotaPlaceholder',
                                { ns: 'masterData' },
                            )}
                        />
                    </FormField>

                    <div className="flex items-end">
                        <Button type="submit" disabled={processing}>
                            {processing
                                ? t('actions.saving', { ns: 'common' })
                                : t('doctors.schedule.addButton', {
                                      ns: 'masterData',
                                  })}
                        </Button>
                    </div>
                </form>
            )}

            {schedules.length === 0 ? (
                <p className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
                    {t('doctors.schedule.empty', { ns: 'masterData' })}
                </p>
            ) : (
                <div className="overflow-x-auto rounded-lg border">
                    <table className="w-full text-sm">
                        <thead className="bg-muted/50 text-left">
                            <tr>
                                <th className="px-3 py-2 font-medium">
                                    {t('doctors.schedule.columns.day', {
                                        ns: 'masterData',
                                    })}
                                </th>
                                <th className="px-3 py-2 font-medium">
                                    {t('doctors.schedule.columns.unit', {
                                        ns: 'masterData',
                                    })}
                                </th>
                                <th className="px-3 py-2 font-medium">
                                    {t('doctors.schedule.columns.time', {
                                        ns: 'masterData',
                                    })}
                                </th>
                                <th className="px-3 py-2 font-medium">
                                    {t('doctors.schedule.columns.quota', {
                                        ns: 'masterData',
                                    })}
                                </th>
                                <th className="px-3 py-2 text-right font-medium">
                                    {t('doctors.schedule.columns.action', {
                                        ns: 'masterData',
                                    })}
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {schedules.map((schedule) => (
                                <tr
                                    key={schedule.id}
                                    className="border-t hover:bg-muted/30"
                                >
                                    <td className="px-3 py-2">
                                        {dayLabel(schedule.day_of_week)}
                                    </td>
                                    <td className="px-3 py-2">
                                        {schedule.unit.name}
                                    </td>
                                    <td className="px-3 py-2">
                                        {schedule.start_time.slice(0, 5)}–
                                        {schedule.end_time.slice(0, 5)}
                                    </td>
                                    <td className="px-3 py-2">
                                        {schedule.quota ?? '-'}
                                    </td>
                                    <td className="px-3 py-2 text-right">
                                        <Button
                                            type="button"
                                            variant="destructive"
                                            size="sm"
                                            onClick={() => remove(schedule)}
                                        >
                                            {t('actions.delete', {
                                                ns: 'common',
                                            })}
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </section>
    );
}
