import { sitePath } from "../data/site-path"
import { getPublications } from "../data/publications"

export function Publications({ featuredOnly = false }: { featuredOnly?: boolean }) {
  const entries = getPublications().filter(item => !featuredOnly || item.featured)
  return <div className="insight-grid">{entries.map(item => <article key={item.title} className={"journal-card editorial-publication " + item.variant}>
    <div className="insight-cover">{item.cover ? <><img src={sitePath(item.cover)} alt="" loading="lazy" /><span className="sr-only">{item.publisher}</span></> : <><span className="journal-mono">{item.publisher}</span><strong aria-hidden="true">{item.shortTitle}</strong></>}</div>
    <div className="insight-copy">
      <p className="journal-mono">{item.type}{item.date && <> · <time dateTime={item.date}>{item.dateLabel ?? item.date}</time></>}</p>
      <h3>{item.title}</h3>
      <p className="insight-category">{item.category}</p>
      <p>{item.summary}</p>
      {item.authors.length === 1 && <p className="insight-byline">By {item.authors[0]}</p>}
      {item.doi && <p className="insight-doi"><a className="journal-link" href={"https://doi.org/" + item.doi}>DOI {item.doi}</a></p>}
      <details className="journal-details"><summary>{item.details ? "Research summary and authors" : "Themes"}</summary>
        {item.details && <p>{item.details}</p>}
        {item.authors.length > 1 && <p><strong>Authors</strong> {item.authors.join(", ")}</p>}
        <ul className="journal-tags">{item.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
      </details>
      <a className="journal-link" href={item.url}>{item.action}</a>
    </div>
  </article>)}</div>
}
