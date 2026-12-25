import { render, screen } from "@testing-library/react";
import { notFound } from "next/navigation";
import ServicePage, { dynamicParams, generateMetadata, generateStaticParams } from "@/app/services/[slug]/page";
import { SERVICES, getService } from "@/data/services";
import { projectsFor } from "@/data/projects";

vi.mock("next/navigation", () => ({
  notFound: vi.fn(() => {
    throw new Error("NEXT_NOT_FOUND");
  }),
  usePathname: () => "/",
}));

test("static params are the six slugs", async () =>
  expect((await generateStaticParams()).map((p) => p.slug)).toEqual(SERVICES.map((s) => s.slug)));

test("dynamicParams off", () => expect(dynamicParams).toBe(false));

test("metadata from seo", async () => {
  const m = await generateMetadata({ params: Promise.resolve({ slug: "ai" }) });
  expect((m.title as { absolute: string }).absolute).toBe(getService("ai")!.seo.title);
  expect(m.description).toBe(getService("ai")!.seo.description);
  expect(m.alternates?.canonical).toBe("/services/ai");
  expect(m.openGraph?.url).toBe("/services/ai");
  expect(m.openGraph?.title).toBe(getService("ai")!.seo.title);
  expect((m.twitter as { title: string }).title).toBe(getService("ai")!.seo.title);
});

test("unknown slug calls notFound", async () => {
  await expect(ServicePage({ params: Promise.resolve({ slug: "foo" }) })).rejects.toThrow("NEXT_NOT_FOUND");
  expect(notFound).toHaveBeenCalled();
});

afterEach(() => vi.unstubAllEnvs());

test.each(SERVICES.map((s) => s.slug))("%s page renders sections, hiding TODOs in production", async (slug) => {
  vi.stubEnv("NEXT_PUBLIC_VERCEL_ENV", "production");
  const s = getService(slug)!;
  render(await ServicePage({ params: Promise.resolve({ slug }) }));
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(s.headline);
  expect(screen.getByText("Signs you're here")).toBeTruthy();
  expect(screen.getByText("What we'd build")).toBeTruthy();
  const hasWork = projectsFor(slug).length > 0;
  expect(!!screen.queryByText("Past work")).toBe(hasWork);
  expect(document.body.textContent).not.toContain("TODO: confirm");
});
