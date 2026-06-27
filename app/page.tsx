import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 py-20">
      <div className="max-w-2xl text-center">
        <h1 className="font-display text-5xl font-semibold leading-tight text-white/90 sm:text-6xl">
          Worried AI is coming for your job?
        </h1>

        <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-white/70">
          You cannot out-skill the tools. You can train the thinking they do not
          replace, your judgment, your framing, your ability to tell when
          something is wrong.
        </p>

        <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-white/40">
          This finds where your thinking is strong and where it is thin, then
          helps you build the thin parts. It is slow, and it is honest about
          that.
        </p>

        <div className="mt-12">
          <Link
            href="/start"
            className="inline-block rounded-lg bg-[#F4ECD8] px-7 py-3 text-sm font-medium tracking-wide text-[#0a0a15] transition hover:bg-[#FBF6E9]"
          >
            Start here
          </Link>
        </div>
      </div>
    </main>
  );
}
