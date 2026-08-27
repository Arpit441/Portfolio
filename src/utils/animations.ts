export function initScrollAnimations(): void {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  )

  document.querySelectorAll('.animate-on-scroll').forEach((el) => {
    observer.observe(el)
  })
}

export function initNavbarScroll(): void {
  const nav = document.querySelector<HTMLElement>('#navbar')
  if (!nav) return

  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 20)
  }

  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
}

export function initMobileMenu(): void {
  const toggle = document.querySelector<HTMLButtonElement>('#menu-toggle')
  const menu = document.querySelector<HTMLElement>('#mobile-menu')
  const links = document.querySelectorAll<HTMLAnchorElement>('#mobile-menu a')

  toggle?.addEventListener('click', () => {
    const open = menu?.classList.toggle('open')
    toggle.setAttribute('aria-expanded', String(open))
    document.body.style.overflow = open ? 'hidden' : ''
  })

  links.forEach((link) => {
    link.addEventListener('click', () => {
      menu?.classList.remove('open')
      toggle?.setAttribute('aria-expanded', 'false')
      document.body.style.overflow = ''
    })
  })
}

export function initSmoothScroll(): void {
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href')
      if (!href || href === '#') return

      const target = document.querySelector(href)
      if (!target) return

      e.preventDefault()
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  })
}
