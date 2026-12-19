const GITHUB_RESUME_URL =
    'https://github.com/Udhay-Adithya/Udhay-Adithya/releases/latest/download/Adithya.Resume.pdf';

export const RESUME_VIEW_URL = `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(
    GITHUB_RESUME_URL,
)}`;

export const resumeConfig = {
    /** Hosted on GitHub Releases, same as the original site */
    url: GITHUB_RESUME_URL,
    /** GitHub serves the release asset as a download, so view it directly through the viewer */
    viewerUrl: RESUME_VIEW_URL,
    downloadName: 'Adithya.Resume.pdf',
    description:
        'Flutter developer and designer who builds mobile apps.',
};
