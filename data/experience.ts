export type Experience = {
  id: string
  organisation: string
  chapter: string
  role?: string
  dates: string
  locations: string[]
  summary: string
  tags: string[]
  positions?: { title: string; dates?: string }[]
  url?: string
}
export const experiences: Experience[] = [
  { id: "ebrd", organisation: "European Bank for Reconstruction and Development", chapter: "From climate strategy to delivery", role: "Climate Strategy and Delivery", dates: "July 2023 – Present", locations: ["London, United Kingdom", "Astana, Kazakhstan"], summary: "Working across climate finance, Paris alignment, policy engagement and climate strategy.", tags: ["Climate Finance", "Paris Alignment", "Policy Engagement", "Climate Strategy"], positions: [
    { title: "Short-term Assignment, Astana Office", dates: "August 2026 – Present" },
    { title: "Associate, Climate Strategy and Delivery", dates: "March 2025 – Present" },
    { title: "Analyst, Climate Strategy and Delivery", dates: "July 2023 – March 2025" },
  ] },
  { id: "chinaamc", organisation: "China Asset Management", chapter: "Investing in long-term value", role: "Global Capital and QFII Investment Analyst", dates: "August 2022 – July 2023", locations: ["Beijing, China"], summary: "Fundamental equity investment and ESG integration in the Global Capital and Qualified Foreign Institutional Investor (QFII) Investment Department.", tags: ["Equity Investment", "ESG Integration", "Financial Modelling", "Stewardship"] },
  { id: "aiib", organisation: "Asian Infrastructure Investment Bank", chapter: "Policy meets infrastructure", dates: "June 2021 – November 2022", locations: ["Beijing, China"], summary: "Climate research, strategy development, green infrastructure and sustainable cities.", positions: [
    { title: "Climate Researcher, Strategy, Policy and Budget Department", dates: "September 2021 – November 2022" },
    { title: "Summer Internship, Climate Change and Sustainable Cities", dates: "June 2021 – August 2021" },
  ], tags: ["Climate Research", "Green Infrastructure", "Strategy Development"] },
  { id: "citi", organisation: "Citi", chapter: "Financing the transition", role: "CCB Summer Analyst", dates: "May 2022 – August 2022", locations: ["Shanghai, China"], summary: "Corporate finance and banking, contributing to energy sector transactions including an ESG-linked syndicated loan and a green bond.", tags: ["Corporate Finance", "Sustainable Finance", "Credit Analysis", "Financial Modelling"] },
  { id: "undp", organisation: "United Nations Development Programme", chapter: "Development in practice", role: "Technical Assistance Project Intern — South–South Cooperation Assistance Fund", dates: "December 2020 – May 2021", locations: ["Beijing, China"], summary: "Supported the design and implementation of South–South Cooperation Assistance Fund projects.", tags: ["International Development", "Technical Assistance", "South–South Cooperation"] },
  { id: "msci", organisation: "MSCI", chapter: "Understanding sustainability", role: "ESG Research Intern", dates: "October 2019 – February 2020", locations: ["Shanghai, China"], summary: "Conducted sector-level ESG research across consumer discretionary and hardware industries.", tags: ["ESG Research", "Carbon Emissions", "Sector Analytics"] },
]
