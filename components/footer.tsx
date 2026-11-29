import { profile } from "../data/profile"
import { sitePath } from "../data/site-path"

export function Footer() {
  return <footer className="shell footer">
    <div><a className="wordmark" href={sitePath("/")}>DQY<span>.</span></a><p>Green at heart. Digital by curiosity.</p></div>
    <p>© {new Date().getFullYear()} {profile.name}</p>
    <p className="footer-disclaimer">This is a personal, non-commercial website. All views expressed are my own and do not necessarily reflect those of any current or former employer, educational institution, or affiliated organisation. References to organisations are for informational purposes only and do not imply endorsement or sponsorship. All third-party trademarks and intellectual property belong to their respective owners.</p>
  </footer>
}
