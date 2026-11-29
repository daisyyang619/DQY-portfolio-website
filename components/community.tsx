import { sitePath } from "../data/site-path"
import { Building2, Flame, Snowflake, Waypoints } from "lucide-react"
import { climateNow, engagements, exhibition, knowledgeHosts } from "../data/community"
import styles from "./community.module.css"

const themeIcons = [Snowflake, Waypoints, Flame, Building2]

function Tags({ values }: { values: string[] }) {
  return <ul className="journal-tags">{values.map(value => <li key={value}>{value}</li>)}</ul>
}

export function Community() {
  const events = engagements.filter(event => event.published && event.title && event.date && event.location && event.category && event.description && event.photo)
  const [cover, ...gallery] = exhibition.photos
  return <div id="community" className={`editorial ${styles.community}`}>
    <section id="knowledge" className="shell section" aria-labelledby="knowledge-heading">
      <header className="editorial-heading">
        <p className="journal-mono">Knowledge Sharing</p>
        <h2 id="knowledge-heading">Knowledge without borders.</h2>
        <p>I believe knowledge grows when it is shared. Through invited talks, university engagements and interactive workshops, I enjoy connecting professional practice with the curiosity and aspirations of the next generation.</p>
      </header>
      <ul className={styles.hosts} aria-label="Institutions that have invited me to share my experience">
        {knowledgeHosts.map(host => <li key={host.name}>{host.name}</li>)}
      </ul>
      {events.length > 0 && <div className={styles.events} role="region" aria-label="Selected speaking engagements and workshops" tabIndex={0}>
        {events.map(event => <article className="journal-card" key={event.host + event.title + event.date}>
          {event.photo && <img src={sitePath(event.photo.src)} alt={event.photo.alt} loading="lazy" />}
          <p className="journal-mono">{event.host} · {event.category}</p>
          <h3>{event.title}</h3>
          <p><time dateTime={event.date}>{event.date}</time> · {event.location}</p>
          <p>{event.description}</p>
          {event.takeaways?.length ? <details className="journal-details"><summary>Key takeaways</summary><ul>{event.takeaways.map(note => <li key={note}>{note}</li>)}</ul></details> : null}
          {event.url && <a className="journal-link" href={event.url}>Official event page</a>}
        </article>)}
      </div>}
      <div className={styles.knowledgeFooter}>
        <div><h3>Let&apos;s exchange ideas.</h3><p>Always happy to connect with students, researchers and communities interested in climate finance, sustainable development and emerging technologies.</p><a className="journal-link" href="#contact">Get in touch</a></div>
        <div className={styles.related}><p className="journal-mono">Related reading · Tsinghua University</p><p>Fostering a green future with IOs</p><a className="journal-link" href="https://www.tsinghua.edu.cn/en/info/1557/13420.htm">Read my story</a></div>
      </div>
    </section>
    <section id="community-engagement" className={styles.beyond} aria-labelledby="community-heading">
      <div className="shell section">
        <header className="editorial-heading">
          <p className="journal-mono">Community Engagement</p>
          <h2 id="community-heading">Beyond the day job.</h2>
          <p className={styles.subtitle}>Making space for curiosity, creativity and collective action.</p>
          <p>My interests extend beyond finance and policy. I enjoy bringing people together across disciplines, exploring the connections between science and culture, and contributing to community-led climate action.</p>
        </header>
        <div className={styles.features}>
          <article className={`journal-card ${styles.feature} ${styles.art}`}>
            {cover && <img className={styles.cover} src={sitePath(cover.src)} alt={cover.alt} loading="lazy" />}
            <p className="journal-mono">Art × Technology × Community</p>
            <h3>{exhibition.title}</h3>
            <p className={styles.affiliation}>{exhibition.organisation}</p>
            <p className={styles.role}>{exhibition.role} · {exhibition.period}</p>
            <p>{exhibition.description}</p>
            <Tags values={exhibition.tags} />
            <details className="journal-details"><summary>Exhibition notes</summary><p>{exhibition.reflection}</p>
              {gallery.length > 0 && <div className={styles.artGallery}>{gallery.map(photo => <img key={photo.src} src={sitePath(photo.src)} alt={photo.alt} loading="lazy" />)}</div>}
            </details>
            <a className="journal-link" href={exhibition.url}>Explore the exhibition</a>
          </article>
          <article className={`journal-card ${styles.feature} ${styles.research}`}>
            <p className="journal-mono">Climate × Research × Leadership</p>
            <p className={styles.initiative}>{climateNow.name}</p>
            <h3>{climateNow.title}</h3>
            <p className={styles.affiliation}>{climateNow.organisation}</p>
            <p className={styles.role}>{climateNow.role} · {climateNow.period}</p>
            <p>{climateNow.description}</p>
            <ol className={styles.themes}>{climateNow.themes.map((theme, index) => {
              const Icon = themeIcons[index]
              return <li key={theme.title}><span className={styles.themeMarker}><span>{String(index + 1).padStart(2, "0")}</span>{Icon && <Icon size={18} aria-hidden="true" />}</span><h4>{theme.title}</h4><p>{theme.description}</p>{theme.url && <a className="journal-link" href={theme.url}>Explore research</a>}</li>
            })}</ol>
            <Tags values={climateNow.tags} />
            <details className="journal-details"><summary>About the initiative</summary><p>{climateNow.reflection}</p></details>
          </article>
        </div>
      </div>
    </section>
  </div>
}
