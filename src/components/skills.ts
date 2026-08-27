import { portfolio } from '../data/portfolio'

export function renderSkills(): string {
  return `
    <section id="skills" class="section-padding bg-slate-900/50">
      <div class="max-w-6xl mx-auto px-6">
        <div class="section-header animate-on-scroll">
          <span class="section-label">Skills</span>
          <h2 class="section-title">Technologies I work with</h2>
        </div>

        <div class="grid md:grid-cols-2 gap-6">
          ${portfolio.skills
            .map(
              (group, i) => `
            <div class="skill-card animate-on-scroll" style="transition-delay: ${i * 100}ms">
              <div class="flex items-center gap-3 mb-6">
                <div class="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                  <svg class="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>
                  </svg>
                </div>
                <h3 class="text-lg font-semibold text-white">${group.category}</h3>
              </div>
              <div class="flex flex-wrap gap-2">
                ${group.items
                  .map(
                    (skill) =>
                      `<span class="skill-tag">${skill}</span>`
                  )
                  .join('')}
              </div>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    </section>
  `
}
