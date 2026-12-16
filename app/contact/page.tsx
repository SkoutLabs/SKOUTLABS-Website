import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { pageMetadata, site } from "@/lib/site";
import { Container } from "@/components/layout/Container";
export const metadata = pageMetadata(
  "Contact Skout Labs",
  "Get in touch with Skout Labs about our company or applications.",
  "/contact",
);
export default function Contact() {
  return (
    <section className="section contact-section">
      <Container>
        <p className="eyebrow">EVERY CONVERSATION STARTS SOMEWHERE</p>
        <h1>Contact Skout Labs</h1>
        <p className="lede">
          Have a question about Skout Labs or one of our applications? We’d be
          happy to hear from you.
        </p>
        <div className="contact-grid">
          <div className="contact-card">
            <Mail size={32} strokeWidth={1.3} aria-hidden="true" />
            <h2>Choose the right inbox.</h2>
            <p>We’ll make sure your message gets to the right place.</p>
            <div className="contact-email-list">
              <div>
                <span>Company enquiries</span>
                <a href={`mailto:${site.emails.hello}`}>
                  {site.emails.hello}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              </div>
              <div>
                <span>Website and product information</span>
                <a href={`mailto:${site.emails.info}`}>
                  {site.emails.info}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              </div>
              <div>
                <span>Product support</span>
                <a href={`mailto:${site.emails.support}`}>
                  {site.emails.support}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
          <aside className="contact-aside">
            <MapPin size={27} strokeWidth={1.4} aria-hidden="true" />
            <h2>SKOUT LABS</h2>
            <p>South Africa</p>
            <div className="thin-divider" />
            <h3>A note about our apps</h3>
            <p>
              Our everyday apps and our game, Expedition Skout, are currently in
              development. You’re welcome to get in touch with questions about
              the collection.
            </p>
          </aside>
        </div>
      </Container>
    </section>
  );
}
