import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { navigation, site } from "@/lib/site";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Container } from "./Container";
/** Footer selectors in styles/layout/_footer.scss control the navigation columns and mobile stacking. */
export function Footer() {
  return (
    <footer className="site-footer">
      <Container>
        <div className="footer-sendoff">
          <span className="eyebrow">UNTIL THE NEXT ADVENTURE</span>
          <Link href="/apps">
            Keep exploring. <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
        <div className="footer-main">
          <div>
            <Link href="/" aria-label="SKOUT LABS home">
              <BrandLogo className="footer-logo" />
            </Link>
            <p>Discover. Plan. Organize. Experience.</p>
          </div>
          <div>
            <p className="eyebrow">Find your way</p>
            <nav aria-label="Footer navigation">
              {[
                ...navigation,
                { href: "/privacy", label: "Privacy Policy" },
              ].map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
          <div>
            <a href={`mailto:${site.emails.hello}`}>{site.emails.hello}</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © 2027 SKOUT LABS. All rights reserved.
          </span>
          <span>Thoughtful software. Everyday possibilities.</span>
          <p>Based in South Africa.</p>
        </div>
      </Container>
    </footer>
  );
}
