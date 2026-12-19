import NotFoundMessage from '@/components/ui/not-found';

export default function NotFound() {
    return (
        <NotFoundMessage
            backHref="/projects"
            backLabel="Back to Projects"
            message="The project you're looking for doesn't exist or was moved."
        />
    );
}
