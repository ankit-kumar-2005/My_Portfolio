import { linkedin, github } from "../../data";
import { Mail, Phone } from "lucide-react";
const phone = "8882703075";
const email = "ankitkumar20may2003@gmail.com";
export const metadata = {
  title: "Contact",
  description:
    "Contact Ankit Kumar by phone, email or LinkedIn, or explore his GitHub profile.",
};
export default function Contact() {
  return (
    <section className="blockspace contact">
      <small>Ankit Kumar / Associate Software Developer</small>
      <h1>
        Let’s <em>connect.</em>
      </h1>
      <p>
        Working on a Salesforce problem or exploring what an agent can do? Tell
        me what you’ve tried so far.
      </p>
      <address className="contact-details">
        <a href={`tel:${phone}`}>
          <Phone size={20} aria-hidden="true" />
          <span>Phone</span> {phone}
        </a>
        <a href={`mailto:${email}`}>
          <Mail size={20} aria-hidden="true" />
          <span>Email</span> {email}
        </a>
      </address>
      <a className="cta" href={linkedin}>
        Message me on LinkedIn ↗
      </a>{" "}
      <a className="all" href={github}>
        Explore GitHub ↗
      </a>
    </section>
  );
}
