type Publication = {
  title: string
  shortTitle: string
  publisher: string
  type: string
  category: string
  summary: string
  authors: string[]
  url: string
  action: string
  tags: string[]
  variant: string
  date?: string
  dateLabel?: string
  doi?: string
  details?: string
  cover?: string
  hidden?: boolean
  featured?: boolean
  order?: number
}
export const publications: Publication[] = [
  { title: "Convergence and Opportunities: EU–China Sustainable Finance Development", shortTitle: "Sustainable Finance", publisher: "European Guanxi", type: "Article", date: "2026-06-05", dateLabel: "5 June 2026", category: "Sustainable Finance / International Cooperation", summary: "Exploring the convergence of EU and Chinese sustainable finance frameworks and opportunities for international cooperation in advancing the green transition.", authors: ["Daisy Qing Yang"], tags: ["Sustainable Finance", "Green Finance Policy", "EU–China Cooperation", "International Climate Finance"], action: "Read article", variant: "cooperation", featured: true, order: 1, url: "https://www.europeanguanxi.com/post/convergence-and-opportunities-eu-china-sustainable-finance-development" },
  { title: "Data-to-Deal: Component 3. Vision: Aligning the Development Vision – A Best Practice Brief", shortTitle: "Data-to-Deal", publisher: "Cambridge Open Engage", type: "Co-authored working paper · Version 1", category: "Climate Policy / Development Finance / Research", date: "2025-11-14", dateLabel: "14 November 2025", doi: "10.33774/coe-2025-3tx0f", summary: "Examining how countries can align climate ambition with national development priorities through evidence-based visioning, inclusive stakeholder engagement and strategic policy coordination, strengthening the foundations for investment readiness and climate finance.", authors: ["Gerald E. Arhin", "Julia Tomei", "David Groves", "Arianna Ugliano", "Nick Hughes", "Viktoria Dimitrova", "Henri Waisman", "Sangji Lee", "James Vener", "Sung-Ah Kyun", "Daisy Qing Yang", "Hannah Luscombe", "Vivien Foster"], details: "Drawing on Togo, Nigeria, Chile and Zambia, the brief explores policy mapping and governance, inclusive engagement, and how a shared development vision can guide modelling, policy and investment. Cambridge Open Engage posted it as a working paper ahead of peer review.", tags: ["Data-to-Deal Framework", "Country Platforms", "Climate Policy", "National Development Strategies", "Investment Readiness", "Stakeholder Engagement"], action: "Read working paper", variant: "research", featured: true, order: 2, url: "https://www.cambridge.org/engage/coe/article-details/69122627ef936fb4a2753edd" },
  { title: "Fostering a green future with IOs", shortTitle: "A green future", publisher: "Tsinghua University", type: "Personal feature", category: "International Development / Personal Reflections", summary: "Reflections on international organisations, sustainable development and the experiences that shaped my professional journey.", authors: ["Yang Qing"], tags: ["International Organisations", "Sustainable Development", "Career Reflections", "Climate Action"], action: "Read my story", variant: "reflection", featured: true, order: 3, url: "https://www.tsinghua.edu.cn/en/info/1557/13420.htm" },
]
export function getPublications() {
  return publications.filter(item => !item.hidden).sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity))
}
