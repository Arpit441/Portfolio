import './style.css'
import { renderNavbar } from './components/navbar'
import { renderHero } from './components/hero'
import { renderAbout } from './components/about'
import { renderSkills } from './components/skills'
import { renderProjects } from './components/projects'
import { renderExperience } from './components/experience'
import { renderEducation } from './components/education'
import { renderContact } from './components/contact'
import { renderFooter } from './components/footer'
import {
  initScrollAnimations,
  initNavbarScroll,
  initMobileMenu,
  initSmoothScroll,
} from './utils/animations'

const app = document.querySelector<HTMLDivElement>('#app')!

app.innerHTML = `
  ${renderNavbar()}
  <main>
    ${renderHero()}
    ${renderAbout()}
    ${renderSkills()}
    ${renderProjects()}
    ${renderExperience()}
    ${renderEducation()}
    ${renderContact()}
  </main>
  ${renderFooter()}
`

initScrollAnimations()
initNavbarScroll()
initMobileMenu()
initSmoothScroll()

const form = document.querySelector<HTMLFormElement>('#contact-form')
form?.addEventListener('submit', (e) => {
  e.preventDefault()
  const btn = form.querySelector<HTMLButtonElement>('button[type="submit"]')
  if (btn) {
    const original = btn.innerHTML
    btn.innerHTML = 'Message Sent!'
    btn.disabled = true
    setTimeout(() => {
      btn.innerHTML = original
      btn.disabled = false
      form.reset()
    }, 3000)
  }
})
