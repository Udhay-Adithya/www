import Link from 'next/link';
import React from 'react';

import { footerConfig } from '@/config/Footer';
import { profile } from '@/config/Profile';

import { BrandIcon } from './BrandIcon';

export default function Footer() {
    return (
        <footer className="border-t border-border bg-muted/30">
            <div className="container mx-auto max-w-2xl px-4 py-12">
                <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
                    <div className="flex flex-col gap-4">
                        <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                            Navigate
                        </p>
                        <nav className="flex flex-wrap gap-x-6 gap-y-1">
                            {footerConfig.navigate.map((item) => {
                                const isFile =
                                    item.href.endsWith('.xml') ||
                                    item.href.endsWith('.txt');
                                const isExternal = item.href.startsWith('http');
                                const className =
                                    'text-secondary text-sm transition-colors hover:text-primary';

                                return isFile || isExternal ? (
                                    <a
                                        key={item.label}
                                        href={item.href}
                                        {...(isExternal
                                            ? {
                                                  target: '_blank',
                                                  rel: 'noopener noreferrer',
                                              }
                                            : {})}
                                        className={className}
                                    >
                                        {item.label}
                                    </a>
                                ) : (
                                    <Link
                                        key={item.label}
                                        href={item.href}
                                        className={className}
                                    >
                                        {item.label}
                                    </Link>
                                );
                            })}
                        </nav>
                    </div>
                    <div className="flex flex-col gap-4">
                        <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                            Connect
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {profile.socials.map((social) => (
                                <a
                                    key={social.name}
                                    target={social.href.startsWith('http') ? '_blank' : undefined}
                                    rel={
                                        social.href.startsWith('http')
                                            ? 'noopener noreferrer'
                                            : undefined
                                    }
                                    className="flex size-9 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-colors hover:bg-muted hover:text-primary"
                                    aria-label={social.name}
                                    href={social.href}
                                >
                                    <BrandIcon name={social.icon} className="size-5" />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-border pt-8 sm:flex-row sm:items-center sm:gap-4">
                    <p className="text-sm text-muted-foreground">
                        © {new Date().getFullYear()} {profile.name}. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
