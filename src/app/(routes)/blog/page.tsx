import { getAllBlogs } from '@/lib/server/content-index';
import { format } from 'date-fns';
import SectionHeader from '@/components/common/section-header';
import ListRow from '@/components/common/list-row';
import JsonLd from '@/components/seo/json-ld';
import { pageMetadata } from '@/lib/seo';
import { collectionPageJsonLd } from '@/lib/structured-data';

const DESCRIPTION =
    'Notes on Flutter, Dart, app architecture, testing, caching and open source by Udhay Adithya.';

export const metadata = pageMetadata({
    path: '/blog',
    title: 'Blog',
    description: DESCRIPTION,
});

export default function BlogsListPage() {
    const blogs = getAllBlogs().filter((blog) => blog.title);

    return (
        <div className="flex-1 container-wide py-16">
            <JsonLd
                data={collectionPageJsonLd({
                    path: '/blog',
                    name: 'Blog',
                    description: DESCRIPTION,
                    items: blogs.map((blog) => ({
                        name: blog.title,
                        path: `/blog/${blog.slug}`,
                    })),
                })}
            />
            <div className="md:flex">
                <div className="md:w-1/3 md:pt-56">
                    <SectionHeader
                        title="blogs"
                        primaryText="thoughts"
                        secondaryText="worth sharing"
                    />
                </div>

                <div className="md:flex-1">
                    {blogs
                        .map((blog) => {
                            let formattedDate = blog.date;
                            try {
                                const dateObject = new Date(blog.date);
                                if (!isNaN(dateObject.getTime())) {
                                    formattedDate = format(dateObject, 'MMMM d, yyyy');
                                }
                            } catch (error) {
                                console.error("Error formatting date:", error);
                            }

                            return (
                                <ListRow
                                    key={blog.slug}
                                    href={`/blog/${blog.slug}`}
                                    label={blog.title.toLowerCase()}
                                    meta={formattedDate}
                                />
                            );
                        })}
                </div>
            </div>
        </div>
    );
}
