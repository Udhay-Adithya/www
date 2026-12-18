import Container from '@/components/layout/container';
import PageHeader from '@/components/common/page-header';

export default function NotFound() {
    return (
        <main className="flex-1 py-12 sm:py-16">
            <Container size="default">
                <PageHeader
                    backHref="/blog"
                    backLabel="Back to Blog"
                    title="Post not found"
                    subtitle="The post you're looking for doesn't exist or was moved."
                />
            </Container>
        </main>
    );
}
