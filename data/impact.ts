export type ImpactEntry = {
  title: string
  location: string
  region: "Asia" | "Europe" | "Africa"
  sector: string
  summary: string
  url: string
  tags: string[]
  figure?: string
  figureLabel?: string
  status?: string
  details?: string
  contribution?: string
  disclosureInDetails?: boolean
  cover?: string
  featured?: boolean
  hidden?: boolean
  date?: string
  order?: number
}
export const investments: ImpactEntry[] = [
  { title: "Aptha Global Franchising", location: "Bosnia and Herzegovina · Western Balkans", region: "Europe", sector: "Food & Agribusiness", status: "Disbursing", summary: "The expansion in Bosnia and Herzegovina and across regional markets aims to apply circular economy practices in restaurants, with a focus on reducing waste, recycling and using resources efficiently.", tags: ["Circular economy", "Business development"], disclosureInDetails: true, featured: true, url: "https://www.ebrd.com/home/work-with-us/projects/psd/55708.html" },
  { title: "Delgaz Grid", location: "Romania", region: "Europe", sector: "Energy Infrastructure", status: "Financing announced", figure: "RON 300m", figureLabel: "EBRD financing", summary: "Modernisation and digitalisation of Romania’s electricity distribution network.", tags: ["Grid modernisation", "Digitalisation"], featured: true, url: "https://www.ebrd.com/home/news-and-events/news/2026/ebrd-provides-ron-300-million-financing-to-delgaz-grid-in-romani.html" },
  { title: "Autonom Sustainability-Linked Bond", location: "Romania", region: "Europe", sector: "Sustainable Mobility", status: "EBRD investment announced", figure: "€9m", figureLabel: "EBRD investment in a €30m bond", summary: "Sustainability-linked financing supporting decarbonisation at Romanian mobility company Autonom.", tags: ["Sustainability-linked finance", "Transport decarbonisation"], featured: true, url: "https://www.ebrd.com/home/news-and-events/news/2024/ebrd-backs-sustainabilitylinked-bond-issued-by-romanias-mobility-firm-autonom.html" },
  { title: "Shadwan Wind", location: "Egypt", region: "Africa", sector: "Renewable Energy", status: "Passed final review · proposed development", figure: "900 MW", figureLabel: "Proposed wind capacity", summary: "Proposed onshore wind development near Ras Shukeir, in Egypt’s Red Sea Governorate.", tags: ["Wind energy", "Energy transition"], url: "https://www.ebrd.com/home/work-with-us/projects/psd/57366.html" },
  { title: "Veli SPP", location: "Georgia", region: "Asia", sector: "Renewable Energy", status: "Approved", figure: "52.8 MW", figureLabel: "Solar PV portfolio capacity", summary: "Development of 40.6 MW of new solar PV and refinancing associated with 12.2 MW of operating solar PV in Georgia.", tags: ["Solar energy", "Decarbonisation"], url: "https://www.ebrd.com/home/work-with-us/projects/psd/56997.html" },
]
export const platforms: ImpactEntry[] = [
  { title: "QaJET", sector: "Kazakhstan’s Just Energy Transition Investment Platform", location: "Kazakhstan", region: "Asia", summary: "A country investment platform designed to bring together national priorities, investment opportunities and financing partners to support Kazakhstan’s just energy transition.", tags: [], details: "Kazakhstan aims to add 10 GW of renewable capacity by 2035. The EBRD estimates around US$20 billion in investment from public and private sources and an annual reduction of more than 20 million tonnes of greenhouse gas emissions.", url: "https://www.ebrd.com/home/news-and-events/news/2026/kazakhstan-announces-just-energy-transition-investment-platform-.html" },
  { title: "ANORA", sector: "Agri-food investment Opportunities for Resilient Agriculture in Uzbekistan", location: "Uzbekistan", region: "Asia", summary: "A government-led platform connecting climate-smart agriculture, water efficiency, investment readiness and financing mobilisation.", tags: [], details: "The EBRD disclosure puts agriculture at 27% of Uzbekistan’s GDP and 26% of employment, with irrigation using about 20% of national electricity. Uzbekistan aims to cut emissions intensity by 50% by 2035. These figures describe the national context for ANORA.", url: "https://www.ebrd.com/home/work-with-us/projects/tcpsd/24633.html" },
]
export const monitored: ImpactEntry[] = [
  { title: "SES Saran Solar Power Plant", sector: "Solar PV", location: "Karaganda Region, Kazakhstan", region: "Asia", status: "Repaying", figure: "100 MWp", figureLabel: "Installed capacity", summary: "Utility-scale solar PV development supporting Kazakhstan’s energy diversification and decarbonisation.", details: "EBRD senior loan of up to USD 52.7 million equivalent in local currency.", tags: ["Renewable Energy", "Project Finance", "Portfolio Monitoring"], url: "https://www.ebrd.com/home/work-with-us/projects/psd/50324.html" },
  { title: "Karaganda Solar Phase II", sector: "Solar PV", location: "Karaganda Region, Kazakhstan", region: "Asia", status: "Repaying", figure: "76 MWp", figureLabel: "Total capacity, including a 26 MWp extension", summary: "Expansion of an existing solar PV facility, supported by climate and concessional financing, contributing to Kazakhstan’s energy transition.", details: "EBRD loan of EUR 24.9 million equivalent in local currency. Green Climate Fund loan of USD 11.54 million and Clean Technology Fund financing of USD 3.1 million.", tags: ["Renewable Energy", "Project Finance", "Blended Finance", "Portfolio Monitoring"], url: "https://www.ebrd.com/home/work-with-us/projects/psd/51655.html" },
]
export function visibleImpact(entries: ImpactEntry[]) {
  return entries.filter(entry => !entry.hidden).sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity))
}
