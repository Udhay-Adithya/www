import Intro from "@/components/homepage/intro";
import LinkButtons from "@/components/homepage/link-buttons";
import JsonLd from "@/components/seo/json-ld";
import { pageMetadata } from "@/lib/seo";
import { SITE_DESCRIPTION, SITE_TITLE } from "@/lib/site";
import { profilePageJsonLd } from "@/lib/structured-data";

export const metadata = pageMetadata({
  path: "/",
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  absoluteTitle: true,
});

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-start justify-center px-4 py-12 bg-background text-foreground">
      <JsonLd data={profilePageJsonLd()} />
      <Intro />
      <LinkButtons />
    </main>
  );
}
