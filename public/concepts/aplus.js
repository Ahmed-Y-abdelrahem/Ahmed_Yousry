const dialog = document.querySelector('#lightbox')
const image = document.querySelector('#lightbox-image')
const title = document.querySelector('#lightbox-title')
const original = document.querySelector('#full-image')

document.querySelectorAll('[data-lightbox]').forEach(link => {
  link.addEventListener('click', event => {
    if (!dialog.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    const alt = link.dataset.alt || link.querySelector('img').alt
    title.textContent = alt
    image.alt = alt
    image.src = link.href
    original.href = link.href
    dialog.showModal()
  })
})

dialog.addEventListener('click', event => {
  if (event.target === dialog) {
    const rect = dialog.getBoundingClientRect()
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close()
  }
})
dialog.addEventListener('close', () => image.removeAttribute('src'))

const select = document.querySelector('#platform')
const campaigns = [...document.querySelectorAll('[data-platform]')]
const empty = document.querySelector('#empty-campaigns')
select.addEventListener('change', () => {
  let count = 0
  for (const campaign of campaigns) {
    campaign.hidden = Boolean(select.value && campaign.dataset.platform !== select.value)
    if (!campaign.hidden) count++
  }
  empty.hidden = count !== 0
})

const toolGroups = [...document.querySelectorAll('.tool-group')]
for (const group of toolGroups) group.addEventListener('toggle', () => {
  if (group.open) for (const other of toolGroups) if (other !== group) other.open = false
})

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.add('enter')
      observer.unobserve(entry.target)
    }
  }, { threshold: 0.12 })
  document.querySelectorAll('.section-intro, .feature, .project-0, .certificate-grid').forEach(element => observer.observe(element))
}
