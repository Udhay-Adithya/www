import { BlurFade } from '@/components/common/blur-fade';
import { AchievementsSection } from '@/components/home/achievements-section';
import { ContactSection } from '@/components/home/contact-section';
import { EducationSection } from '@/components/home/education-section';
import { GitHubActivity } from '@/components/home/github-activity';
import { Hero } from '@/components/home/hero';
import { ProjectsSection } from '@/components/home/projects-section';
import { SectionIndex } from '@/components/home/section-index';
import { SkillsSection } from '@/components/home/skills-section';
import { WorkSection } from '@/components/home/work-section';
import Container from '@/components/layout/container';
import JsonLd from '@/components/seo/json-ld';
import { pageMetadata } from '@/lib/seo';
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
    return (
        <main className="relative flex min-h-dvh flex-col gap-14 py-12 sm:py-20">
            <JsonLd data={profilePageJsonLd()} />
            <Container size="narrow" className="relative flex flex-col gap-14">
                <SectionIndex />
                <Hero />

                <section id="work">
                    <div className="flex min-h-0 flex-col gap-y-4">
                        <BlurFade delay={0.2}>
                            <h2 className="text-xl font-bold">Experience</h2>
                        </BlurFade>
                        <BlurFade delay={0.24}>
                            <WorkSection />
                        </BlurFade>
                    </div>
                </section>

                <section id="achievements">
                    <AchievementsSection />
                </section>

                <section id="projects">
                    <ProjectsSection />
                </section>

                <section id="github-activity">
                    <div className="flex min-h-0 flex-col gap-y-4">
                        <BlurFade delay={0.48}>
                            <h2 className="text-xl font-bold">
                                GitHub Activity
                            </h2>
                        </BlurFade>
                        <BlurFade delay={0.52}>
                            <GitHubActivity />
                        </BlurFade>
                    </div>
                </section>

                <section id="skills">
                    <div className="flex min-h-0 flex-col gap-y-4">
                        <BlurFade delay={0.36}>
                            <h2 className="text-xl font-bold">Skills</h2>
                        </BlurFade>
                        <SkillsSection />
                    </div>
                </section>

                <section id="education">
                    <div className="flex min-h-0 flex-col gap-y-4">
                        <BlurFade delay={0.28}>
                            <h2 className="text-xl font-bold">Education</h2>
                        </BlurFade>
                        <BlurFade delay={0.32}>
                            <EducationSection />
                        </BlurFade>
                    </div>
                </section>

                <section id="contact">
                    <ContactSection />
                </section>
            </Container>
        </main>
    );
}
