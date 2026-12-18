import GithubSlugger from 'github-slugger';

/** Turn a post title into a readable, stable URL slug. */
export function slugifyTitle(title: string): string {
    return new GithubSlugger().slug(title);
}
