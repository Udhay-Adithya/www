import Image from 'next/image';
import { getImageMeta, isLocalImage } from '@/lib/server/image-meta';

type MdxImageProps = {
    src?: string;
    alt?: string;
    /** The bit in quotes: ![alt](/path "caption") */
    title?: string;
};

const SIZES = '(min-width: 1100px) 896px, (min-width: 768px) 768px, 100vw';

/**
 * Renders markdown images through next/image with real dimensions read off
 * disk, so they reserve their space instead of shifting the article as they
 * load. Falls back to a plain img for remote or unreadable sources.
 */
export default async function MdxImage({ src, alt = '', title }: MdxImageProps) {
    if (!src) return null;

    const meta = isLocalImage(src) ? await getImageMeta(src) : null;

    const image = meta ? (
        <Image
            src={meta.src}
            alt={alt}
            width={meta.width}
            height={meta.height}
            sizes={SIZES}
            className="h-auto w-full rounded-lg"
        />
    ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt} className="h-auto w-full rounded-lg" />
    );

    if (!title) return image;

    return (
        <figure>
            {image}
            <figcaption className="mt-2 text-center text-sm text-muted-foreground">
                {title}
            </figcaption>
        </figure>
    );
}
