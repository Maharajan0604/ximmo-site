"use client";

import FadeIn from "../components/FadeIn";

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-24">
      <FadeIn>
        <div className="text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-white">
            Contact us
          </h1>
          <p className="mt-4 text-gray-600 dark:text-gray-300 max-w-xl mx-auto">
            Have a question or need support? Send us a message and we’ll get back
            to you.
          </p>
        </div>
      </FadeIn>

      <FadeIn delay={0.05}>
        <form
          className="mx-auto mt-16 max-w-xl space-y-6"
          onSubmit={(e) => {
            e.preventDefault();
            alert("Your message has been submitted successfully.");
          }}
        >
          <div>
            <label className="block text-sm font-medium text-black dark:text-white">
              Name
            </label>
            <input
              type="text"
              placeholder="Your name"
              required
              className="mt-2 w-full rounded-xl border border-black/10 bg-white px-4 py-2.5 text-sm text-black focus:outline-none focus:ring-2 focus:ring-black dark:border-white/10 dark:bg-white/5 dark:text-white dark:focus:ring-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-black dark:text-white">
              Email
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              required
              className="mt-2 w-full rounded-xl border border-black/10 bg-white px-4 py-2.5 text-sm text-black focus:outline-none focus:ring-2 focus:ring-black dark:border-white/10 dark:bg-white/5 dark:text-white dark:focus:ring-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-black dark:text-white">
              Message
            </label>
            <textarea
              rows={5}
              placeholder="Tell us how we can help"
              required
              className="mt-2 w-full rounded-xl border border-black/10 bg-white px-4 py-2.5 text-sm text-black focus:outline-none focus:ring-2 focus:ring-black dark:border-white/10 dark:bg-white/5 dark:text-white dark:focus:ring-white"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-black py-3 text-sm font-medium text-white hover:bg-gray-800 transition dark:bg-white dark:text-black dark:hover:bg-gray-200"
          >
            Send message
          </button>
        </form>
      </FadeIn>
    </section>
  );
}
