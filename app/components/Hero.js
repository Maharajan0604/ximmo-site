import Link from "next/link";
import { ArrowRight, Building2, FileText, Sparkles, Users, Wrench } from "lucide-react";
import FadeIn from "./FadeIn";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-black/5 dark:bg-white/5 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 right-0 h-72 w-72 rounded-full bg-black/5 dark:bg-white/5 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6 py-24 grid gap-12 md:grid-cols-2 items-center relative">
        <FadeIn>
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3 py-1 text-xs font-medium text-gray-700 dark:border-white/10 dark:bg-white/5 dark:text-gray-200">
              <Sparkles className="h-4 w-4" />
              Built for landlords and property managers
            </div>

            <h1 className="mt-6 text-4xl md:text-5xl font-semibold tracking-tight leading-tight text-black dark:text-white">
              Smart property management,
              <br />
              without the chaos
            </h1>

            <p className="mt-6 text-lg text-gray-600 dark:text-gray-300 max-w-xl">
              Manage properties, tenants, rent and maintenance in one clean dashboard
              that keeps everything organized.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl bg-black px-6 py-3 text-sm font-medium text-white hover:bg-gray-800 transition dark:bg-white dark:text-black dark:hover:bg-gray-200"
              >
                Get Started <ArrowRight className="ml-2 h-4 w-4" />
              </Link>

              <Link
                href="/features"
                className="inline-flex items-center justify-center rounded-xl border border-black/10 px-6 py-3 text-sm font-medium hover:bg-gray-50 transition dark:border-white/10 dark:hover:bg-white/5"
              >
                View Features
              </Link>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3 max-w-xl">
              {[
                { icon: Building2, label: "All properties", value: "One place" },
                { icon: Users, label: "Tenant records", value: "Always ready" },
                { icon: Wrench, label: "Maintenance", value: "Track fast" },
              ].map((item, i) => (
                <FadeIn key={item.label} delay={i * 0.06}>
                  <div className="rounded-2xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-white/5">
                    <item.icon className="h-5 w-5 text-black dark:text-white" />
                    <p className="mt-3 text-sm font-medium text-black dark:text-white">
                      {item.value}
                    </p>
                    <p className="mt-1 text-xs text-gray-600 dark:text-gray-300">
                      {item.label}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.08}>
          <div className="relative">
            <div className="rounded-3xl border border-black/10 bg-white shadow-sm overflow-hidden dark:border-white/10 dark:bg-white/5">
              <div className="p-6 border-b border-black/10 bg-gray-50 dark:border-white/10 dark:bg-white/5">
                <p className="text-sm font-medium text-black dark:text-white">
                  Dashboard Preview
                </p>
                <p className="mt-1 text-xs text-gray-600 dark:text-gray-300">
                  Overview of rent, occupancy and requests
                </p>
              </div>

              <div className="p-6">
                <div className="grid gap-4 sm:grid-cols-3">
                  {[
                    { label: "Properties", value: "12", hint: "Active units" },
                    { label: "Tenants", value: "34", hint: "Current leases" },
                    { label: "Tickets", value: "5", hint: "Open requests" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-black/10 p-4 dark:border-white/10"
                    >
                      <p className="text-xs text-gray-600 dark:text-gray-300">
                        {item.label}
                      </p>
                      <p className="mt-2 text-2xl font-semibold tracking-tight text-black dark:text-white">
                        {item.value}
                      </p>
                      <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                        {item.hint}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-2xl border border-black/10 bg-gray-50 p-5 dark:border-white/10 dark:bg-white/5">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-black dark:text-white">
                      Quick actions
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-300">
                      Today
                    </p>
                  </div>

                  <div className="mt-4 grid gap-3">
                    {[
                      { icon: FileText, title: "Upload lease documents", meta: "2 files pending" },
                      { icon: Users, title: "Review tenant onboarding", meta: "3 new tenants" },
                      { icon: Wrench, title: "Resolve maintenance request", meta: "1 urgent" },
                    ].map((item) => (
                      <div
                        key={item.title}
                        className="flex items-center gap-3 rounded-xl bg-white border border-black/10 p-3 dark:bg-white/5 dark:border-white/10"
                      >
                        <item.icon className="h-4 w-4 text-gray-700 dark:text-gray-200" />
                        <div className="min-w-0">
                          <p className="text-sm font-medium truncate text-black dark:text-white">
                            {item.title}
                          </p>
                          <p className="text-xs text-gray-600 dark:text-gray-300">
                            {item.meta}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <p className="mt-6 text-xs text-gray-500 dark:text-gray-400">
                  This is a visual preview. Your real dashboard will show live data.
                </p>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
