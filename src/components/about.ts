import { portfolio } from '../data/portfolio'

export function renderAbout(): string {
  return `
    <section id="about" class="section-padding bg-slate-950">
      <div class="max-w-6xl mx-auto px-6">
        <div class="section-header animate-on-scroll">
          <span class="section-label">About Me</span>
          <h2 class="section-title">Building things that matter</h2>
        </div>

        <div class="grid lg:grid-cols-5 gap-12 lg:gap-16 items-center">
          <div class="lg:col-span-3 animate-on-scroll">
            <p class="text-lg text-slate-400 leading-relaxed mb-6">
              ${portfolio.about.bio}
            </p>
            <p class="text-lg text-slate-400 leading-relaxed mb-8">
              BITS Pilani graduate with a minor in Computer and Intelligence. Currently building production AI systems at ADAEQUARE — from RAG chatbots to intelligent document processing pipelines.
            </p>
            <div class="flex items-center gap-3 text-slate-500">
              <svg class="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
              <span>${portfolio.location}</span>
            </div>
          </div>

          <div class="lg:col-span-2 grid grid-cols-1 gap-4 animate-on-scroll delay-200">
            ${portfolio.about.highlights
              .map(
                (item) => `
              <div class="stat-card">
                <div class="text-3xl font-bold gradient-text mb-1">${item.value}</div>
                <div class="text-sm text-slate-500">${item.label}</div>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      </div>
    </section>
  `
}
