import AboutSection from '@/components/home/about-section';
import { AchievementsSection } from '@/components/home/achievements-section';
import FeaturedBlogSection, {
    type FeaturedBlog,
} from '@/components/home/blog-section';
import { EducationSection } from '@/components/home/education-section';
import ExperienceSection from '@/components/home/experience-section';
import ExploreSection from '@/components/home/explore-section';
import GithubSection from '@/components/home/github-section';
import { Hero } from '@/components/home/hero';
import { ProjectsSection } from '@/components/home/projects-section';
import Container from '@/components/layout/container';
import JsonLd from '@/components/seo/json-ld';
import SectionHeading from '@/components/common/section-heading';
import { pageMetadata } from '@/lib/seo';
import { getAllBlogs } from '@/lib/server/content-index';
import { SITE_DESCRIPTION, SITE_TITLE } from '@/lib/site';
import { profilePageJsonLd } from '@/lib/structured-data';

export const revalidate = 3600;

export const metadata = pageMetadata({
    path: '/',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    absoluteTitle: true,
});

export default function Home() {
    const featuredPosts: FeaturedBlog[] = getAllBlogs()
        .filter((blog) => blog.title)
        .slice(0, 2)
        .map((blog) => ({
            slug: blog.slug!,
            title: blog.title,
            description: blog.description,
            date: blog.date,
            tags: blog.tags,
            image: blog.image,
        }));

    return (
        <main className="flex-1 py-16">
            <JsonLd data={profilePageJsonLd()} />
            <Container
                size="narrow"
                className="animate-fade-in-blur space-y-20"
            >
                <Hero />
                <ExperienceSection />
                <ProjectsSection />
                <AboutSection />
                <GithubSection />
                <FeaturedBlogSection posts={featuredPosts} />

                <section>
                    <SectionHeading
                        subHeading="Milestones"
                        heading="Achievements"
                    />
                    <div className="mt-8">
                        <AchievementsSection />
                    </div>
                </section>

                <section>
                    <SectionHeading subHeading="Academics" heading="Education" />
                    <div className="mt-8">
                        <EducationSection />
                    </div>
                </section>

                <ExploreSection />
            </Container>
        </main>
    );
}
