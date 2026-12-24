# ua.me

my personal site: what i do, what i think and what i build.

built with next.js, tailwind and mdx. the interface has a compact hero
with copy-email, collapsible experience, project cards, a blog list with tag
filtering and search (⌘K), and light/dark themes.

## running it

```bash
npm install
npm run dev
```

then open http://localhost:3000.

```bash
npm run build   # production build
npm start       # serve the build
npm run lint
```

## pages

- `/` home: hero, experience, projects and blog
- `/work` and `/work/[slug]`: work experience
- `/projects` and `/projects/[slug]`: project showcase and case studies
- `/blog` and `/blog/[slug]`: writing with tag filtering and search
- `/pov`: photography gallery

Resume links in the navbar and footer open the resume viewer directly; there is no `/resume` page.

`llms.txt` and the RSS feed are linked in the footer.

## writing

content lives in `src/content` as mdx, one file per entry, in `blog`,
`work` and `projects`. drop a file in and it shows up. pages are
generated at build time.

posts support gfm (tables, task lists, strikethrough) and syntax
highlighted code blocks with a copy button. headings get ids
automatically, so they can be linked to directly.

posts can also use react components, including interactive ones,
without importing them:

```mdx
<Callout label="a note">
markdown **works** in here too.
</Callout>
```

to add one, write the component and register it in `mdxComponents` in
`src/lib/server/mdx-options.ts`. mdx resolves any capitalised tag
against that map.

**blog** in `src/content/blog/<name>.mdx`

```yaml
---
id: "FT4C3Y"          # optional legacy 6-char id, used only to redirect old URLs
title: "Factory constructors in Dart"
date: "2026-03-06"    # published date, ISO YYYY-MM-DD
updatedDate: "2026-03-10" # optional, only when the post is materially revised
description: "..."     # optional; used for search and social descriptions
tags: ["Dart"]         # optional
image: "/cover.png"    # optional; falls back to /images/blog/<slug>.png
---
```

The file name is the slug, so `src/content/blog/my-post.mdx` is served at
`/blog/my-post`. Use lowercase words separated by hyphens. Old ID-based URLs
(`/blog/FL3RN2`) redirect to the descriptive slug.

Page metadata, canonical URLs, Open Graph tags, JSON-LD, the sitemap,
RSS feed and `llms.txt` are generated from the frontmatter and the
content directory automatically. Adding an `.mdx` file is enough. There is no
separate registration step. Just make sure `title`, `date` and a useful
`description` are present, and set `updatedDate` when a post actually
changes.

**work** in `src/content/work/<slug>.mdx`

```yaml
---
company: "DigitalFortress Pvt. Ltd."
role: "Flutter Developer Intern"
startDate: "2024-09-01"
endDate: "2025-05-31"  # optional, omit for a current role
location: "..."        # optional
description: "..."     # optional
skills: ["Flutter"]    # optional
---
```

**projects** in `src/content/projects/<slug>.mdx`

```yaml
---
title: "VIT-AP Student App"
description: "..."
startDate: "2023-09-01"
endDate: "2025-03-15"  # optional
technologies: ["Flutter"]
github: "https://..."  # optional
live: "https://..."    # optional
featured: 1            # optional ordering for project cards
status: "active"       # active | in-progress | completed
---
```

The homepage sections read from `src/config` (`Experience.ts`, `Profile.ts`,
etc.). Resume links and their direct viewer URL are configured in
`src/config/Resume.ts` and point at the GitHub Releases PDF. Replace the
avatar/logo by replacing `public/assets/logo.png`.

## images

everything lives under `public/images`, one folder per kind:

```
public/images/
  blog/<slug>/      images used by a post
  blog/<slug>.png   generated blog covers and hover previews
  work/<slug>/
  projects/<slug>/
  pov/              the photographs
```

reference them by path, either in frontmatter for a cover or inline in the
body. the quoted part becomes a caption.

```markdown
![alt text](/images/blog/my-post/diagram.png "an optional caption")
```

dimensions are read off disk at build time, so images reserve their
space instead of shifting the page as they load. nothing needs to be
declared.

## pov

drop photos into `public/images/pov` and they appear, newest first,
sorted by the exif capture date and falling back to the file date.
there is nothing else to update.

captions are optional. to add one, create `src/content/pov-captions.json`:

```json
{ "DSC_0142.jpg": "somewhere off the coast" }
```

before committing new photos, run `npm run photos`. it resizes the long
edge to 2000px and re-encodes at quality 85, in place. it is safe to
re-run; anything already small is skipped.

`npm run images` prints what the images add up to and flags anything
over a megabyte. it also runs before every build.

## layout

```
src/
  app/(routes)/     pages
  components/       ui
  config/           portfolio content and section configuration
  content/          the mdx
  lib/server/       reading and rendering the mdx and pov photos
```
