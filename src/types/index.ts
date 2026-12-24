export type BlogMeta = {
    title: string;
    date: string;
    /** Set this when a post is materially updated; defaults to `date`. */
    updatedDate?: string;
    id?: string; // legacy 6-character identifier, used only for redirecting old URLs
    slug?: string;
    description?: string;
    image?: string;
    category?: string;
    tags?: string[];
    author?: string;
};

export interface WorkMeta {
    company: string;
    role: string;
    startDate: string;
    endDate?: string;
    location?: string;
    description?: string;
    image?: string;
    skills?: string[];
    slug: string;
}

export interface ProjectMeta {
    title: string;
    description: string;
    image?: string;
    startDate: string;
    endDate?: string;
    technologies: string[];
    github?: string;
    live?: string;
    featured?: number;
    status?: 'active' | 'completed' | 'in-progress';
    slug: string;
}

export interface ProjectCardData {
    slug: string;
    title: string;
    description: string;
    image?: string;
    technologies: string[];
    github?: string;
    live?: string;
    isWorking: boolean;
    year: string;
}

