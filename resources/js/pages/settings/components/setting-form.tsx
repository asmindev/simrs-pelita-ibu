import {
    Building2,
    Globe,
    Image as ImageIcon,
    Printer,
    Save,
    Upload,
} from 'lucide-react';
import { type ChangeEvent, type FormEvent, useState } from 'react';
import { useForm } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';

import { FormField } from '@/shared/components/form-field';
import { route } from '@/shared/lib/route';
import { Button } from '@/shared/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
import { Input } from '@/shared/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/ui/tabs';
import { Textarea } from '@/shared/ui/textarea';

import type { HospitalSetting } from '../types/setting';

interface SettingFormProps {
    setting: HospitalSetting;
}

export function SettingForm({ setting }: SettingFormProps) {
    const { t } = useTranslation('settings');
    const [logoPreview, setLogoPreview] = useState<string | null>(
        setting.logo_url,
    );
    const [faviconPreview, setFaviconPreview] = useState<string | null>(
        setting.favicon_url,
    );

    const { data, setData, post, processing, errors } = useForm({
        app_name: setting.app_name || '',
        app_tagline: setting.app_tagline || '',
        hospital_name: setting.hospital_name || '',
        hospital_code: setting.hospital_code || '',
        license_number: setting.license_number || '',
        phone: setting.phone || '',
        email: setting.email || '',
        address: setting.address || '',
        city: setting.city || '',
        province: setting.province || '',
        postal_code: setting.postal_code || '',
        print_header: setting.print_header || '',
        print_footer: setting.print_footer || '',
        logo: null as File | null,
        favicon: null as File | null,
    });

    function handleLogoChange(e: ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (file) {
            setData('logo', file);
            setLogoPreview(URL.createObjectURL(file));
        }
    }

    function handleFaviconChange(e: ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (file) {
            setData('favicon', file);
            setFaviconPreview(URL.createObjectURL(file));
        }
    }

    function handleSubmit(e: FormEvent) {
        e.preventDefault();
        post(route('settings.update'), {
            forceFormData: true,
            preserveScroll: true,
        });
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <Tabs defaultValue="branding" className="space-y-4">
                <div className="border-b border-border pb-px">
                    <TabsList className="h-10 bg-muted/40 p-1 text-muted-foreground">
                        <TabsTrigger
                            value="branding"
                            className="gap-2 px-3 py-1.5 text-xs font-medium data-[state=active]:bg-background data-[state=active]:font-semibold data-[state=active]:text-foreground data-[state=active]:shadow-xs"
                        >
                            <ImageIcon className="size-3.5" />
                            <span>{t('tabs.branding')}</span>
                        </TabsTrigger>
                        <TabsTrigger
                            value="facility"
                            className="gap-2 px-3 py-1.5 text-xs font-medium data-[state=active]:bg-background data-[state=active]:font-semibold data-[state=active]:text-foreground data-[state=active]:shadow-xs"
                        >
                            <Building2 className="size-3.5" />
                            <span>{t('tabs.facility')}</span>
                        </TabsTrigger>
                        <TabsTrigger
                            value="print"
                            className="gap-2 px-3 py-1.5 text-xs font-medium data-[state=active]:bg-background data-[state=active]:font-semibold data-[state=active]:text-foreground data-[state=active]:shadow-xs"
                        >
                            <Printer className="size-3.5" />
                            <span>{t('tabs.print')}</span>
                        </TabsTrigger>
                    </TabsList>
                </div>

                {/* Tab 1: Branding & Identitas Visual */}
                <TabsContent
                    value="branding"
                    className="m-0 space-y-4 focus-visible:outline-none"
                >
                    <Card className="border-border bg-card shadow-xs">
                        <CardHeader className="border-b border-border pb-3">
                            <CardTitle className="text-sm font-semibold text-foreground">
                                {t('branding.cardTitle')}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4 pt-4">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <FormField
                                    label={t('branding.appNameLabel')}
                                    htmlFor="app_name"
                                    error={errors.app_name}
                                    hint={t('branding.appNameHint')}
                                >
                                    <Input
                                        id="app_name"
                                        value={data.app_name}
                                        onChange={(e) =>
                                            setData('app_name', e.target.value)
                                        }
                                        placeholder={t(
                                            'branding.appNamePlaceholder',
                                        )}
                                        className="h-8 bg-background text-xs"
                                        required
                                    />
                                </FormField>

                                <FormField
                                    label={t('branding.appTaglineLabel')}
                                    htmlFor="app_tagline"
                                    error={errors.app_tagline}
                                    hint={t('branding.appTaglineHint')}
                                >
                                    <Input
                                        id="app_tagline"
                                        value={data.app_tagline}
                                        onChange={(e) =>
                                            setData(
                                                'app_tagline',
                                                e.target.value,
                                            )
                                        }
                                        placeholder={t(
                                            'branding.appTaglinePlaceholder',
                                        )}
                                        className="h-8 bg-background text-xs"
                                    />
                                </FormField>
                            </div>

                            <div className="grid gap-6 border-t border-border pt-4 sm:grid-cols-2">
                                {/* Upload Logo */}
                                <div className="space-y-3">
                                    <div className="space-y-1">
                                        <label className="text-xs font-medium text-foreground">
                                            {t('branding.logoLabel')}
                                        </label>
                                        <p className="text-[11px] text-muted-foreground">
                                            {t('branding.logoDescription')}
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <div className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-muted/30 p-1">
                                            {logoPreview ? (
                                                <img
                                                    src={logoPreview}
                                                    alt={t('branding.logoAlt')}
                                                    className="size-full object-contain"
                                                />
                                            ) : (
                                                <ImageIcon className="size-6 text-muted-foreground" />
                                            )}
                                        </div>

                                        <div className="space-y-1.5">
                                            <input
                                                id="logo-input"
                                                type="file"
                                                accept="image/png,image/jpeg,image/svg+xml"
                                                onChange={handleLogoChange}
                                                className="hidden"
                                            />
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="sm"
                                                onClick={() =>
                                                    document
                                                        .getElementById(
                                                            'logo-input',
                                                        )
                                                        ?.click()
                                                }
                                                className="h-8 gap-1.5 text-xs font-medium"
                                            >
                                                <Upload className="size-3.5" />
                                                {t('branding.chooseLogo')}
                                            </Button>
                                            {errors.logo && (
                                                <p className="text-xs text-destructive">
                                                    {errors.logo}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Upload Favicon */}
                                <div className="space-y-3">
                                    <div className="space-y-1">
                                        <label className="text-xs font-medium text-foreground">
                                            {t('branding.faviconLabel')}
                                        </label>
                                        <p className="text-[11px] text-muted-foreground">
                                            {t('branding.faviconDescription')}
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <div className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-muted/30 p-2">
                                            {faviconPreview ? (
                                                <img
                                                    src={faviconPreview}
                                                    alt={t(
                                                        'branding.faviconAlt',
                                                    )}
                                                    className="size-8 object-contain"
                                                />
                                            ) : (
                                                <Globe className="size-6 text-muted-foreground" />
                                            )}
                                        </div>

                                        <div className="space-y-1.5">
                                            <input
                                                id="favicon-input"
                                                type="file"
                                                accept="image/x-icon,image/png,image/svg+xml"
                                                onChange={handleFaviconChange}
                                                className="hidden"
                                            />
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="sm"
                                                onClick={() =>
                                                    document
                                                        .getElementById(
                                                            'favicon-input',
                                                        )
                                                        ?.click()
                                                }
                                                className="h-8 gap-1.5 text-xs font-medium"
                                            >
                                                <Upload className="size-3.5" />
                                                {t('branding.chooseFavicon')}
                                            </Button>
                                            {errors.favicon && (
                                                <p className="text-xs text-destructive">
                                                    {errors.favicon}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Tab 2: Profil Fasilitas Kesehatan */}
                <TabsContent
                    value="facility"
                    className="m-0 space-y-4 focus-visible:outline-none"
                >
                    <Card className="border-border bg-card shadow-xs">
                        <CardHeader className="border-b border-border pb-3">
                            <CardTitle className="text-sm font-semibold text-foreground">
                                {t('facility.cardTitle')}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4 pt-4">
                            <div className="grid gap-4 sm:grid-cols-3">
                                <FormField
                                    label={t('facility.hospitalNameLabel')}
                                    htmlFor="hospital_name"
                                    error={errors.hospital_name}
                                >
                                    <Input
                                        id="hospital_name"
                                        value={data.hospital_name}
                                        onChange={(e) =>
                                            setData(
                                                'hospital_name',
                                                e.target.value,
                                            )
                                        }
                                        placeholder={t(
                                            'facility.hospitalNamePlaceholder',
                                        )}
                                        className="h-8 bg-background text-xs"
                                        required
                                    />
                                </FormField>

                                <FormField
                                    label={t('facility.hospitalCodeLabel')}
                                    htmlFor="hospital_code"
                                    error={errors.hospital_code}
                                >
                                    <Input
                                        id="hospital_code"
                                        value={data.hospital_code}
                                        onChange={(e) =>
                                            setData(
                                                'hospital_code',
                                                e.target.value,
                                            )
                                        }
                                        placeholder={t(
                                            'facility.hospitalCodePlaceholder',
                                        )}
                                        className="h-8 bg-background font-mono text-xs"
                                    />
                                </FormField>

                                <FormField
                                    label={t('facility.licenseNumberLabel')}
                                    htmlFor="license_number"
                                    error={errors.license_number}
                                >
                                    <Input
                                        id="license_number"
                                        value={data.license_number}
                                        onChange={(e) =>
                                            setData(
                                                'license_number',
                                                e.target.value,
                                            )
                                        }
                                        placeholder={t(
                                            'facility.licenseNumberPlaceholder',
                                        )}
                                        className="h-8 bg-background font-mono text-xs"
                                    />
                                </FormField>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <FormField
                                    label={t('facility.phoneLabel')}
                                    htmlFor="phone"
                                    error={errors.phone}
                                >
                                    <Input
                                        id="phone"
                                        value={data.phone}
                                        onChange={(e) =>
                                            setData('phone', e.target.value)
                                        }
                                        placeholder={t(
                                            'facility.phonePlaceholder',
                                        )}
                                        className="h-8 bg-background text-xs"
                                    />
                                </FormField>

                                <FormField
                                    label={t('facility.emailLabel')}
                                    htmlFor="email"
                                    error={errors.email}
                                >
                                    <Input
                                        id="email"
                                        type="email"
                                        value={data.email}
                                        onChange={(e) =>
                                            setData('email', e.target.value)
                                        }
                                        placeholder={t(
                                            'facility.emailPlaceholder',
                                        )}
                                        className="h-8 bg-background text-xs"
                                    />
                                </FormField>
                            </div>

                            <FormField
                                label={t('facility.addressLabel')}
                                htmlFor="address"
                                error={errors.address}
                            >
                                <Textarea
                                    id="address"
                                    rows={2}
                                    value={data.address}
                                    onChange={(e) =>
                                        setData('address', e.target.value)
                                    }
                                    placeholder={t(
                                        'facility.addressPlaceholder',
                                    )}
                                    className="bg-background text-xs"
                                />
                            </FormField>

                            <div className="grid gap-4 sm:grid-cols-3">
                                <FormField
                                    label={t('facility.cityLabel')}
                                    htmlFor="city"
                                    error={errors.city}
                                >
                                    <Input
                                        id="city"
                                        value={data.city}
                                        onChange={(e) =>
                                            setData('city', e.target.value)
                                        }
                                        placeholder={t(
                                            'facility.cityPlaceholder',
                                        )}
                                        className="h-8 bg-background text-xs"
                                    />
                                </FormField>

                                <FormField
                                    label={t('facility.provinceLabel')}
                                    htmlFor="province"
                                    error={errors.province}
                                >
                                    <Input
                                        id="province"
                                        value={data.province}
                                        onChange={(e) =>
                                            setData('province', e.target.value)
                                        }
                                        placeholder={t(
                                            'facility.provincePlaceholder',
                                        )}
                                        className="h-8 bg-background text-xs"
                                    />
                                </FormField>

                                <FormField
                                    label={t('facility.postalCodeLabel')}
                                    htmlFor="postal_code"
                                    error={errors.postal_code}
                                >
                                    <Input
                                        id="postal_code"
                                        value={data.postal_code}
                                        onChange={(e) =>
                                            setData(
                                                'postal_code',
                                                e.target.value,
                                            )
                                        }
                                        placeholder={t(
                                            'facility.postalCodePlaceholder',
                                        )}
                                        className="h-8 bg-background font-mono text-xs"
                                    />
                                </FormField>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Tab 3: Kop & Catatan Dokumen Cetak */}
                <TabsContent
                    value="print"
                    className="m-0 space-y-4 focus-visible:outline-none"
                >
                    <Card className="border-border bg-card shadow-xs">
                        <CardHeader className="border-b border-border pb-3">
                            <CardTitle className="text-sm font-semibold text-foreground">
                                {t('print.cardTitle')}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4 pt-4">
                            <FormField
                                label={t('print.headerLabel')}
                                htmlFor="print_header"
                                error={errors.print_header}
                                hint={t('print.headerHint')}
                            >
                                <Textarea
                                    id="print_header"
                                    rows={2}
                                    value={data.print_header}
                                    onChange={(e) =>
                                        setData('print_header', e.target.value)
                                    }
                                    placeholder={t('print.headerPlaceholder')}
                                    className="bg-background font-mono text-xs"
                                />
                            </FormField>

                            <FormField
                                label={t('print.footerLabel')}
                                htmlFor="print_footer"
                                error={errors.print_footer}
                                hint={t('print.footerHint')}
                            >
                                <Textarea
                                    id="print_footer"
                                    rows={2}
                                    value={data.print_footer}
                                    onChange={(e) =>
                                        setData('print_footer', e.target.value)
                                    }
                                    placeholder={t('print.footerPlaceholder')}
                                    className="bg-background text-xs"
                                />
                            </FormField>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>

            <div className="flex justify-end pt-2">
                <Button
                    type="submit"
                    disabled={processing}
                    className="h-8.5 gap-1.5 text-xs font-medium"
                >
                    <Save className="size-3.5" />
                    {processing ? t('submitting') : t('submit')}
                </Button>
            </div>
        </form>
    );
}
