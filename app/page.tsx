import { sitePath } from "../data/site-path"
import { existsSync } from "node:fs"
import { join } from "node:path"
import { ArrowDownToLine, AudioLines, Binary, ChartNoAxesCombined, CircleDot, Droplets, Landmark, Sparkles, UserRound } from "lucide-react"
import { Greeting } from "../components/greeting"
import { Journey } from "../components/journey"
import { Impact } from "../components/impact"
import { Community } from "../components/community"
import { MeetClimate } from "../components/meet-climate"
import { Publications } from "../components/publications"
import { getPublications } from "../data/publications"
import { profile, interests } from "../data/profile"

import { experiments } from "../data/projects"
import { getInsights } from "../data/insights"

const localAsset = (path: string) => existsSync(join(process.cwd(), "public", path))
const icons = [Droplets, ChartNoAxesCombined, Landmark, Sparkles]
const cv = "/files/Daisy-Qing-Yang-CV.pdf"

export default function Home() {
  const hasPhoto = localAsset("images/profile.jpg")
  const hasCV = localAsset(cv)
  const articles = getInsights()
  const featuredArticles = articles.filter(article => article.featured).slice(0, 3)
  const hasMoreInsights = articles.length > 0 || getPublications().some(item => !item.featured)
  const download = hasCV
    ? <a className="button filled" href={sitePath(cv)} download><ArrowDownToLine size={17} /> Download CV</a>
    : <button className="button filled" type="button" disabled title="CV PDF pending"><ArrowDownToLine size={17} /> Download CV</button>
  return <main id="main">
    <section id="about" className="shell hero">
      <div className="hero-copy">
        <Greeting />
        <h1>I&apos;m Daisy<br className="desktop-break" /> Qing Yang<span>.</span></h1>
        <p className="tagline">{profile.tagline}</p>
        <p className="intro">{profile.intro}</p>
        <div className="actions">{download}<a className="button outlined" href="#contact"><CircleDot size={17} /> Let&apos;s connect</a></div>

      </div>
      <div className="portrait-stage">
        <div className="portrait-orbit">
          <span className="orbit-node node-top" /><span className="orbit-node node-bottom" />
          <div className="portrait">{hasPhoto ? <img src={sitePath("/images/profile.jpg")} width="320" height="320" alt="Daisy Qing Yang" fetchPriority="high" /> : <UserRound size={64} strokeWidth={0.9} aria-hidden="true" />}</div>
        </div>
        <p className="portrait-caption">At the intersection of sustainability, capital and technology</p>
      </div>
    </section>
    <section className="section shell interests">
      <p className="interest-kicker">Where my curiosity meets impact</p>
      <h2>What drives me.</h2>
      <div className="interest-grid">{interests.map(([title, description], index) => {
        const Icon = icons[index]
        return <article className="interest-card" key={title}><Icon size={25} strokeWidth={1.5} /><h3>{title}</h3><p>{description}</p></article>
      })}</div>
    </section>
    <Journey cvUrl={hasCV ? sitePath(cv) : undefined} />
    <section id="insights" className="editorial insights-editorial"><div className="shell section">
      <header className="editorial-heading">
        <p className="journal-mono">Insights &amp; Perspectives</p>
        <h2>Thinking beyond the headlines.</h2>
        <p>Exploring the intersections of climate, finance, policy and technology through research, reflection and curiosity.</p>
      </header>
      <Publications featuredOnly />
      {featuredArticles.length > 0 && <ul className="article-list">{featuredArticles.map(article => <li key={article.slug}><a href={sitePath("/insights/" + article.slug + "/")}>{article.title}</a><p>{article.description}</p></li>)}</ul>}
      {hasMoreInsights && <a className="journal-link insights-archive" href={sitePath("/insights/")}>View all insights</a>}
    </div></section>
    <Impact />
    <section id="lab" className="lab">
      <div className="shell section">
        <div className="section-heading"><div><p className="eyebrow"><Binary size={18} /> Digital Lab</p><h2>Daisy&apos;s Digital Lab: Built with Curiosity</h2><p>Small digital experiments for work, play, and exploring new ideas.</p></div><a className="button lab-button" href={profile.github}>GitHub profile</a></div>
        <div className="experiment-grid">{experiments.map(project => <article className="experiment" key={project.title}>
          <p className="status"><AudioLines size={15} />{project.status}</p><h3>{project.title}</h3><p>{project.summary}</p>
          {project.technology && <p>{project.technology}</p>}
          {project.demo && project.status === "Live" && <a href={project.demo}>Live demo</a>}
          {project.repository && <a href={project.repository}>Source code</a>}
        </article>)}</div>
      </div>
    </section>
    <section id="beyond-work" aria-label="Beyond Work">
      <Community />
      <MeetClimate />
    </section>
    <section id="contact" className="contact">
      <div className="shell section"><h2>Good things start<br /> with a conversation.</h2><p>Always happy to exchange ideas on climate, sustainable finance, digital development and emerging technologies.</p>
      <div className="actions"><a className="button outlined" href={profile.linkedin}>LinkedIn</a><a className="button outlined" href={profile.github}><img src={sitePath("/images/social/github-mark.png")} width="24" height="24" alt="" /> GitHub</a>{profile.email ? <a className="button outlined" href={"mailto:" + profile.email}>{profile.email}</a> : <span className="asset-note">Personal email pending</span>}{download}</div></div>
    </section>
  </main>
}
