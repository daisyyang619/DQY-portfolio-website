import { sitePath } from "../data/site-path"
import type { ImpactEntry } from "../data/impact"

export function ImpactCard({ entry, platform = false }: { entry: ImpactEntry; platform?: boolean }) {
  return <article className={"journal-card impact-card" + (platform ? " platform-card" : "")}>
    {entry.cover && <img src={sitePath(entry.cover)} alt="" loading="lazy" />}
    <div className="impact-card-body">
      <p className="journal-mono">{entry.location}{!platform && " · " + entry.sector}</p>
      <h4>{entry.title}</h4>
      {platform && <p className="career-role">{entry.sector}</p>}
      {entry.figure && <div className="project-figure"><strong>{entry.figure}</strong><span>{entry.figureLabel}</span></div>}
      <p>{entry.summary}</p>
      {entry.status && <p className="project-status">{entry.status}</p>}
      {entry.date && <time dateTime={entry.date}>{entry.date}</time>}
      <details className="journal-details"><summary>{platform ? "Platform details" : "Project details"}</summary>
        {entry.details && <p>{entry.details}</p>}
        {entry.contribution && <p><strong>My contribution</strong> {entry.contribution}</p>}
        {entry.tags.length > 0 && <ul className="journal-tags">{entry.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>}
        {entry.disclosureInDetails && <a className="journal-link" href={entry.url}>Read EBRD project disclosure</a>}
      </details>
      {!entry.disclosureInDetails && <a className="journal-link" href={entry.url}>Official EBRD source<span className="sr-only"> for {entry.title}</span></a>}
    </div>
  </article>
}
