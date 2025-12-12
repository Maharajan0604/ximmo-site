import FadeIn from "../components/FadeIn";
import { UserPlus, Building2, LayoutDashboard } from "lucide-react";

export default function HowItWorksPage() {
  const steps = [
    {
      step: "01",
      title: "Create your account",
      desc: "Sign up and access your property dashboard in minutes.",
      icon: UserPlus,
    },
    {
      step: "02",
      title: "Add your properties",
      desc: "Register units, tenants and rental details easily.",
      icon: Building2,
    },
    {
      step: "03",
      title: "Manage with clarity",
      desc: "Track rent, maintenance and documents from one place.",
      icon: LayoutDashboard,
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <FadeIn>
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-white">
            How X&apos;Immo works
          </h1>
          <p className="mt-4 text-gray-600 dark:text-gray-300">
            A simple workflow designed to remove complexity.
          </p>
        </div>
      </FadeIn>

      <div className="mt-16 grid gap-10 md:grid-cols-3 [grid-auto-rows:1fr]">
        {steps.map((item, i) => (
          <FadeIn key={item.step} delay={i * 0.08}>
            <div className="h-full rounded-2xl border border-black/10 bg-white p-8 text-center dark:border-white/10 dark:bg-white/5">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-black/10 dark:border-white/10">
                <item.icon className="h-5 w-5 text-black dark:text-white" />
              </div>

              <div className="mt-6 text-4xl font-semibold text-gray-300 dark:text-white/20">
                {item.step}
              </div>

              <h3 className="mt-4 text-lg font-medium text-black dark:text-white">
                {item.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                {item.desc}
              </p>
            </div>
          </FadeIn>
        ))}
      </div>

      <FadeIn>
        <div className="mt-24 rounded-3xl border border-black/10 bg-gray-50 p-10 text-center dark:border-white/10 dark:bg-white/5">
          <h2 className="text-2xl font-semibold tracking-tight text-black dark:text-white">
            Start managing without friction
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-gray-600 dark:text-gray-300">
            X&apos;Immo keeps everything structured so you can focus on growing your
            property portfolio.
          </p>
        </div>
      </FadeIn>
    </section>
  );
}
