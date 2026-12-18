import SectionHeader from '@/components/common/section-header';
import PhotoGrid from '@/components/pov/photo-grid';
import JsonLd from '@/components/seo/json-ld';
import { getPhotos } from '@/lib/server/pov';
import { pageMetadata } from '@/lib/seo';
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
        <div className="flex-1 container-wide py-16">
            <JsonLd
                data={imageGalleryJsonLd({
                    path: '/pov',
                    name: 'POV',
                    description: DESCRIPTION,
                    images: photos.map((photo) => photo.src),
                })}
            />
            <div className="md:flex">
                <div className="md:w-1/3 md:pt-56">
                    <SectionHeader
                        title="pov"
                        primaryText="the world"
                        secondaryText="the way i saw it"
                    />
                </div>

                <div className="md:flex-1">
                    <PhotoGrid photos={photos} />
                </div>
            </div>
        </div>
    );
}
