import localFont from "next/font/local";
import { Header, Footer } from "../shell";
import "./style.css";
import "./awards.css";
const display = localFont({
  src: "../../node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--display",
});
const body = localFont({
  src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  weight: "200 800",
});
const serif = localFont({
  src: "../../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2",
  style: "italic",
  variable: "--serif",
});
export const metadata = {
  metadataBase: new URL(process.env.SITE_URL || "http://localhost:3000"),
  title: {
    default: "Ankit Kumar | Associate Software Developer",
    template: "%s | Ankit Kumar",
  },
  description:
    "Associate Software Developer at TechMatrix Consulting working on Truhome LOS. Explore my Salesforce work and early career milestones.",
  openGraph: { images: ["/social.jpg"] },
  twitter: { card: "summary_large_image" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={[display.variable, serif.variable, body.className].join(" ")}
    >
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
