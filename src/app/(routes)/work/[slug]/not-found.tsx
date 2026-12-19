import NotFoundMessage from '@/components/ui/not-found';

export default function NotFound() {
    return (
        <NotFoundMessage
            backHref="/work"
            backLabel="Back to Work"
            message="The work experience you're looking for doesn't exist or was moved."
        />
    );
}
