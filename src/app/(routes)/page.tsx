import Blog from '@/components/landing/Blog';
import Experience from '@/components/landing/Experience';
import Hero from '@/components/landing/Hero';
import Projects from '@/components/landing/Projects';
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
        <main>
            <JsonLd data={profilePageJsonLd()} />
            <div className="space-y-10 pt-8 pb-16">
                <Hero />
                <Experience />
                <Projects />
                <Blog />
            </div>
        </main>
    );
}
