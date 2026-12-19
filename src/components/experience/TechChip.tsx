import React from 'react';

import { TechIcon } from '../technologies/TechIcon';

export default function TechChip({ name }: { name: string }) {
    return (
        <div
            title={name}
            className="group hover:delay-150 inline-flex items-center gap-0 rounded-md border border-dashed border-border bg-muted/50 px-2 py-1 text-sm font-medium text-foreground transition-all duration-300 ease-out outline-none hover:scale-[1.03] hover:gap-1.5 hover:border-border hover:bg-muted hover:shadow-sm focus-visible:gap-1.5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
            <span className="size-4 shrink-0 [&_svg]:size-4">
                <TechIcon name={name} />
            </span>
            <span className="max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-all duration-300 ease-out group-hover:max-w-32 group-hover:opacity-100 group-hover:delay-150 group-focus-visible:max-w-32 group-focus-visible:opacity-100">
                {name}
            </span>
        </div>
    );
}
