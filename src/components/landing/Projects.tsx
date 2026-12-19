import { getProjectCards } from '@/lib/project-cards';
import Link from 'next/link';
import React from 'react';

import Container from '../common/Container';
import { ProjectList } from '../projects/ProjectList';
import { Button } from '../ui/button';

export default function Projects() {
    const projects = getProjectCards();

    return (
        <Container>
            <section className="space-y-2">
                <div className="animate-in-up-on-view">
                    <h2 className="text-xl font-bold">Projects</h2>
                </div>
                <ProjectList
                    className="animate-in-up-on-view"
                    projects={projects.slice(0, 4)}
                />
                <div
                    className="animate-in-up-on-view flex justify-center pt-2"
                    style={{ animationDelay: '0.1s' }}
                >
                    <Button variant="outline" asChild>
                        <Link href="/projects">Show all projects</Link>
                    </Button>
                </div>
            </section>
        </Container>
    );
}
