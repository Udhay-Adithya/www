export default function Loading() {
    return (
        <div className="mx-auto w-full max-w-3xl animate-pulse px-4 py-16 sm:px-6">
            <div className="mb-10 space-y-4">
                <div className="mx-auto h-10 w-48 rounded bg-muted" />
                <div className="mx-auto h-4 w-80 rounded bg-muted" />
            </div>
            <div className="space-y-5">
                {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="space-y-2 border-b border-border pb-4">
                        <div className="h-5 w-2/3 rounded bg-muted" />
                        <div className="h-4 w-full rounded bg-muted" />
                    </div>
                ))}
            </div>
        </div>
    );
}
