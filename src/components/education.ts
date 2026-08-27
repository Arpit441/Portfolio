import { portfolio } from '../data/portfolio'

export function renderEducation(): string {
  const { education } = portfolio

  return `
    <section id="education" class="section-padding bg-slate-950">
      <div class="max-w-6xl mx-auto px-6">
        <div class="section-header animate-on-scroll">
          <span class="section-label">Education</span>
          <h2 class="section-title">Academic background</h2>
        </div>

        <div class="max-w-3xl animate-on-scroll">
          <div class="glass-card p-8">
            <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
              <div>
                <h3 class="text-xl font-semibold text-white mb-1">${education.degree}</h3>
                <p class="text-emerald-400 font-medium">${education.school}</p>
              </div>
              <div class="text-right shrink-0">
                <p class="text-sm text-emerald-400 font-medium">${education.period}</p>
                <p class="text-sm text-slate-500 mt-1">${education.gpa}</p>
              </div>
            </div>

            <p class="text-slate-400 mb-6">
              Minor in <span class="text-white">${education.minor}</span>
            </p>

            <div>
              <p class="text-sm font-medium text-slate-500 uppercase tracking-wider mb-3">Relevant Coursework</p>
              <div class="flex flex-wrap gap-2">
                ${education.coursework
                  .map((course) => `<span class="skill-tag">${course}</span>`)
                  .join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
}
