import { TechIcon } from '@/components/common/tech-icon-list';

export default function SkillBadge({
    name,
    href,
}: {
    name: string;
    href?: string;
}) {
    const className =
        'skill-inner-shadow inline-flex items-center rounded-md border border-dashed border-white/30 bg-white/15 px-2 py-0.5 align-middle text-sm leading-6 text-foreground';

    const content = (
        <>
            <span className="size-4 flex-shrink-0">
                <TechIcon name={name} />
            </span>
            <span className="ml-1 text-sm font-bold">{name}</span>
        </>
    );

    if (href) {
        return (
            <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${className} transition-colors hover:bg-white/20`}
            >
                {content}
            </a>
        );
    }

    return <span className={className}>{content}</span>;
}
