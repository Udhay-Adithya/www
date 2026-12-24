import { compileMDX } from 'next-mdx-remote/rsc';
import fs from 'fs';
import path from 'path';
import { BlogMeta } from '@/types';
import { mdxOptions, mdxComponents } from './mdx-options';
import matter from 'gray-matter';
import type React from 'react';

const BLOG_PATH = path.join(process.cwd(), 'src/content/blog');

export async function getBlogBySlug(slug: string): Promise<{ content: React.ReactNode; frontmatter: BlogMeta; slug: string; rawContent: string } | null> {
    const filePath = path.join(BLOG_PATH, `${slug}.mdx`);

    if (!fs.existsSync(filePath)) {
        return null;
    }

    const source = fs.readFileSync(filePath, 'utf8');
    const { content: rawContentWithoutFrontmatter } = matter(source);

    const { content, frontmatter } = await compileMDX<BlogMeta>({
        source,
        options: mdxOptions,
        components: mdxComponents,
    });

    return {
        content,
        frontmatter,
        slug,
        rawContent: rawContentWithoutFrontmatter,
    };
}
