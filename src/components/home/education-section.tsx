import { DATA } from '@/data/resume';
import { LogoTile } from './work-section';

export function EducationSection() {
    return (
        <ul className="flex w-full flex-col">
            {DATA.education.map((edu) => (
                <li
                    key={edu.school}
                    className="border-dotted border-border [&:not(:last-child)]:border-b"
                >
                    <div className="flex flex-col gap-3 rounded-lg px-3 py-4">
                        <div className="flex items-start gap-4">
                            <LogoTile
                                src={edu.logoUrl}
                                imageClassName={edu.logoImageClassName}
                                monogram={
                                    edu.logoMonogram ??
                                    edu.school.slice(0, 2).toUpperCase()
                                }
                            />
                            <div className="flex min-w-0 flex-col gap-0.5">
                                <span className="text-[17px] font-bold leading-tight text-foreground">
                                    {edu.href ? (
                                        <a
                                            href={edu.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="underline-offset-4 hover:underline"
                                        >
                                            {edu.school}
                                        </a>
                                    ) : (
                                        edu.school
                                    )}
                                </span>
                                <span className="text-[15px] leading-normal text-muted-foreground">
                                    {edu.degree}
                                </span>
                            </div>
                        </div>

                        <div className="flex flex-col gap-2 pl-14">
                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium tabular-nums text-foreground">
                                <span>
                                    {edu.start} - {edu.end}
                                </span>
                                {edu.location && (
                                    <span className="font-normal text-muted-foreground">
                                        · {edu.location}
                                    </span>
                                )}
                                {edu.grade && (
                                    <span className="font-normal text-muted-foreground">
                                        · {edu.grade}
                                    </span>
                                )}
                            </div>
                            {edu.coursework && edu.coursework.length > 0 && (
                                <p className="text-[13px] leading-relaxed text-muted-foreground">
                                    <span className="text-foreground">
                                        Coursework:
                                    </span>{' '}
                                    {edu.coursework.join(' · ')}
                                </p>
                            )}
                        </div>
                    </div>
                </li>
            ))}
        </ul>
    );
}
