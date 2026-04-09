import Link from "next/link";
import {
  ArrowRight,
  BellRing,
  CalendarDays,
  CheckCircle2,
  LayoutPanelTop,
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
    title: "Launch brief",
    copy: "Generate a one-page summary with CTA, risk, and owner sections.",
    status: "Drafting",
    icon: LayoutPanelTop,
  },
  {
    title: "Follow-up sweep",
    copy: "Ping quiet leads after 48 hours with a softer reminder sequence.",
    status: "Ready",
    icon: CheckCircle2,
  },
];

export default function ShadcnDemoPage() {
  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#fcfcfd_0%,#f1f5f9_100%)] text-slate-950">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-10 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-3">
            <Badge variant="secondary" className="rounded-full px-3 py-1">
              shadcn/ui demo route
            </Badge>
            <div className="space-y-2">
              <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
                `/shadcn-demo` 테스트 페이지
              </h1>
              <p className="max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                CodeRabbit 테스트용으로 따로 붙인 더미 화면입니다. 기존 랜딩
                페이지 톤과 일부러 분리해서, shadcn 스타일 컴포넌트가 눈에
                띄게 보이도록 구성했어요.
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

        <section className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <Card className="overflow-hidden border-slate-200/90 bg-white/90 backdrop-blur">
            <CardHeader className="gap-4 border-b border-slate-100 bg-slate-50/80">
              <div className="flex items-center justify-between gap-3">
                <div className="space-y-1">
                  <CardTitle className="text-2xl">
                    Rabbit Ops Command Center
                  </CardTitle>
                  <CardDescription>
                    작게 꾸민 shadcn 대시보드 스타일 샘플
                  </CardDescription>
                </div>
                <Badge>Live mock</Badge>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button>
                  <Sparkles className="size-4" />
                  Generate ideas
                </Button>
                <Button variant="secondary">
                  <CalendarDays className="size-4" />
                  Schedule review
                </Button>
                <Button variant="ghost">Open notes</Button>
              </div>
            </CardHeader>

            <CardContent className="grid gap-4 p-6 md:grid-cols-3">
              {cards.map((item) => {
                const Icon = item.icon;

                return (
                  <Card key={item.title} className="border-slate-200 shadow-none">
                    <CardHeader className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex size-10 items-center justify-center rounded-xl bg-slate-100">
                          <Icon className="size-5 text-slate-700" />
                        </div>
                        <Badge variant="outline">{item.status}</Badge>
                      </div>
                      <div className="space-y-1">
                        <CardTitle className="text-lg">{item.title}</CardTitle>
                        <CardDescription className="leading-6">
                          {item.copy}
                        </CardDescription>
                      </div>
                    </CardHeader>
                  </Card>
                );
              })}
            </CardContent>
          </Card>

          <Card className="border-slate-200/90 bg-white/95">
            <CardHeader>
              <div className="flex items-center gap-2">
                <WandSparkles className="size-5 text-slate-700" />
                <CardTitle>Mini form</CardTitle>
              </div>
              <CardDescription>
                입력 컴포넌트와 버튼 조합도 같이 보려고 오른쪽에 카드 하나 더
                넣었습니다.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-5">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700" htmlFor="campaign">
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
                이 폼은 동작보다는 외형 확인용이에요. shadcn 컴포넌트 조합이
                리뷰 화면에서 티 나도록 구성했습니다.
              </div>
            </CardContent>

            <CardFooter className="gap-3">
              <Button className="flex-1">Save draft</Button>
              <Button variant="outline" className="flex-1">
                Preview
              </Button>
            </CardFooter>
          </Card>
        </section>
      </div>
    </main>
  );
}
