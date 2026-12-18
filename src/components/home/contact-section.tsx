import { BlurFade } from '@/components/common/blur-fade';
import { FlickeringGrid } from '@/components/common/flickering-grid';
import { DATA } from '@/data/resume';

export function ContactSection() {
    return (
        <BlurFade delay={0.64}>
            <div className="relative rounded-xl border p-10">
                <div className="absolute -top-4 left-1/2 z-10 -translate-x-1/2 rounded-xl border bg-primary px-4 py-1">
                    <span className="text-sm font-medium text-primary-foreground">
                        Contact
                    </span>
                </div>
                <div className="absolute inset-0 top-0 left-0 right-0 h-1/2 overflow-hidden rounded-xl">
                    <FlickeringGrid
                        className="h-full w-full"
                        squareSize={2}
                        gridGap={2}
                        style={{
                            maskImage:
                                'linear-gradient(to bottom, black, transparent)',
                            WebkitMaskImage:
                                'linear-gradient(to bottom, black, transparent)',
                        }}
                    />
                </div>
                <div className="relative flex flex-col items-center gap-4 text-center">
                    <h2 className="text-3xl font-bold tracking-[-0.02em] sm:text-5xl">
                        Get in Touch
                    </h2>
                    <p className="mx-auto max-w-lg text-balance text-muted-foreground">
                        Want to chat? Send a message{' '}
                        <a
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-sm text-blue-500 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                            href={DATA.social.linkedin.url}
                        >
                            with a direct question on LinkedIn
                        </a>{' '}
                        or email{' '}
                        <a
                            className="rounded-sm text-blue-500 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                            href={DATA.social.email.url}
                        >
                            {DATA.email}
                        </a>{' '}
                        and I&apos;ll respond whenever I can.
                    </p>
                </div>
            </div>
        </BlurFade>
    );
}
