import { portfolio } from '../data/portfolio'

export function renderContact(): string {
  return `
    <section id="contact" class="section-padding bg-slate-950 relative overflow-hidden">
      <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-emerald-900/10 via-transparent to-transparent"></div>

      <div class="max-w-6xl mx-auto px-6 relative z-10">
        <div class="section-header animate-on-scroll text-center">
          <span class="section-label">Contact</span>
          <h2 class="section-title">Let's work together</h2>
          <p class="section-subtitle mx-auto">Have a project in mind or want to discuss opportunities? I'd love to hear from you.</p>
        </div>

        <div class="grid lg:grid-cols-2 gap-12 max-w-4xl mx-auto">
          <div class="animate-on-scroll">
            <form id="contact-form" class="space-y-5">
              <div>
                <label for="name" class="block text-sm font-medium text-slate-400 mb-2">Name</label>
                <input type="text" id="name" name="name" required placeholder="John Doe" class="form-input" />
              </div>
              <div>
                <label for="email" class="block text-sm font-medium text-slate-400 mb-2">Email</label>
                <input type="email" id="email" name="email" required placeholder="john@example.com" class="form-input" />
              </div>
              <div>
                <label for="message" class="block text-sm font-medium text-slate-400 mb-2">Message</label>
                <textarea id="message" name="message" required rows="5" placeholder="Tell me about your project..." class="form-input resize-none"></textarea>
              </div>
              <button type="submit" class="btn-primary w-full py-3 text-base">
                Send Message
                <svg class="w-4 h-4 ml-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>
              </button>
            </form>
          </div>

          <div class="animate-on-scroll delay-200 flex flex-col justify-center space-y-8">
            <div>
              <h3 class="text-lg font-semibold text-white mb-4">Get in touch directly</h3>
              <div class="space-y-4">
                <a href="mailto:${portfolio.email}" class="flex items-center gap-4 group">
                  <div class="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center group-hover:bg-emerald-500/20 transition-colors">
                    <svg class="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                  </div>
                  <div>
                    <p class="text-sm text-slate-500">Email</p>
                    <p class="text-white group-hover:text-emerald-400 transition-colors">${portfolio.email}</p>
                  </div>
                </a>
                <a href="tel:${portfolio.phone.replace(/\s/g, '')}" class="flex items-center gap-4 group">
                  <div class="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center group-hover:bg-emerald-500/20 transition-colors">
                    <svg class="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                  </div>
                  <div>
                    <p class="text-sm text-slate-500">Phone</p>
                    <p class="text-white group-hover:text-emerald-400 transition-colors">${portfolio.phone}</p>
                  </div>
                </a>
              </div>
            </div>

            <div>
              <h3 class="text-lg font-semibold text-white mb-4">Connect on social</h3>
              <div class="flex gap-4">
                <a href="${portfolio.social.github}" target="_blank" rel="noopener" class="social-icon-lg" aria-label="GitHub">
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                </a>
                <a href="${portfolio.social.linkedin}" target="_blank" rel="noopener" class="social-icon-lg" aria-label="LinkedIn">
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
}
