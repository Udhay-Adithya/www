import Container from '@/components/common/Container';
import PageDescription from '@/components/common/PageDescription';
import ExperienceFullList from '@/components/experience/ExperienceFullList';
import JsonLd from '@/components/seo/json-ld';
import { experiences } from '@/config/Experience';
import { pageMetadata } from '@/lib/seo';
import { collectionPageJsonLd } from '@/lib/structured-data';

const DESCRIPTION = 'the path to the person i want to be';

export const metadata = pageMetadata({
    path: '/work',
    title: 'Work',
    description: DESCRIPTION,
});

export default function WorkPage() {
    return (
        <main>
            <JsonLd
                data={collectionPageJsonLd({
                    path: '/work',
                    name: 'Work',
                    description: DESCRIPTION,
                    items: experiences
                        .filter((experience) => experience.slug)
                        .map((experience) => ({
                            name: `${experience.position} at ${experience.company}`,
                            path: `/work/${experience.slug}`,
                        })),
                })}
            />
            <Container>
                <section className="space-y-4 pt-8">
                    <div className="animate-in-up pb-8">
                        <h1 className="text-2xl font-bold">Work Experience</h1>
                        <PageDescription primary="the path">
                            to the person i want to be
                        </PageDescription>
                    </div>
                    <ExperienceFullList experiences={experiences} />
                </section>
            </Container>
        </main>
    );
}
