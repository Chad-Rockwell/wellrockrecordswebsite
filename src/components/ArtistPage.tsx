import { Artist } from "../data/artists";

export default function ArtistPage({ artist }: { artist: Artist }) {
  return (
    <main className="min-h-screen px-6 py-16 max-w-4xl mx-auto">

      {/* Back to label */}
      <a
        href="/"
        className="text-sm text-neutral-500 hover:text-white transition-colors mb-12 inline-block"
      >
        ← Wellrock Records
      </a>

      {/* Artist header */}
      <section className="mb-16">
        <h1 className="text-5xl font-bold tracking-tight mb-2">{artist.name}</h1>
        <p className="text-neutral-400 text-lg mb-6">{artist.role}</p>
        <p className="text-neutral-300 leading-relaxed max-w-2xl">{artist.bio}</p>
      </section>

      {/* Music */}
      <section className="mb-16">
        <h2 className="text-xl font-semibold mb-6 text-neutral-200">Music</h2>
        <div className="bg-neutral-900 rounded-xl p-4">
          {artist.embedUrl ? (
            <iframe
              src={artist.embedUrl}
              width="100%"
              height="166"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              className="rounded-lg"
            />
          ) : (
            <p className="text-neutral-500 text-sm text-center py-8">
              Music player coming soon
            </p>
          )}
        </div>
      </section>

      {/* EPK */}
      {artist.epkPath && (
        <section className="mb-16">
          <h2 className="text-xl font-semibold mb-4 text-neutral-200">Press Kit</h2>
          <p className="text-neutral-400 text-sm mb-4">
            For booking, interviews, and press inquiries.
          </p>
          <a
            href={artist.epkPath}
            className="inline-block border border-neutral-600 text-neutral-300 hover:border-white hover:text-white transition-colors px-5 py-2 rounded-lg text-sm"
          >
            Download EPK
          </a>
        </section>
      )}

      {/* Email signup */}
      <section className="mb-16">
        <h2 className="text-xl font-semibold mb-2 text-neutral-200">Stay in the loop</h2>
        <p className="text-neutral-400 text-sm mb-6">
          New music, shows, and updates — straight to your inbox.
        </p>
        <form className="flex flex-col sm:flex-row gap-3 max-w-md">
          <input
            type="text"
            placeholder="Your name"
            className="bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-2 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-neutral-400 flex-1"
          />
          <input
            type="email"
            placeholder="Your email"
            className="bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-2 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-neutral-400 flex-1"
          />
          <button
            type="submit"
            className="bg-white text-black text-sm font-medium px-5 py-2 rounded-lg hover:bg-neutral-200 transition-colors"
          >
            Subscribe
          </button>
        </form>
      </section>

      {/* Links */}
      <section>
        <h2 className="text-xl font-semibold mb-4 text-neutral-200">Links</h2>
        <div className="flex flex-wrap gap-3">
          {artist.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="border border-neutral-700 text-neutral-400 hover:border-white hover:text-white transition-colors px-4 py-2 rounded-lg text-sm"
            >
              {link.label}
            </a>
          ))}
        </div>
      </section>

    </main>
  );
}