import { portfolio } from '../data/portfolio'

export function renderFooter(): string {
  const year = new Date().getFullYear()

  return `
    <footer class="border-t border-slate-800/50 bg-slate-950 py-8">
      <div class="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p class="text-sm text-slate-500">
          &copy; ${year} ${portfolio.name}. Built with passion.
        </p>
        <a href="#" class="text-sm text-slate-500 hover:text-emerald-400 transition-colors">
          Back to top &uarr;
        </a>
      </div>
    </footer>
  `
}
