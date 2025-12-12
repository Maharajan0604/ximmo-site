import FadeIn from "../components/FadeIn";

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-24">
      <FadeIn>
        <div className="text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-white">
            About X&apos;Immo
          </h1>
          <p className="mt-4 text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            A platform built to simplify how properties are managed.
          </p>
        </div>
      </FadeIn>

      <div className="mt-16 space-y-14">
        <FadeIn>
          <div>
            <h2 className="text-lg font-medium text-black dark:text-white">
              What it is
            </h2>
            <p className="mt-3 text-gray-600 dark:text-gray-300 leading-relaxed">
              X&apos;Immo is a modern property management platform designed for
              landlords and property managers to handle properties, tenants, rent,
              maintenance and documents from a single dashboard.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.05}>
          <div>
            <h2 className="text-lg font-medium text-black dark:text-white">
              The problem it solves
            </h2>
            <p className="mt-3 text-gray-600 dark:text-gray-300 leading-relaxed">
              Managing properties through spreadsheets, messages and disconnected
              tools leads to errors and wasted time. X&apos;Immo replaces that
              chaos with structure and clarity.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div>
            <h2 className="text-lg font-medium text-black dark:text-white">
              Our vision
            </h2>
            <p className="mt-3 text-gray-600 dark:text-gray-300 leading-relaxed">
              Our vision is to make property management effortless, transparent and
              scalable for landlords of all sizes.
            </p>
          </div>
        </FadeIn>
      </div>

      <FadeIn>
        <div className="mt-24 rounded-3xl border border-black/10 bg-gray-50 p-10 text-center dark:border-white/10 dark:bg-white/5">
          <p className="text-gray-800 dark:text-gray-200 font-medium">
            Built with simplicity, clarity and growth in mind.
          </p>
        </div>
      </FadeIn>
    </section>
  );
}
