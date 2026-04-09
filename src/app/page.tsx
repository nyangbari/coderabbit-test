export default function Home() {
  const releases = [
    {
      title: "Onboarding Flow",
      summary: "Drop-off 18% down after simplifying the first-run checklist.",
      status: "Ready to ship",
    },
    {
      title: "Campaign Inbox",
      summary: "Unified replies, labels, and quick actions into one workspace.",
      status: "In review",
    },
    {
      title: "Insight Digest",
      summary: "Daily snapshot for conversions, retention, and campaign lift.",
      status: "Planning",
    },
  ];

  const metrics = [
    { label: "Weekly users", value: "12.4k" },
    { label: "Activation rate", value: "64%" },
    { label: "Response SLA", value: "9m" },
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.22),_transparent_28%),linear-gradient(135deg,_#0f172a_0%,_#111827_45%,_#1f2937_100%)] text-white">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:72px_72px] opacity-35" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-8 sm:px-10 lg:px-12">
        <header className="flex items-center justify-between rounded-full border border-white/10 bg-white/5 px-5 py-3 backdrop-blur">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-cyan-200/80">
              Dummy Project
            </p>
            <h1 className="text-lg font-semibold tracking-tight">
              내 마음대로 yarn으로 설치했지롱
            </h1>
          </div>
          <div className="rounded-full bg-emerald-400/15 px-4 py-2 text-sm text-emerald-200 ring-1 ring-emerald-300/20">
            Demo ready
          </div>
        </header>

        <section className="grid flex-1 items-center gap-10 py-12 lg:grid-cols-[1.15fr_0.85fr] lg:py-16">
          <div className="space-y-8">
            <div className="space-y-5">
              <p className="inline-flex rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-100">
                Marketing ops dashboard concept
              </p>
              <h2 className="max-w-3xl text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                Small teams move faster when the signal is all in one place.
              </h2>
              <p className="max-w-2xl text-lg leading-8 text-slate-200/80">
                This is a dummy landing page built with Next.js. It shows a
                product-style hero, quick metrics, and a simple release board
                you can keep expanding.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                className="inline-flex items-center justify-center rounded-full bg-cyan-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
                href="/launch-desk"
              >
                Open launch desk
              </a>
              <a
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-100"
                href="https://nextjs.org/docs"
                target="_blank"
                rel="noreferrer"
              >
                Next.js Docs
              </a>
              <a
                className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                href="https://vercel.com/templates"
                target="_blank"
                rel="noreferrer"
              >
                Browse templates
              </a>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {metrics.map((metric) => (
                <article
                  key={metric.label}
                  className="rounded-3xl border border-white/10 bg-white/6 p-5 backdrop-blur"
                >
                  <p className="text-sm text-slate-300">{metric.label}</p>
                  <strong className="mt-3 block text-3xl font-semibold text-white">
                    {metric.value}
                  </strong>
                </article>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-slate-950/60 p-4 shadow-2xl shadow-cyan-950/30 backdrop-blur">
            <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-300">Release board</p>
                  <h3 className="text-2xl font-semibold">April sprint</h3>
                </div>
                <span className="rounded-full bg-amber-300/15 px-3 py-1 text-xs font-medium text-amber-100">
                  3 active tracks
                </span>
              </div>

              <div className="mt-6 space-y-4">
                {releases.map((item) => (
                  <article
                    key={item.title}
                    className="rounded-2xl border border-white/10 bg-slate-900/80 p-5"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h4 className="text-lg font-semibold text-white">
                          {item.title}
                        </h4>
                        <p className="mt-2 text-sm leading-6 text-slate-300">
                          {item.summary}
                        </p>
                      </div>
                      <span className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs text-cyan-100">
                        {item.status}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
