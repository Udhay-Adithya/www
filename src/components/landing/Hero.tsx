import Image from 'next/image';
import React from 'react';

import Container from '@/components/common/Container';
import { SocialLinks } from '@/components/social/SocialLinks';
import { profile } from '@/config/Profile';
import { getSocialProfiles } from '@/lib/server/social-profiles';

import CopyEmail from './CopyEmail';

export default async function Hero() {
    const profiles = await getSocialProfiles();

    return (
        <Container>
            <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4">
                    <Image
                        src={profile.avatar}
                        alt={profile.name}
                        width={96}
                        height={96}
                        priority
                        className="size-24 shrink-0 rounded-2xl object-cover ring-1 ring-black/5 dark:ring-white/10"
                    />
                    <div>
                        <h1 className="text-lg font-bold whitespace-nowrap sm:text-2xl">
                            {profile.name}
                        </h1>
                        <p className="text-secondary flex flex-wrap items-center gap-x-1 gap-y-1 text-base">
                            <span>{profile.tagline}</span>
                            <span>·</span>
                            <CopyEmail email={profile.email} />
                        </p>
                    </div>
                </div>

                <p className="max-w-xl text-sm text-muted-foreground">
                    {profile.description}
                </p>

                <div className="mt-1">
                    <SocialLinks profiles={profiles} />
                </div>
            </div>
        </Container>
    );
}
