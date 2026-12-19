import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

import Container from '@/components/common/Container';
import { Button } from '@/components/ui/button';

export default function NotFoundMessage({
    backHref,
    backLabel,
    message,
}: {
    backHref: string;
    backLabel: string;
    message: string;
}) {
    return (
        <main className="flex-1">
            <Container className="py-24">
                <div className="flex flex-col items-center gap-5 text-center">
                    <p className="text-sm font-semibold tracking-[0.2em] text-muted-foreground uppercase">
                        404
                    </p>
                    <h1 className="text-2xl font-bold">Nothing here</h1>
                    <p className="text-secondary max-w-md text-sm">{message}</p>
                    <Button variant="outline" asChild className="mt-2">
                        <Link href={backHref} className="flex items-center gap-1.5">
                            <ArrowLeft className="size-4" />
                            {backLabel}
                        </Link>
                    </Button>
                </div>
            </Container>
        </main>
    );
}
