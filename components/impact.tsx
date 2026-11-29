import { monitored, platforms, visibleImpact } from "../data/impact"
import { Investments } from "./investments"
import { ImpactCard } from "./impact-card"

export function Impact() {
  return <section className="editorial impact" id="impact">
    <div className="shell section">
      <header className="editorial-heading">
        <p className="journal-mono">Impact in action.</p>
        <h2>From climate ambition to real-world investment.</h2>
        <p>Selected professional contributions across climate investment, policy platforms and portfolio monitoring in Asia, Europe and Africa.</p>
      </header>
      <section className="impact-band">
        <h3>Paris Alignment &amp; Green Investment</h3>
        <p>Supporting investment projects through Paris alignment assessments, green finance eligibility and climate-related technical analysis across sectors and geographies.</p>
        <Investments />
      </section>
      <section className="impact-band platform-band">
        <p className="journal-mono">Country &amp; Sector Platforms</p>
        <h3>Beyond individual transactions.</h3>
        <p>Connecting national priorities, investment opportunities and financing partners to scale climate finance.</p>
        <div className="impact-grid two">{visibleImpact(platforms).map(entry => <ImpactCard entry={entry} platform key={entry.title} />)}</div>
      </section>
      <section className="impact-band">
        <p className="journal-mono">Investment &amp; Portfolio Monitoring</p>
        <h3>Beyond investment approval.</h3>
        <p>Supporting investment implementation and portfolio monitoring to translate climate finance commitments into real-world outcomes.</p>

        <div className="impact-grid two">{visibleImpact(monitored).map(entry => <ImpactCard entry={entry} key={entry.title} />)}</div>
      </section>
      <p className="impact-disclaimer">Projects and initiatives featured here reflect selected professional contributions. All project information is drawn from publicly available sources. Views expressed are personal and do not necessarily reflect those of my current or former employers.</p>
    </div>
  </section>
}
