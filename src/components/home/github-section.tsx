import SectionHeading from '@/components/common/section-heading';
import { GitHubActivity } from '@/components/home/github-activity';

export default function GithubSection() {
    return (
        <section>
            <SectionHeading subHeading="Open Source" heading="GitHub Activity" />
            <p className="mt-1 text-sm text-muted-foreground">
                <b>@{`Udhay-Adithya`}</b>&apos;s contributions in the last year
            </p>
            <div className="mt-6">
                <GitHubActivity />
            </div>
        </section>
    );
}
