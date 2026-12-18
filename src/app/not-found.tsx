import type { Metadata } from 'next';
import Link from 'next/link';
import Container from '@/components/layout/container';
import PageHeader from '@/components/common/page-header';

export const metadata: Metadata = {
    title: 'Page not found',
    robots: { index: false, follow: false },
};

export default function NotFound() {
    return (
        <main className="flex-1 py-12 sm:py-16">
            <Container size="default">
                <PageHeader
                    centered
                    title="Page not found"
                    subtitle="The page you're looking for doesn't exist or was moved."
                />
                <div className="text-center">
                    <Link
                        href="/"
                        className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                    >
                        Back home
                    </Link>
                </div>
            </Container>
        </main>
    );
}
