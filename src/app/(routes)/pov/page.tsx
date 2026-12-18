import Container from '@/components/layout/container';
import PageHeader from '@/components/common/page-header';
import PhotoGrid from '@/components/pov/photo-grid';
import JsonLd from '@/components/seo/json-ld';
import { pageMetadata } from '@/lib/seo';
import { getPhotos } from '@/lib/server/pov';
import { imageGalleryJsonLd } from '@/lib/structured-data';

const DESCRIPTION = 'Photographs by Udhay Adithya — the world the way I saw it.';

export const metadata = pageMetadata({
    path: '/pov',
    title: 'POV',
    description: DESCRIPTION,
});

export default async function PovPage() {
    const photos = await getPhotos();

    return (
        <main className="flex-1 py-12 sm:py-16">
            <JsonLd
                data={imageGalleryJsonLd({
                    path: '/pov',
                    name: 'POV',
                    description: DESCRIPTION,
                    images: photos.map((photo) => photo.src),
                })}
            />
            <Container size="default">
                <PageHeader
                    centered
                    title="POV"
                    subtitle="The world the way I saw it."
                />
                <PhotoGrid photos={photos} />
            </Container>
        </main>
    );
}
