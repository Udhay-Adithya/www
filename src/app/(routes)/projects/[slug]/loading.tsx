import Container from '@/components/common/Container';

export default function Loading() {
    return (
        <main>
            <Container>
                <div className="animate-pulse space-y-8 pt-14 pb-16">
                    <div className="bg-muted h-5 w-32 rounded" />
                    <div className="space-y-4">
                        <div className="bg-muted h-12 w-2/3 rounded" />
                        <div className="bg-muted h-5 w-1/2 rounded" />
                    </div>
                    <div className="bg-border h-px w-full" />
                    <div className="bg-muted aspect-video w-full rounded-xl" />
                    <div className="space-y-3">
                        <div className="bg-muted h-4 w-full rounded" />
                        <div className="bg-muted h-4 w-11/12 rounded" />
                        <div className="bg-muted h-4 w-10/12 rounded" />
                    </div>
                </div>
            </Container>
        </main>
    );
}
