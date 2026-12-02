const slides = [...document.querySelectorAll('article')]
const previous = document.querySelector('#previous')
const next = document.querySelector('#next')
const main = document.querySelector('main')
let current = 1

function showSlide() {
  const requested = Number(location.hash.slice(1))
  current = Number.isInteger(requested) && requested >= 1 && requested <= slides.length ? requested : 1
  slides.forEach((slide, index) => { slide.hidden = index + 1 !== current })
  previous.disabled = current === 1
  next.disabled = current === slides.length
  document.title = `Slide ${current} · ${slides[current - 1].querySelector('h1').textContent} · Speaker notes`
  main.focus({ preventScroll: true })
  main.scrollTop = 0
}

function move(offset) {
  const target = current + offset
  if (target >= 1 && target <= slides.length)
    location.hash = String(target)
}

previous.addEventListener('click', () => move(-1))
next.addEventListener('click', () => move(1))
window.addEventListener('hashchange', showSlide)
window.addEventListener('keydown', (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault()
    move(event.key === 'ArrowLeft' ? -1 : 1)
  }
})
showSlide()
