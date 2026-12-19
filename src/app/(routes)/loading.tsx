import Container from '@/components/common/Container';

export default function Loading() {
    return (
        <main>
            <Container>
                <section className="animate-pulse space-y-8 pt-8">
                    <div className="space-y-2 pb-8">
                        <div className="bg-muted h-7 w-36 rounded" />
                        <div className="bg-muted h-4 w-72 rounded" />
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                        {Array.from({ length: 4 }).map((_, index) => (
                            <div key={index} className="space-y-3 rounded-xl border p-2">
                                <div className="bg-muted aspect-video w-full rounded-lg" />
                                <div className="bg-muted h-4 w-2/3 rounded" />
                                <div className="bg-muted h-3 w-full rounded" />
                            </div>
                        ))}
                    </div>
                </section>
            </Container>
        </main>
    );
}
