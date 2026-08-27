import { portfolio } from '../data/portfolio'

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
]

export function renderNavbar(): string {
  const initials = portfolio.name
    .split(' ')
    .map((n) => n[0])
    .join('')

  return `
    <nav id="navbar" class="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      <div class="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" class="flex items-center gap-3 group">
          <div class="w-9 h-9 rounded-lg bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center text-sm font-bold text-slate-950 transition-transform group-hover:scale-105">
            ${initials}
          </div>
          <span class="font-semibold text-white hidden sm:block">${portfolio.name.split(' ')[0]}</span>
        </a>

        <div class="hidden md:flex items-center gap-8">
          ${navLinks
            .map(
              (link) =>
                `<a href="${link.href}" class="nav-link text-sm text-slate-400 hover:text-white transition-colors">${link.label}</a>`
            )
            .join('')}
        </div>

        <div class="hidden md:block">
          <a href="#contact" class="btn-primary text-sm">Let's Talk</a>
        </div>

        <button id="menu-toggle" class="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg border border-slate-700/50 hover:border-slate-600 transition-colors" aria-label="Toggle menu" aria-expanded="false">
          <span class="menu-bar w-5 h-0.5 bg-white transition-all"></span>
          <span class="menu-bar w-5 h-0.5 bg-white transition-all"></span>
          <span class="menu-bar w-5 h-0.5 bg-white transition-all"></span>
        </button>
      </div>

      <div id="mobile-menu" class="md:hidden fixed inset-0 top-[72px] bg-slate-950/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8 opacity-0 pointer-events-none transition-opacity duration-300">
        ${navLinks
          .map(
            (link) =>
              `<a href="${link.href}" class="text-2xl font-medium text-slate-300 hover:text-white transition-colors">${link.label}</a>`
          )
          .join('')}
        <a href="#contact" class="btn-primary mt-4">Let's Talk</a>
      </div>
    </nav>
  `
}
