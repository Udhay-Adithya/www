import Container from '@/components/common/Container';
import PageDescription from '@/components/common/PageDescription';
import { ProjectList } from '@/components/projects/ProjectList';
import JsonLd from '@/components/seo/json-ld';
import { getProjectCards } from '@/lib/project-cards';
import { pageMetadata } from '@/lib/seo';
import { collectionPageJsonLd } from '@/lib/structured-data';

const DESCRIPTION = 'building solutions that matter';

export const metadata = pageMetadata({
    path: '/projects',
    title: 'Projects',
    description: DESCRIPTION,
});

export default function ProjectsPage() {
    const projects = getProjectCards();

    return (
        <main>
            <JsonLd
                data={collectionPageJsonLd({
                    path: '/projects',
                    name: 'Projects',
                    description: DESCRIPTION,
                    items: projects.map((project) => ({
                        name: project.title,
                        path: `/projects/${project.slug}`,
                    })),
                })}
            />
            <Container>
                <section className="space-y-8 pt-8">
                    <div className="animate-in-up">
                        <h1 className="text-2xl font-bold">Projects</h1>
                        <PageDescription primary="building">
                            solutions that matter
                        </PageDescription>
                    </div>
                    <ProjectList
                        className="animate-in-up"
                        projects={projects}
                    />
                </section>
            </Container>
        </main>
    );
}
