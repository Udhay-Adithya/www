import Container from '@/components/layout/container';
import PageHeader from '@/components/common/page-header';

export default function NotFound() {
    return (
        <main className="flex-1 py-12 sm:py-16">
            <Container size="default">
                <PageHeader
                    backHref="/work"
                    backLabel="Back to Work"
                    title="Role not found"
                    subtitle="The role you're looking for doesn't exist or was moved."
                />
            </Container>
        </main>
    );
}
