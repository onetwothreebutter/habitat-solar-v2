"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Home, Leaf, Plane, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

import DonationCalculator from "@/components/donation-calculator"

export default function ClientPage() {
  return (
    <main className="min-h-dvh">
      <header className="border-b bg-white/80 backdrop-blur sticky top-0 z-20">
        <div className="h-1 bg-gradient-to-r from-sky-500 via-emerald-500 to-amber-400" />
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-amber-100 text-sky-700">
              <Sun className="absolute -right-1 -top-1 h-4 w-4 text-amber-500" aria-hidden="true" />
              <Home className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="font-semibold text-sky-900">Habitat Solar</span>
          </div>
          <div className="flex items-center gap-2">
            <Button asChild>
              <Link href="https://bit.ly/IVHFHgreen" target="_blank" rel="noopener noreferrer">
                Iowa Valley Habitat
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-amber-50 via-sky-50 to-emerald-50" />
        <div
          className="absolute -right-24 -top-24 -z-10 h-96 w-96 rounded-full bg-amber-300/40 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-32 -left-24 -z-10 h-80 w-80 rounded-full bg-sky-300/30 blur-3xl"
          aria-hidden="true"
        />
        <div className="mx-auto max-w-6xl px-4 py-12 md:py-16 grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-center">
          <div className="space-y-6">
            <h1 className="text-3xl md:text-5xl font-bold leading-tight text-sky-950">
              Want to offset <span className="text-sky-600">CO₂</span> from a flight and help an{" "}
              <span className="bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                Iowa family
              </span>
              ?
            </h1>
            <p className="text-slate-600 text-base md:text-lg">
              You can compensate for CO₂ emissions from flights or other carbon‑intensive activities by funding local
              solar installations for Iowa Valley Habitat for Humanity homes. These homes are built "solar‑ready," but
              most homeowners can't afford the upfront cost of a solar array. Your donation makes these systems
              possible—reducing carbon emissions for the lifetime of the panels and lowering energy bills for low‑income
              families.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                size="lg"
                className="bg-sun text-sun-foreground hover:bg-amber-300 shadow-md shadow-amber-500/20 font-semibold"
                asChild
              >
                <a href="https://bit.ly/habitatbuildsgreen" target="_blank" rel="noopener noreferrer">
                  Donate now
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-sky-300 text-sky-800 hover:bg-sky-100 hover:text-sky-900"
                asChild
              >
                <a href="#calculator">Calculate your offset</a>
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              Offset‑equivalent based on local solar production and 25‑year panel lifetime assumptions.
            </p>
          </div>
          <div className="relative hidden sm:block">
            <div className="absolute -inset-3 rotate-2 rounded-3xl bg-gradient-to-br from-amber-300 via-emerald-300 to-sky-400 opacity-70" />
            <Image
              src="/iowa-solar-rooftop.png"
              alt="Solar panels on a shingled rooftop under a blue sky"
              width={1024}
              height={490}
              priority
              className="relative rounded-2xl shadow-xl ring-4 ring-white"
            />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-4 py-10 md:py-14">
        <div className="grid gap-6 md:grid-cols-3">
          <Card className="border-t-4 border-t-emerald-500 bg-gradient-to-b from-emerald-50/70 to-white">
            <CardHeader className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100">
                  <Leaf className="h-5 w-5 text-emerald-700" aria-hidden="true" />
                </span>
                <CardTitle className="text-base">How it works</CardTitle>
              </div>
              <CardDescription>Simple conversion for local solar</CardDescription>
            </CardHeader>
            <CardContent className="text-sm">
              Every <span className="font-semibold">$0.22</span> invested in solar in Iowa offsets the equivalent of{" "}
              <span className="font-semibold">1 kilogram of CO₂</span> over 25 years.
            </CardContent>
          </Card>

          <Card className="border-t-4 border-t-sky-500 bg-gradient-to-b from-sky-50/70 to-white">
            <CardHeader className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-sky-100">
                  <Plane className="h-5 w-5 text-sky-700" aria-hidden="true" />
                </span>
                <CardTitle className="text-base">Example</CardTitle>
              </div>
              <CardDescription>NYC → Los Angeles</CardDescription>
            </CardHeader>
            <CardContent className="text-sm">
              A one‑way flight emits about <span className="font-semibold">307 kg CO₂</span>. Offset with a{" "}
              <span className="font-semibold">$68</span> donation.
            </CardContent>
          </Card>

          <Card className="border-t-4 border-t-amber-400 bg-gradient-to-b from-amber-50/70 to-white">
            <CardHeader className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-100">
                  <Home className="h-5 w-5 text-amber-600" aria-hidden="true" />
                </span>
                <CardTitle className="text-base">Local impact</CardTitle>
              </div>
              <CardDescription>Support families in Johnson County</CardDescription>
            </CardHeader>
            <CardContent className="text-sm">
              Solar reduces lifetime carbon emissions and lowers energy bills for Iowa Valley Habitat for Humanity
              homeowners.
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Steps */}
      <section className="relative overflow-hidden bg-gradient-to-br from-sky-700 via-sky-800 to-emerald-800">
        <div
          className="absolute right-10 top-10 h-64 w-64 rounded-full bg-amber-300/25 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-6xl px-4 py-12 md:py-16">
          {/* Calculator */}
          <div id="calculator" className="mx-auto max-w-xl scroll-mt-24">
            <DonationCalculator />
          </div>
        </div>
      </section>

      <footer className="bg-sky-950">
        <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-sky-100/80">
          <p className="flex items-center gap-2 text-sky-50">
            <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
            Thank you for supporting clean energy and local families in Johnson County.
          </p>
          <p className="mt-2">
            Habitat Solar is a project from Iowa City chapter of Citizens&apos; Climate Lobby / Iowa
            City Climate Advocates
          </p>
        </div>
      </footer>
    </main>
  )
}
