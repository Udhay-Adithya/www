import { siteNav } from './Profile';

export interface NavItem {
    label: string;
    href: string;
}

export const navbarConfig = {
    navItems: siteNav as NavItem[],
};
