import FadeIn from "../components/FadeIn";
import {
  Building2,
  Users,
  Wallet,
  Wrench,
  FileText,
  LayoutDashboard,
} from "lucide-react";

export default function FeaturesPage() {
  const features = [
    {
      title: "Property management",
      desc: "Store all property details, units and photos in one organized place.",
      icon: Building2,
    },
    {
      title: "Tenant management",
      desc: "Keep tenant profiles, lease details and documents ready anytime.",
      icon: Users,
    },
    {
      title: "Rent tracking",
      desc: "Track rent, deposits and payment status without manual effort.",
      icon: Wallet,
    },
    {
      title: "Maintenance requests",
      desc: "Manage issues, requests and resolution status with clarity.",
      icon: Wrench,
    },
    {
      title: "Document storage",
      desc: "Securely upload and access important property files.",
      icon: FileText,
    },
    {
      title: "Smart dashboard",
      desc: "Get a clear overview of properties, tenants and performance.",
      icon: LayoutDashboard,
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <FadeIn>
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-white">
            Features built for clarity
          </h1>
          <p className="mt-4 text-gray-600 dark:text-gray-300">
            Everything you need to manage properties efficiently from one platform.
          </p>
        </div>
      </FadeIn>

      <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 [grid-auto-rows:1fr]">
        {features.map((feature, i) => (
          <FadeIn key={feature.title} delay={i * 0.05}>
            <div className="h-full rounded-2xl border border-black/10 bg-white p-6 transition hover:shadow-md dark:border-white/10 dark:bg-white/5">
              <feature.icon className="h-6 w-6 text-black dark:text-white" />
              <h3 className="mt-4 text-lg font-medium text-black dark:text-white">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                {feature.desc}
              </p>
            </div>
          </FadeIn>
        ))}
      </div>

      <FadeIn>
        <div className="mt-24 rounded-3xl border border-black/10 bg-gray-50 p-10 text-center dark:border-white/10 dark:bg-white/5">
          <h2 className="text-2xl font-semibold tracking-tight text-black dark:text-white">
            Built to scale with your properties
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-gray-600 dark:text-gray-300">
            Whether you manage one unit or many, X&apos;Immo keeps everything simple,
            structured and transparent.
          </p>
        </div>
      </FadeIn>
    </section>
  );
}
