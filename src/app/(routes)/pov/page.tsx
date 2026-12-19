import Container from '@/components/common/Container';
import PageDescription from '@/components/common/PageDescription';
import PhotoGrid from '@/components/pov/photo-grid';
import JsonLd from '@/components/seo/json-ld';
import { Separator } from '@/components/ui/separator';
import { getPhotos } from '@/lib/server/pov';
import { pageMetadata } from '@/lib/seo';
import { imageGalleryJsonLd } from '@/lib/structured-data';

const DESCRIPTION = 'The world the way I saw it.';

export const metadata = pageMetadata({
    path: '/pov',
    title: 'Pov',
    description: DESCRIPTION,
});

export default async function PovPage() {
    const photos = await getPhotos();

    return (
        <main>
            <JsonLd
                data={imageGalleryJsonLd({
                    path: '/pov',
                    name: 'Pov',
                    description: DESCRIPTION,
                    images: photos.map((photo) => photo.src),
                })}
            />
            <Container>
                <section className="space-y-4 pt-8 pb-16">
                    <div className="animate-in-up pb-8">
                        <h1 className="text-2xl font-bold tracking-tight">Pov</h1>
                        <PageDescription primary="The world">
                            the way I saw it.
                        </PageDescription>
                    </div>
                    <Separator className="animate-in-up" style={{ animationDelay: '0.05s' }} />
                    <div
                        className="animate-in-up"
                        style={{ animationDelay: '0.1s' }}
                    >
                        <PhotoGrid photos={photos} />
                    </div>
                </section>
            </Container>
        </main>
    );
}
