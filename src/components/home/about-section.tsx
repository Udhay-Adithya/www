import Image from 'next/image';
import SectionHeading from '@/components/common/section-heading';
import { TechIcon } from '@/components/common/tech-icon-list';
import { DATA } from '@/data/resume';

export default function AboutSection() {
    const skills = DATA.skills.filter((skill) => skill.icon).slice(0, 16);

    return (
        <section>
            <SectionHeading subHeading="About" heading="Me" />
            <div className="mt-8 flex flex-col gap-4 md:flex-row">
                <Image
                    src={DATA.avatarUrl}
                    alt={DATA.name}
                    width={240}
                    height={240}
                    className="size-60 shrink-0 rounded-md border-2 border-border bg-yellow-300 object-cover"
                />
                <div className="mt-4">
                    <h3 className="text-2xl font-bold">{DATA.name}</h3>
                    <p className="mt-4 text-secondary">{DATA.about}</p>
                    <p className="mt-8 font-bold text-secondary">Skills</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                        {skills.map((skill) => (
                            <span
                                key={skill.name}
                                title={skill.name}
                                className="size-6 transition-transform hover:scale-110"
                            >
                                <TechIcon name={skill.name} />
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
