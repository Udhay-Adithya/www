import Container from '@/components/common/Container';

export default function Loading() {
    return (
        <main>
            <Container>
                <div className="animate-pulse space-y-8 py-16">
                    <div className="bg-muted h-8 w-32 rounded" />
                    <div className="bg-muted aspect-[1200/630] w-full rounded-xl" />
                    <div className="mx-auto max-w-4xl space-y-4">
                        <div className="bg-muted h-10 w-3/4 rounded" />
                        <div className="bg-muted h-5 w-1/2 rounded" />
                        <div className="bg-border h-px w-full" />
                        <div className="bg-muted h-4 w-full rounded" />
                        <div className="bg-muted h-4 w-11/12 rounded" />
                        <div className="bg-muted h-4 w-10/12 rounded" />
                    </div>
                </div>
            </Container>
        </main>
    );
}
