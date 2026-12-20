import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { ContactRows } from "@/components/Common";
import { Icon } from "@/components/Icon";
import { PHONE, RESUME } from "@/data/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Arpita Khobragade, AI Engineer focused on Voice AI and Retrieval/RAG. Send a message, email, call or connect on LinkedIn.",
};

export default function Contact() {
  return (
    <>
      <section className="page-hero compact">
        <div className="wrap">
          <p className="eyebrow green rise">Contact</p>
          <h1 className="display rise d1">
            Get in <em>touch</em>
          </h1>
        </div>
      </section>

      <div className="wrap contact-grid">
        <div className="reveal">
          <h2>Let&apos;s talk</h2>
          <p>
            Have a project in mind, a question about my work, or an AI system where reliability matters? Send me a note. I&apos;d be glad to hear about it.
          </p>
          <p className="status">
            <i></i> Voice AI &middot; Retrieval &middot; Reliable systems
          </p>
          <p>
            <a className="btn solid" href={RESUME} download>
              <Icon name="dl" /> Download My Resume
            </a>
          </p>
        </div>
        <div className="cards reveal">
          <ContactRows
            phone={
              <div className="c-row">
                <Icon name="phone" />
                <span>
                  <b>Phone</b>
                  <a href={`tel:${PHONE.replace(/ /g, "")}`}>{PHONE}</a>
                </span>
              </div>
            }
          />
        </div>
      </div>

      <section className="band section tight" id="message">
        <div className="wrap msg">
          <div className="reveal">
            <p className="eyebrow green">Send a message</p>
            <span className="rule"></span>
            <h2 className="serif" style={{ fontSize: "clamp(28px,3.2vw,42px)", lineHeight: 1.2, marginBottom: 16 }}>
              Write to me directly
            </h2>
            <p className="muted" style={{ maxWidth: 380 }}>
              Tell me what you&apos;re building or what you&apos;d like to discuss. I read every message.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
