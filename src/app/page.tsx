export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6">
      <h1 className="text-5xl font-bold tracking-tight mb-4">
        Wellrock Records
      </h1>
      <p className="text-lg text-neutral-400 mb-8">
        Independent label. Real music.
      </p>
      <nav className="flex gap-6 text-sm text-neutral-400">
        <a href="/artists" className="hover:text-white transition-colors">Artists</a>
        <a href="/releases" className="hover:text-white transition-colors">Releases</a>
        <a href="/merch" className="hover:text-white transition-colors">Merch</a>
        <a href="/contact" className="hover:text-white transition-colors">Contact</a>
      </nav>
    </main>
  );
}