import { getArtist } from "@/data/artists";
import ArtistPage from "@/components/ArtistPage";
import { notFound } from "next/navigation";

export default function ChadRockwellPage() {
  const artist = getArtist("chadrockwell");

  if (!artist) notFound();

  return <ArtistPage artist={artist} />;
}