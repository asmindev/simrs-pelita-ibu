import { HeartPulse } from 'lucide-react';

type Props = {
    name: string;
    logoUrl?: string | null;
};

export function LoginBrand({ name, logoUrl }: Props) {
    return (
        <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-primary text-primary-foreground shadow-xs">
                {logoUrl ? (
                    <img
                        src={logoUrl}
                        alt={name}
                        className="size-full object-contain p-1"
                    />
                ) : (
                    <HeartPulse className="size-5" />
                )}
            </span>
            <span className="truncate text-lg font-semibold tracking-tight">
                {name}
            </span>
        </div>
    );
}
