import Link from "next/link";
import {
  ArrowRight,
  BellRing,
  CalendarDays,
  CheckCircle2,
  Sparkles,
  WandSparkles,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

const cards = [
  {
    title: "Inbox clean-up",
    copy: "Auto-label noisy threads and leave only launch blockers visible.",
    status: "Queued",
    icon: BellRing,
  },
  {
    title: "Weekly check-in",
    copy: "Collect the latest notes and roll them into one compact summary.",
    status: "Drafting",
    icon: CalendarDays,
  },
  {
    title: "Follow-up sweep",
    copy: "Ping quiet leads after 48 hours with a softer reminder sequence.",
    status: "Ready",
    icon: CheckCircle2,
  },
];

export default function LaunchDeskPage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(148,163,184,0.18),_transparent_30%),linear-gradient(180deg,#f8fafc_0%,#e2e8f0_100%)] text-slate-950">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-10 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-3">
            <span className="inline-flex rounded-full border border-slate-300 bg-white/80 px-3 py-1 text-xs font-medium tracking-wide text-slate-600">
              Launch workspace
            </span>
            <div className="space-y-2">
              <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
                Launch Desk
              </h1>
              <p className="max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                Keep the current sprint, open notes, and next actions in one
                place for a faster review loop.
              </p>
            </div>
          </div>

          <Button asChild variant="outline" className="hidden sm:inline-flex">
            <Link href="/">
              Back home
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>

        <section className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-6">
            <section className="overflow-hidden rounded-[28px] border border-slate-200/80 bg-white/75 shadow-[0_30px_80px_-40px_rgba(15,23,42,0.35)] backdrop-blur">
              <div className="border-b border-slate-200/70 bg-[linear-gradient(135deg,rgba(255,255,255,0.8),rgba(241,245,249,0.9))] px-6 py-6 sm:px-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-3">
                    <p className="text-sm font-medium uppercase tracking-[0.25em] text-slate-500">
                      Current sprint
                    </p>
                    <h2 className="max-w-xl text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                      Shared view for tasks, notes, and release timing
                    </h2>
                    <p className="max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
                      A lightweight board for tracking the latest updates before
                      the next publish window.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <a
                      className="inline-flex items-center justify-center rounded-full bg-slate-950 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800"
                      href="https://nextjs.org/docs"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Read docs
                    </a>
                    <a
                      className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                      href="https://vercel.com/templates"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Browse templates
                    </a>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 p-6 sm:grid-cols-3 sm:p-8">
                {cards.map((item) => {
                  const Icon = item.icon;

                  return (
                    <article
                      key={item.title}
                      className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5 transition hover:-translate-y-0.5 hover:bg-white"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex size-10 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
                          <Icon className="size-5 text-slate-700" />
                        </div>
                        <span className="rounded-full bg-slate-900 px-2.5 py-1 text-xs font-medium text-white">
                          {item.status}
                        </span>
                      </div>
                      <h3 className="mt-4 text-lg font-semibold text-slate-950">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        {item.copy}
                      </p>
                    </article>
                  );
                })}
              </div>
            </section>

            <section className="grid gap-4 sm:grid-cols-3">
              {[
                ["Weekly users", "12.4k"],
                ["Activation rate", "64%"],
                ["Review cycle", "9m"],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="rounded-3xl border border-slate-200/80 bg-white/80 p-5 shadow-sm backdrop-blur"
                >
                  <p className="text-sm text-slate-500">{label}</p>
                  <strong className="mt-3 block text-3xl font-semibold text-slate-950">
                    {value}
                  </strong>
                </div>
              ))}
            </section>
          </div>

          <Card className="border-slate-200/90 bg-white/95">
            <CardHeader>
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <WandSparkles className="size-5 text-slate-700" />
                  <CardTitle>Quick draft</CardTitle>
                </div>
                <Badge variant="outline">Preview</Badge>
              </div>
              <CardDescription>
                Add a few details and keep a draft ready for the next handoff.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-5">
              <div className="space-y-2">
                <label
                  className="text-sm font-medium text-slate-700"
                  htmlFor="campaign"
                >
                  Campaign name
                </label>
                <Input id="campaign" defaultValue="Spring rabbit launch" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700" htmlFor="owner">
                  Owner
                </label>
                <Input id="owner" placeholder="Type a teammate name" />
              </div>

              <Separator />

              <div className="rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">
                The next review window opens in 2 hours. Keep the summary short
                and call out anything that blocks release timing.
              </div>

              <div className="flex flex-wrap gap-3">
                <Button>
                  <Sparkles className="size-4" />
                  Save draft
                </Button>
                <Button variant="secondary">Review later</Button>
              </div>
            </CardContent>

            <CardFooter className="justify-between gap-3">
              <span className="text-sm text-slate-500">Unsaved notes: 3</span>
              <Button variant="ghost">Open details</Button>
            </CardFooter>
          </Card>
        </section>
      </div>
    </main>
  );
}
