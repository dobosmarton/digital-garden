import { ContentNavItem, NavItem } from "@/types";

import { projects } from "@/lib/projects-data";

const projectLinks: ContentNavItem[] = projects.map((project) => ({
  title: project.title,
  href: project.href,
  description: project.description,
}));

// A menu holding a single link would only add a click, so one project is linked directly.
const projectsItem: NavItem =
  projectLinks.length === 1 ? projectLinks[0] : { title: "Projects", content: projectLinks };

export const navigationLinks: NavItem[] = [
  {
    title: "Blog",
    href: "/posts",
  },
  {
    title: "Tags",
    href: "/tags",
  },
  projectsItem,
];
