import Container from '@/components/layout/container';
import PageHeader from '@/components/common/page-header';
import { ProjectGrid } from '@/components/home/projects-section';
import JsonLd from '@/components/seo/json-ld';
import { DATA } from '@/data/resume';
import { pageMetadata } from '@/lib/seo';
import { collectionPageJsonLd } from '@/lib/structured-data';

const DESCRIPTION =
    'Open-source and personal projects built by Udhay Adithya, including the VIT-AP Student App, VIT-AP VTOP API and ChefAI.';

export const metadata = pageMetadata({
    path: '/projects',
    title: 'Projects',
    description: DESCRIPTION,
});

export default function ProjectsListPage() {
    return (
        <main className="flex-1 py-12 sm:py-16">
            <JsonLd
                data={collectionPageJsonLd({
                    path: '/projects',
                    name: 'Projects',
                    description: DESCRIPTION,
                    items: DATA.projects.map((project) => ({
                        name: project.title,
                        path: `/projects/${project.slug}`,
                    })),
                })}
            />
            <Container size="default">
                <PageHeader
                    centered
                    title="Projects"
                    subtitle="Things I have built and maintain — mobile apps, APIs and retrieval systems."
                />
                <ProjectGrid />
            </Container>
        </main>
    );
}
