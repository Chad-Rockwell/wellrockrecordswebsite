export type Artist = {
  name: string;
  slug: string;
  role: string;
  bio: string;
  epkPath?: string;
  embedUrl?: string;
  links: {
    label: string;
    href: string;
  }[];
};

export const artists: Artist[] = [
  {
    name: "Chad Rockwell",
    slug: "chadrockwell",
    role: "Artist · Producer · Wellrock Records",
    bio: "Chad Rockwell is an independent artist and producer based out of Colorado. Known for blending raw lyricism with cinematic production, his sound sits at the intersection of hip-hop, soul, and alternative.",
    epkPath: "/epk/chadrockwell.pdf",
    embedUrl: "", // drop your SoundCloud/Spotify embed URL here later
    links: [
      { label: "Instagram", href: "#" },
      { label: "Spotify", href: "#" },
      { label: "SoundCloud", href: "#" },
      { label: "YouTube", href: "#" },
    ],
  },
];

export function getArtist(slug: string): Artist | undefined {
  return artists.find((a) => a.slug === slug);
}