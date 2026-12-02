import { readFile } from 'node:fs/promises'
import MarkdownIt from 'markdown-it'

const notesFile = new URL('./speaker-notes.md', import.meta.url)
const md = new MarkdownIt()

function renderSlideBody(body) {
  const source = body.join('\n').trim()
  const [cues, ...memo] = source.split(/\n\n(?=\*\*Memo)/)
  const notes = []
  const remainder = cues.replace(/^- (.+)\n\n((?:  .+\n)*  .+)$/gm, (_, cue, detail) => {
    notes.push(`<li><details class="cue" open>
    <summary>${md.renderInline(cue)}</summary>
    ${md.render(detail.replace(/^  /gm, ''))}
  </details></li>`)
    return ''
  })
  const cueList = notes.length && !remainder.trim()
    ? `<ul class="cues">${notes.join('\n')}</ul>`
    : md.render(cues)
  return cueList + md.render(memo.join('\n\n'))
}

function renderNotes(source) {
  const [intro, ...sections] = source.trim().split(/^## /m)
  if (!sections.length)
    throw new Error('Expected numbered slide headings in speaker-notes.md')

  const articles = sections.map((section, index) => {
    const [heading, ...body] = section.split('\n')
    const match = /^(\d+) · (.+) · (.+)$/.exec(heading.trim())
    if (!match || Number(match[1]) !== index + 1)
      throw new Error(`Expected heading for slide ${index + 1} in speaker-notes.md, got "${heading}"`)

    const [, number, title, timing] = match
    return `<article${index ? ' hidden' : ''}>
      <p class="position">Slide ${number} of ${sections.length} <span>· ${md.utils.escapeHtml(timing)}</span></p>
      <h1>${md.renderInline(title)}</h1>
      ${renderSlideBody(body)}
    </article>`
  })

  const context = intro.replace(/^# .*\n/, '').trim()
  return articles.join('\n') + `<details><summary>Timing and source</summary>${md.render(context)}</details>`
}

export default {
  build: { rollupOptions: { input: ['index.html', 'speaker/index.html'] } },
  plugins: [{
    name: 'speaker-notes',
    async transformIndexHtml(html, context) {
      if (!context.filename.endsWith('/speaker/index.html'))
        return html
      const articlesHtml = renderNotes(await readFile(notesFile, 'utf8'))
      return html.replace('<!-- speaker-notes -->', () => articlesHtml)
    },
  }],
}
