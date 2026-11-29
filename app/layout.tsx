import { sitePath } from "../data/site-path"
import type { Metadata } from "next"
import "@fontsource-variable/manrope"
import "./globals.css"
import "./editorial.css"
import { Navigation } from "../components/navigation"
import { Footer } from "../components/footer"
import { profile } from "../data/profile"

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL || "https://daisyyang619.github.io"),
  title: { default: profile.name + " | Climate, Capital & Technology", template: "%s | " + profile.name },
  description: profile.intro,
  openGraph: { title: profile.name, description: profile.tagline, type: "website", images: [sitePath("/images/social.png")] },
  icons: { icon: sitePath("/images/icon.png") },
}
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><a className="skip" href="#main">Skip to content</a><Navigation />{children}<Footer /></body></html>
}
