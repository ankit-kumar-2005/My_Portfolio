import { routes } from "../work";
export default function sitemap() {
  return routes.map((path) => ({
    url: (process.env.SITE_URL || "http://localhost:3000") + "/" + path,
  }));
}
