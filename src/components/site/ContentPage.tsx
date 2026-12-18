import type { ReactNode } from 'react'
import { SiteHeader } from '@/components/site/SiteHeader'
import { SiteFooter } from '@/components/site/SiteFooter'
import type { PageContent } from '@/config/pageContent'

interface Props {
  content: PageContent
  note?: string
  schema?: object
}

const LINK_PATTERN = /(https?:\/\/[^\s]+[^\s.,]|[\w.]+@[\w.]+\w)/

function linkify(text: string): ReactNode[] {
  return text.split(LINK_PATTERN).map((part, index) => {
    if (index % 2 === 0) return part
    return <a key={part + index} href={part.includes('@') ? `mailto:${part}` : part}>{part}</a>
  })
}

export function ContentPage({ content, note, schema }: Props) {
  return (
    <>
      {schema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />}
      <SiteHeader />
      <main className="legal-page">
        <article>
          <p className="legal-kicker">{content.kicker}</p>
          <h1>{content.title}</h1>
          {note && <p>{note}</p>}
          {content.sections.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{linkify(paragraph)}</p>)}
            </section>
          ))}
        </article>
      </main>
      <SiteFooter />
    </>
  )
}
