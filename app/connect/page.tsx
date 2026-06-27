import Link from "next/link";
import ConnectClient from "@/components/ConnectClient";
import { getBucket, seedProfileForBucket } from "@/lib/onet";

type SearchParams = { bucket?: string; years?: string };

export default function Connect({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const bucketId = searchParams.bucket ?? "builder";
  const yearsId = searchParams.years ?? "6-10";

  const bucket = getBucket(bucketId);
  const seed = seedProfileForBucket(bucketId, yearsId);

  if (!bucket || !seed) {
    return (
      <main className="mx-auto min-h-screen max-w-2xl px-6 py-20">
        <p className="text-white/70">That role bucket was not found.</p>
        <Link
          href="/start"
          className="mt-4 inline-block text-sm text-white/50 underline-offset-4 hover:text-white/80 hover:underline"
        >
          Start over
        </Link>
      </main>
    );
  }

  const backHref = "/start";

  return (
    <ConnectClient seed={seed} bucketName={bucket.name} backHref={backHref} />
  );
}
