import { Link } from '@inertiajs/react';
import { Eye, EyeOff, Loader2, PlayCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { route } from '@/shared/lib/route';
import { Button } from '@/shared/ui/button';
import { Checkbox } from '@/shared/ui/checkbox';
import { Input } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';

import { useLoginForm } from '../hooks/use-login-form';

type Props = {
    canResetPassword: boolean;
    status?: string;
};

export function LoginForm({ canResetPassword, status }: Props) {
    const { t } = useTranslation('auth');
    const {
        data,
        setData,
        processing,
        errors,
        submit,
        isPasswordVisible,
        togglePasswordVisibility,
    } = useLoginForm();

    return (
        <div>
            <h1 className="text-4xl font-semibold tracking-[-0.03em] text-balance sm:text-5xl">
                {t('login.welcomeTitle')}
            </h1>
            <p className="mt-3 text-base text-muted-foreground">
                {t('login.description')}
            </p>

            <form onSubmit={submit} className="mt-10 space-y-5">
                {status && (
                    <div
                        role="status"
                        className="rounded-lg border border-border bg-secondary p-3.5 text-sm text-secondary-foreground"
                    >
                        {status}
                    </div>
                )}

                <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-medium">
                        {t('login.emailLabel')}
                    </Label>
                    <Input
                        id="email"
                        type="email"
                        value={data.email}
                        autoComplete="username"
                        autoFocus
                        placeholder={t('login.emailPlaceholder')}
                        aria-invalid={errors.email ? true : undefined}
                        className="h-11 bg-background px-3"
                        onChange={(event) =>
                            setData('email', event.target.value)
                        }
                    />
                    {errors.email && (
                        <p className="text-sm text-destructive">
                            {errors.email}
                        </p>
                    )}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="password" className="text-sm font-medium">
                        {t('login.passwordLabel')}
                    </Label>
                    <div className="relative">
                        <Input
                            id="password"
                            type={isPasswordVisible ? 'text' : 'password'}
                            value={data.password}
                            autoComplete="current-password"
                            placeholder="••••••••"
                            aria-invalid={errors.password ? true : undefined}
                            className="h-11 bg-background px-3 pr-11"
                            onChange={(event) =>
                                setData('password', event.target.value)
                            }
                        />
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon-sm"
                            className="absolute top-1/2 right-1.5 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                            aria-label={
                                isPasswordVisible
                                    ? t('login.hidePassword')
                                    : t('login.showPassword')
                            }
                            onClick={togglePasswordVisibility}
                        >
                            {isPasswordVisible ? (
                                <EyeOff className="size-4" />
                            ) : (
                                <Eye className="size-4" />
                            )}
                        </Button>
                    </div>
                    {errors.password && (
                        <p className="text-sm text-destructive">
                            {errors.password}
                        </p>
                    )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                        <Checkbox
                            id="remember"
                            checked={data.remember}
                            onCheckedChange={(checked) =>
                                setData('remember', checked === true)
                            }
                        />
                        <Label
                            htmlFor="remember"
                            className="cursor-pointer text-sm font-normal text-muted-foreground"
                        >
                            {t('login.rememberMe')}
                        </Label>
                    </div>
                    {canResetPassword && (
                        <Link
                            href={route('password.request')}
                            className="text-sm font-medium text-primary hover:underline"
                        >
                            {t('login.forgotPassword')}
                        </Link>
                    )}
                </div>

                <Button
                    type="submit"
                    disabled={processing}
                    className="h-11 w-full"
                >
                    {processing && <Loader2 className="size-4 animate-spin" />}
                    {processing ? t('login.submitting') : t('login.submit')}
                </Button>

                <Button
                    type="button"
                    variant="outline"
                    className="h-11 w-full"
                    asChild
                >
                    <Link href={route('tutorial')}>
                        <PlayCircle className="size-4" />
                        {t('login.watchTutorial')}
                    </Link>
                </Button>
            </form>
        </div>
    );
}
