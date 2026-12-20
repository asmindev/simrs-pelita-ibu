import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

type Props = {
    icon: LucideIcon;
    title: string;
    description: string;
    children: ReactNode;
};

export function ProductCreateSection({
    icon: Icon,
    title,
    description,
    children,
}: Props) {
    return (
        <section className="rounded-2xl border border-border bg-card p-4 shadow-xs sm:p-5">
            <div className="flex min-w-0 items-start gap-3">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-border bg-muted/50 text-primary">
                    <Icon className="size-4" />
                </div>
                <div className="min-w-0">
                    <h2 className="text-sm font-semibold tracking-tight text-foreground">
                        {title}
                    </h2>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                        {description}
                    </p>
                </div>
            </div>
            <div className="mt-4">{children}</div>
        </section>
    );
}
