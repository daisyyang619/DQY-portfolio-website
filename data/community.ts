export const knowledgeHosts = [
  { name: "UNESCO" },
  { name: "University of Oxford" },
  { name: "Fudan University" },
  { name: "Tsinghua University" },
]

type Engagement = {
  host: string
  title?: string
  date?: string
  location?: string
  category?: string
  description?: string
  photo?: { src: string; alt: string }
  takeaways?: string[]
  url?: string
  published: boolean
}

export const engagements: Engagement[] = knowledgeHosts.map(({ name }) => ({ host: name, published: false }))

export const exhibition = {
  organisation: "UK Tsinghua Association (UKTA)",
  role: "Council Member",
  period: "October 2023 – Present",
  title: "Ubiquitous Technology: The Science of Aesthetics",
  description: "Contributing to the organisation of the inaugural Tsinghua Alumni London Art Exhibition, exploring the intersections of science, technology, aesthetics and artistic expression.",
  reflection: "An opportunity to bring together different disciplines and perspectives, exploring how technological innovation and artistic creativity can enrich one another.",
  url: "https://ukta-art.org.uk/",
  tags: ["Art & Culture", "Science & Technology", "Community Engagement", "Interdisciplinary Collaboration", "Creativity"],
  photos: [] as { src: string; alt: string }[],
}

export const climateNow = {
  organisation: "Tsinghua University Student Association on Net-zero Future",
  role: "Co-Founder",
  period: "January 2022 – September 2023",
  name: "ClimateNow",
  title: "Building a net-zero future.",
  description: "Co-founded a student-led climate initiative and contributed to the development of ClimateNow case studies exploring emerging climate challenges, policies and technologies.",
  reflection: "Creating a space for young people to exchange ideas, explore climate solutions and turn academic curiosity into collaborative research and action.",
  tags: ["Climate Action", "Youth Leadership", "Collaborative Research", "Net-zero Transition", "Community Building"],
  themes: [
    { title: "Carbon-neutral Winter Olympics", description: "Exploring carbon neutrality in the context of the 2022 Winter Olympics." },
    { title: "Carbon Border Adjustment Mechanism (CBAM)", description: "Examining the intersection of climate policy, carbon pricing and international trade." },
    { title: "Hydrogen Technology", description: "Exploring emerging hydrogen technologies and their potential role in decarbonisation." },
    { title: "Green Buildings", description: "Investigating sustainable buildings and low-carbon approaches to the built environment." },
  ] as { title: string; description: string; url?: string }[],
}
