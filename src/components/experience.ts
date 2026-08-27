import { portfolio } from '../data/portfolio'

export function renderExperience(): string {
  return `
    <section id="experience" class="section-padding bg-slate-900/50">
      <div class="max-w-6xl mx-auto px-6">
        <div class="section-header animate-on-scroll">
          <span class="section-label">Experience</span>
          <h2 class="section-title">Where I've worked</h2>
        </div>

        <div class="relative max-w-3xl">
          <div class="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-emerald-500/50 via-slate-700 to-transparent"></div>

          <div class="space-y-8">
            ${portfolio.experience
              .map(
                (job, i) => `
              <div class="timeline-item animate-on-scroll relative pl-12" style="transition-delay: ${i * 150}ms">
                <div class="absolute left-0 top-1.5 w-10 h-10 rounded-full bg-slate-900 border-2 border-emerald-500/50 flex items-center justify-center">
                  <div class="w-3 h-3 rounded-full bg-emerald-400"></div>
                </div>
                <div class="glass-card p-6">
                  <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                    <h3 class="text-lg font-semibold text-white">${job.role}</h3>
                    <span class="text-sm text-emerald-400 font-medium">${job.period}</span>
                  </div>
                  <p class="text-emerald-400/80 text-sm font-medium mb-3">${job.company}</p>
                  <p class="text-slate-400 leading-relaxed">${job.description}</p>
                </div>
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
