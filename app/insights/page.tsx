import { sitePath } from "../../data/site-path"
import type { Metadata } from "next"
import { Publications } from "../../components/publications"
import { categories, getInsights } from "../../data/insights"

export const metadata: Metadata = { title: "Insights & Perspectives", description: "Research, writing and reflections on climate, finance, policy and technology." }
export default function InsightsPage() {
  const articles = getInsights()
  return <main id="main" className="editorial insights-index"><div className="shell section">
    <a className="journal-link" href={sitePath("/#insights")}>Back to home</a>
    <h1>Insights &amp; Perspectives</h1>
    <p>Exploring the intersections of climate, finance, policy and technology through research, reflection and curiosity.</p>
    <Publications />
    {articles.length > 0 && <section className="impact-band"><h2>Original articles</h2>
      <ul className="journal-tags">{categories.map(category => <li key={category}>{category}</li>)}</ul>
      <ul className="article-list">{articles.map(article => <li key={article.slug}>
        <p className="journal-mono">{article.category} {article.date && <time dateTime={article.date}>{article.date}</time>} · {article.readingTime} min read</p>
        <h3><a className="journal-link" href={sitePath("/insights/" + article.slug + "/")}>{article.title}</a></h3>
        <p>{article.description}</p>
      </li>)}</ul>
    </section>}
  </div></main>
}
