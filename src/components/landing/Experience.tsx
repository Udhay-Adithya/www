import { experiences } from '@/config/Experience';
import Link from 'next/link';
import React from 'react';

import Container from '../common/Container';
import { Button } from '../ui/button';
import ExperienceCollapsibleList from '../experience/ExperienceCollapsibleList';

export default function Experience() {
    return (
        <Container>
            <section className="space-y-2">
                <div className="animate-in-up-on-view">
                    <h2 className="text-xl font-bold">Experience</h2>
                </div>
                <ExperienceCollapsibleList experiences={experiences.slice(0, 3)} />
                <div
                    className="animate-in-up-on-view flex justify-center pt-2"
                    style={{ animationDelay: '0.2s' }}
                >
                    <Button variant="outline" asChild>
                        <Link href="/work">Show all work experiences</Link>
                    </Button>
                </div>
            </section>
        </Container>
    );
}
