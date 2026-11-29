import { sitePath } from "../data/site-path"
import { PawPrint } from "lucide-react"
import { climate } from "../data/climate"
import styles from "./meet-climate.module.css"

export function MeetClimate() {
  return <section className={`editorial ${styles.section}`} aria-labelledby="climate-heading">
    <div className={`shell ${styles.layout}`}>
      <div className={styles.copy}>
        <h2 id="climate-heading">{climate.sectionTitle}</h2>
        <h3>{climate.title}</h3>
        <p>{climate.introduction}</p>
        <p className={styles.greeting}>{climate.greeting}</p>
      </div>
      <div className={styles.photoPair}>
        {climate.photos.map(photo => <details key={photo.src} className={styles.polaroid}>
          <summary>
            <img src={sitePath(photo.src)} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" />
            <span className={styles.caption}>{photo.caption}</span>
            <PawPrint className={styles.paw} size={30} aria-hidden="true" />
          </summary>
          <p className={styles.bubble}>{climate.message}</p>
        </details>)}
      </div>
    </div>
  </section>
}
