export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-20 border-t border-slate-200 bg-white text-slate-600">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm md:flex-row">
        <p className="text-center md:text-left">
          © {year} lindseyk.dev — Crafted with Next.js & TailwindCSS
        </p>

        <ul className="flex flex-wrap items-center justify-center gap-4 text-slate-500">
          <li>
            <a
              href="https://lindseyk.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-800 transition-colors"
            >
              Home
            </a>
          </li>
        
          <li>
            <a
              href="/contact"
              className="hover:text-slate-800 transition-colors"
            >
              Contact
            </a>
          </li>
          <li>
            <a
              href="https://github.com/codelikeagirl29"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-800 transition-colors"
            >
              GitHub
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
