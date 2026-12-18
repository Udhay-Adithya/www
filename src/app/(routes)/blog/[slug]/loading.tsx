export default function Loading() {
    return (
        <div className="mx-auto w-full max-w-4xl animate-pulse px-4 py-14 sm:px-6">
            <div className="mb-8 h-4 w-28 rounded bg-muted" />
            <div className="mb-8 aspect-video w-full rounded-lg bg-muted" />
            <div className="space-y-4">
                <div className="h-4 w-40 rounded bg-muted" />
                <div className="h-10 w-3/4 rounded bg-muted" />
                <div className="h-4 w-full rounded bg-muted" />
                <div className="h-4 w-5/6 rounded bg-muted" />
            </div>
            <div className="mt-12 space-y-3">
                <div className="h-4 w-full rounded bg-muted" />
                <div className="h-4 w-11/12 rounded bg-muted" />
                <div className="h-4 w-10/12 rounded bg-muted" />
            </div>
        </div>
    );
}
