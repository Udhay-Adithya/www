import type { HTMLAttributes, ReactNode } from 'react';

type ContainerProps = HTMLAttributes<HTMLDivElement> & {
    children: ReactNode;
    size?: 'default' | 'wide' | 'narrow';
};

const SIZES = {
    narrow: 'max-w-2xl',
    default: 'max-w-3xl',
    wide: 'max-w-5xl',
} as const;

export default function Container({
    children,
    className = '',
    size = 'default',
    ...props
}: ContainerProps) {
    return (
        <div
            className={`mx-auto w-full px-4 sm:px-6 ${SIZES[size]} ${className}`}
            {...props}
        >
            {children}
        </div>
    );
}
