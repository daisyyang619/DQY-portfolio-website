type AcademicExperience = { id: string; university: string; programme: string; location: string; degree?: "Master’s" | "Bachelor’s"; distinctions?: string[]; dates?: string; url?: string; image?: string }
export const education: AcademicExperience[] = [
  { id: "tsinghua", university: "Tsinghua University", degree: "Master’s", programme: "Public Policy and Management", location: "Beijing, China", distinctions: ["Valedictorian Speech", "Dean’s List", "First Prize at Graduation"] },
  { id: "geneva-masters", university: "University of Geneva", degree: "Master’s", programme: "Sustainable Finance and Innovation", location: "Geneva, Switzerland" },
  { id: "fudan", university: "Fudan University", degree: "Bachelor’s", programme: "International Relations — Climate Change", location: "Shanghai, China", distinctions: ["Dean’s List", "Graduate Scholarship"] },
  { id: "geneva-exchange", university: "University of Geneva", programme: "Exchange Programme — International / Global Studies", location: "Geneva, Switzerland" },
  { id: "nus", university: "National University of Singapore", programme: "Summer School — Public Policy Analysis", location: "Singapore" },
]
