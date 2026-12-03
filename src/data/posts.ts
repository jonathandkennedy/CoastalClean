// Blog posts (news and timely updates), newest first. Guides live in guides.ts.
export interface Post { href: string; title: string; text: string; photo: string; alt: string; date: string }

export const posts: Post[] = [
  {
    href: '/blog/thousand-oaks-flood-december-2026-gutters',
    title: 'Thousand Oaks flood, Dec. 1, 2026: get your gutters ready before the next storm',
    text: 'About 10.4 inches of rain in two days. What it did to roofs and gutters, and why this week’s dry spell is the time to clear them.',
    photo: 'post-storm-gutter',
    alt: 'Gutter full of silt and debris after a heavy storm',
    date: '2026-12-03',
  },
];
