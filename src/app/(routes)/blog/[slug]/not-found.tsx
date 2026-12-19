import NotFoundMessage from '@/components/ui/not-found';

export default function NotFound() {
    return (
        <NotFoundMessage
            backHref="/blog"
            backLabel="Back to Blog"
            message="The post you're looking for doesn't exist or was moved."
        />
    );
}
