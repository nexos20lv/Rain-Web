import { ChangelogView } from "@/components/ChangelogView";
import { fetchRainReleases } from "@/lib/github";

export default async function ChangelogPage() {
  const releases = await fetchRainReleases();
  return <ChangelogView releases={releases} />;
}
