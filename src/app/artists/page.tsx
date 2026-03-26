import Link from "next/link";
import { artists } from "@/data/artists";

export default function ArtistsPage() {
  return (
    <main className="min-h-screen px-6 py-16 max-w-4xl mx-auto">
      <Link
        href="/"
        className="text-sm text-neutral-500 hover:text-white transition-colors mb-12 inline-block"
      >
        ← Wellrock Records
      </Link>

      <h1 className="text-5xl font-bold tracking-tight mb-4">Artists</h1>
      <p className="text-neutral-400 mb-12">The Wellrock Records roster.</p>

      <div className="flex flex-col gap-4">
        {artists.map((artist) => (
          <Link
            key={artist.slug}
            href={`/artists/${artist.slug}`}
            className="border border-neutral-800 hover:border-neutral-500 transition-colors rounded-xl px-6 py-5 group"
          >
            <p className="text-lg font-medium group-hover:text-white transition-colors">
              {artist.name}
            </p>
            <p className="text-sm text-neutral-500 mt-1">{artist.role}</p>
          </Link>
        ))}
      </div>

    </main>
  );
}