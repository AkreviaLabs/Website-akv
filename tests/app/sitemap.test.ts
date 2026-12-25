import sitemap from "@/app/sitemap";
import { SERVICES } from "@/data/services";

test("sitemap has services and team", () => {
  const urls = sitemap().map((e) => e.url);
  for (const s of SERVICES) expect(urls).toContain(`https://akrevia.in/services/${s.slug}`);
  expect(urls).toContain("https://akrevia.in/team");
  expect(urls).toContain("https://akrevia.in/work");
});
