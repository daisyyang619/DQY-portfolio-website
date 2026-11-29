type Experiment = { title: string; summary: string; status: "Planned" | "In development" | "Live"; technology?: string; demo?: string; repository?: string }
export const experiments: Experiment[] = [
  { title: "News Radar for MDBers", summary: "A news roundup for people working in multilateral development banks.", status: "Planned" },
  { title: "Christmas Tree", summary: "A festive experiment with an interactive digital Christmas tree.", status: "Planned" },
  { title: "Fengshui and Bazi for all", summary: "An approachable introduction to the traditions of Fengshui and Bazi.", status: "Planned" },
]
