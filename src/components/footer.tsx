import Link from "next/link";

type FooterLink = {
  href: string;
  label: string;
};

const links: FooterLink[] = [
  { href: "https://github.com/", label: "GitHub" },
  { href: "https://x.com/", label: "Twitter" },
  { href: "https://vercel.com/", label: "Vercel" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-zinc-200 bg-white/70 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/70">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row sm:gap-6">
        <p className="text-center text-sm text-zinc-600 dark:text-zinc-400">
          © {year} AI Form Builder. All rights reserved.
        </p>

        <nav className="flex items-center gap-4 text-sm">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="text-zinc-700 transition-colors hover:text-black dark:text-zinc-300 dark:hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}


