export default function Loading() {
    return (
        <div className="mx-auto w-full max-w-3xl animate-pulse px-4 py-14 sm:px-6">
            <div className="mb-8 h-4 w-28 rounded bg-muted" />
            <div className="mb-10 space-y-4">
                <div className="h-4 w-36 rounded bg-muted" />
                <div className="h-9 w-2/3 rounded bg-muted" />
                <div className="h-4 w-1/2 rounded bg-muted" />
            </div>
            <div className="mb-10 aspect-video w-full rounded-lg bg-muted" />
            <div className="space-y-3">
                <div className="h-4 w-full rounded bg-muted" />
                <div className="h-4 w-11/12 rounded bg-muted" />
                <div className="h-4 w-10/12 rounded bg-muted" />
            </div>
        </div>
    );
}
