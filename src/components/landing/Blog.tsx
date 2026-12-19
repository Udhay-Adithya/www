import { getAllBlogs } from '@/lib/server/content-index';
import Link from 'next/link';
import React from 'react';

import BlogListItem from '../blog/BlogListItem';
import Container from '../common/Container';
import { Button } from '../ui/button';

export default function Blog() {
    const posts = getAllBlogs().filter((post) => post.title).slice(0, 3);

    return (
        <Container>
            <section className="space-y-2">
                <div className="animate-in-up-on-view">
                    <h2 className="text-2xl font-bold">Blog</h2>
                </div>
                <div className="blog-list animate-in-up-on-view flex flex-col">
                    {posts.map((post, index) => (
                        <BlogListItem
                            key={post.slug ?? post.id}
                            post={post}
                            showTags={false}
                            index={index}
                        />
                    ))}
                </div>
                <div className="animate-in-up-on-view flex justify-center pt-2">
                    <Button variant="outline" asChild>
                        <Link href="/blog">Show all blogs</Link>
                    </Button>
                </div>
            </section>
        </Container>
    );
}
