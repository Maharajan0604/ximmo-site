import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-black/10 dark:border-white/10">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-8 md:grid-cols-3 items-center">
          <div>
            <div className="flex items-center gap-2 font-semibold text-lg text-black dark:text-white">
              <div className="h-9 w-9 rounded-xl bg-black text-white dark:bg-white dark:text-black flex items-center justify-center">
                X
              </div>
              X&apos;Immo
            </div>
            <p className="mt-3 text-sm text-gray-600 dark:text-gray-300 max-w-xs">
              A modern platform to manage properties, tenants and maintenance
              without complexity.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-gray-600 dark:text-gray-300">
            <Link href="/" className="hover:text-black dark:hover:text-white transition">
              Home
            </Link>
            <Link href="/features" className="hover:text-black dark:hover:text-white transition">
              Features
            </Link>
            <Link href="/how-it-works" className="hover:text-black dark:hover:text-white transition">
              How It Works
            </Link>
            <Link href="/about" className="hover:text-black dark:hover:text-white transition">
              About
            </Link>
            <Link href="/contact" className="hover:text-black dark:hover:text-white transition">
              Contact
            </Link>
          </div>

          <div className="text-center md:text-right text-sm text-gray-500 dark:text-gray-400">
            © {new Date().getFullYear()} X&apos;Immo. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
