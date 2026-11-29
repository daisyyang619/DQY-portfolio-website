import { sitePath } from "../../../data/site-path"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Markdown from "react-markdown"
import { getInsights } from "../../../data/insights"

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export function generateStaticParams() {
  const articles = getInsights()
  return articles.length ? articles.map(({ slug }) => ({ slug })) : [{ slug: "unpublished" }]
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = getInsights().find(item => item.slug === slug)
  if (!article && slug === "unpublished") return { title: "Unpublished", robots: { index: false } }
  if (!article) notFound()
  return { title: article.title, description: article.description, openGraph: { type: "article", title: article.title, description: article.description, publishedTime: article.date || undefined, images: [sitePath(article.cover || "/images/social.png")] } }
}
export default async function Article({ params }: Props) {
  const { slug } = await params
  const article = getInsights().find(item => item.slug === slug)
  if (!article && slug === "unpublished") return <main id="main" className="shell section editor"><a className="text-link" href={sitePath("/insights/")}>All insights</a><h1>Insights.</h1><p>No insights have been published yet.</p></main>
  if (!article) notFound()
  return <main id="main" className="editorial insights-index"><div className="shell section editor"><a className="journal-link" href={sitePath("/insights/")}>All insights</a><article>
    <h1>{article.title}</h1><p className="journal-mono">{article.category} {article.date && <time dateTime={article.date}>{article.date}</time>} · {article.readingTime} min read</p>
    {article.authors.length > 0 && <p>By {article.authors.join(", ")}</p>}
    {article.cover && <img className="article-cover" src={sitePath(article.cover)} alt="" />}
    {article.tags.length > 0 && <ul className="journal-tags">{article.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>}
    <div className="markdown"><Markdown>{article.body}</Markdown></div>
    {article.doi && <p><a className="journal-link" href={"https://doi.org/" + article.doi}>DOI {article.doi}</a></p>}
    {article.citation && <p>{article.citation}</p>}
  </article></div></main>
}
