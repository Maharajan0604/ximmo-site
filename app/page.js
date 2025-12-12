import Hero from "./components/Hero";
import FadeIn from "./components/FadeIn";
import { Building2, Users, Wallet, Wrench, FileText, LayoutDashboard } from "lucide-react";

export default function Home() {
  const features = [
    { title: "Property Management", icon: Building2, desc: "Organize properties and units in one place." },
    { title: "Tenant Management", icon: Users, desc: "Track tenants, leases and occupancy clearly." },
    { title: "Rent Tracking", icon: Wallet, desc: "Monitor payments, due dates and deposits." },
    { title: "Maintenance Requests", icon: Wrench, desc: "Handle issues and requests without chaos." },
    { title: "Document Storage", icon: FileText, desc: "Store agreements and files securely." },
    { title: "Smart Dashboard", icon: LayoutDashboard, desc: "See everything at a glance with insights." },
  ];

  const steps = [
    { step: "01", title: "Create your account", desc: "Get started in minutes with a simple signup." },
    { step: "02", title: "Add your properties", desc: "Register units, tenants and documents easily." },
    { step: "03", title: "Manage effortlessly", desc: "Track rent, maintenance and performance." },
  ];

  return (
    <>
      <Hero />

      <FadeIn>
        <section className="mx-auto max-w-7xl px-6 py-24">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-black dark:text-white">
              Everything you need to manage property
            </h2>
            <p className="mt-4 text-gray-600 dark:text-gray-300">
              X&apos;Immo brings properties, tenants, rent and maintenance into one
              simple platform.
            </p>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.05}>
                <div className="rounded-2xl border border-black/10 bg-white p-6 transition hover:shadow-md dark:border-white/10 dark:bg-white/5">
                  <item.icon className="h-6 w-6 text-black dark:text-white" />
                  <h3 className="mt-4 text-lg font-medium text-black dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                    {item.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>
      </FadeIn>

      <FadeIn>
        <section className="border-y border-black/5 bg-gray-50 dark:border-white/10 dark:bg-white/5">
          <div className="mx-auto max-w-7xl px-6 py-24">
            <h2 className="text-center text-3xl font-semibold tracking-tight text-black dark:text-white">
              How it works
            </h2>

            <div className="mt-16 grid gap-10 md:grid-cols-3">
              {steps.map((item, i) => (
                <FadeIn key={item.step} delay={i * 0.08}>
                  <div className="rounded-2xl border border-black/10 bg-white p-8 text-center dark:border-white/10 dark:bg-white/5">
                    <div className="text-4xl font-semibold text-gray-300 dark:text-white/20">
                      {item.step}
                    </div>
                    <h3 className="mt-4 text-lg font-medium text-black dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                      {item.desc}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      </FadeIn>

      <FadeIn>
        <section className="mx-auto max-w-5xl px-6 py-24">
          <h2 className="text-center text-3xl font-semibold tracking-tight text-black dark:text-white">
            About X&apos;Immo
          </h2>

          <div className="mt-12 space-y-10">
            <div>
              <h3 className="text-lg font-medium text-black dark:text-white">
                What it is
              </h3>
              <p className="mt-2 text-gray-600 dark:text-gray-300">
                X&apos;Immo is a modern property management platform designed for
                landlords and property managers.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-medium text-black dark:text-white">
                The problem it solves
              </h3>
              <p className="mt-2 text-gray-600 dark:text-gray-300">
                It replaces spreadsheets, manual tracking and scattered tools with
                one reliable system.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-medium text-black dark:text-white">
                Our vision
              </h3>
              <p className="mt-2 text-gray-600 dark:text-gray-300">
                To make property management simple, transparent and stress-free.
              </p>
            </div>
          </div>
        </section>
      </FadeIn>
    </>
  );
}
